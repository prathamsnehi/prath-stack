#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { relative } from "node:path";
import { parseArgs } from "node:util";
import * as ui from "@clack/prompts";
import { agents, categories } from "./catalog.js";
import { inspect, install, workspace } from "./install.js";

const skills = categories.flatMap(c => c.skills);
const ids = (items: { id: string }[]) => items.map(item => item.id);
const shared = "Default and Codex use .agents/skills. Cursor uses .cursor/skills. Claude Code uses .claude/skills. Kiro uses .kiro/skills. Other agents may discover these folders too.";
const help = `prath-stack [init] [options]

Install skills into an existing workspace. Without flags, open the guided wizard.

  --dir PATH          Workspace directory (default: current directory)
  --agents LIST       ${ids(agents).join(", ")}
  --categories LIST   ${ids(categories).join(", ")}
  --skills LIST       ${ids(skills).join(", ")}
  --dry-run           Preview only
  --yes, -y           Skip confirmation except for folder replacements
  --help, -h          Show this help
  --version, -v       Show package version

Separate names with commas. Categories and skills combine.
Unattended use requires --agents, --categories or --skills, and --yes or --dry-run.
${shared}`;

function selection(values: string[] | undefined, allowed: string[], flag: string) {
  const names = values?.flatMap(v => v.split(",").map(name => name.trim())) ?? [];
  for (const name of names) {
    if (!allowed.includes(name)) {
      throw new Error(`Unknown --${flag} value "${name}". Choose from ${allowed.join(", ")}.`);
    }
  }
  return new Set(names);
}

class Cancelled extends Error {}

async function ask<T>(prompt: Promise<T | symbol>): Promise<T> {
  const answer = await prompt;
  if (typeof answer === "symbol") throw new Cancelled();
  return answer;
}

async function chooseSkills(initial: Set<string>) {
  const chosen = new Set(initial);
  for (;;) {
    const action = await ask<string>(ui.select({
      message: "Choose a category",
      options: [
        ...categories.map(category => ({
          value: category.id,
          label: `${category.id} (${category.skills.filter(skill => chosen.has(skill.id)).length}/${category.skills.length})`,
        })),
        { value: "continue", label: "Continue" },
      ],
    }));
    if (action === "continue") {
      if (chosen.size) return chosen;
      ui.log.warn("Select at least one skill.");
      continue;
    }
    const category = categories.find(item => item.id === action);
    if (!category) throw new Error(`Unknown category "${action}".`);
    const picked = await ask<string[]>(ui.multiselect({
      message: `${category.id} — Enter returns`,
      options: category.skills.map(skill => ({
        value: skill.id,
        label: `${skill.id} — ${skill.summary}`,
      })),
      initialValues: category.skills.filter(skill => chosen.has(skill.id)).map(skill => skill.id),
      required: false,
    }));
    for (const skill of category.skills) chosen.delete(skill.id);
    for (const id of picked) chosen.add(id);
  }
}

async function main() {
  const list = { type: "string", multiple: true } as const;
  const { values: opts, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      agents: list, categories: list, skills: list,
      dir: { type: "string" },
      "dry-run": { type: "boolean" },
      yes: { type: "boolean", short: "y" },
      help: { type: "boolean", short: "h" },
      version: { type: "boolean", short: "v" },
    },
  });
  if (positionals.length > 1 || (positionals.length && positionals[0] !== "init")) {
    throw new Error("Expected prath-stack [init]. See --help.");
  }
  if (opts.help) return console.log(help);
  if (opts.version) {
    return console.log(JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version);
  }

  let hosts = selection(opts.agents, ids(agents), "agents");
  let chosen = selection(opts.skills, ids(skills), "skills");
  const groups = selection(opts.categories, ids(categories), "categories");
  for (const group of categories.filter(c => groups.has(c.id))) {
    for (const skill of group.skills) chosen.add(skill.id);
  }

  const tty = process.stdin.isTTY && process.stdout.isTTY;
  const dry = opts["dry-run"];
  if ((!tty || opts.yes) && (!hosts.size || !chosen.size)) {
    throw new Error("Supply --agents and either --categories or --skills. See --help.");
  }
  if (!tty && !opts.yes && !dry) throw new Error("Use --yes or --dry-run when unattended.");
  const wizard = tty && !opts.yes && !(hosts.size && chosen.size);
  if (wizard) ui.intro("prath-stack");
  const dir = opts.dir ?? (wizard ? await ask<string>(ui.text({
    message: "Workspace directory", placeholder: process.cwd(), defaultValue: process.cwd(),
    validate(value) {
      try { workspace(value || process.cwd()); }
      catch { return "Enter an existing directory."; }
    },
  })) : process.cwd());
  const base = workspace(dir);
  console.log(`Workspace  ${base}\n${shared}`);

  if (!hosts.size) {
    hosts = new Set(await ask<string[]>(ui.multiselect({
      message: "Choose directories",
      options: agents.map(agent => ({
        value: agent.id,
        label: `${agent.label} (${agent.root}/skills)`,
      })),
      required: true,
    })));
  }
  if (!chosen.size) {
    chosen = await chooseSkills(new Set(
      categories.filter(category => category.selected).flatMap(category => ids(category.skills)),
    ));
  }

  const roots = new Set(agents.filter(a => hosts.has(a.id)).map(a => a.root));
  const entries = [...roots].flatMap(root => [...chosen].map(skill => inspect(base, root, skill)));
  for (const entry of entries) {
    console.log(`${entry.action.padEnd(8)} ${relative(base, entry.target)}`);
    for (const change of entry.changes) console.log(`         ${change}`);
  }
  if (dry) return console.log("Dry run. No files changed.");
  const selected = [];
  for (const entry of entries) {
    if (entry.action === "skip") continue;
    if (entry.action === "replace") {
      if (!tty) throw new Error("Conflicts require interactive approval. No files changed.");
      if (!await ask<boolean>(ui.confirm({
        message: `Replace the entire ${relative(base, entry.target)} folder?`,
        initialValue: false,
      }))) continue;
    }
    selected.push(entry);
  }
  if (selected.length && !opts.yes && !await ask<boolean>(ui.confirm({
    message: `Install ${selected.length} skill folder(s) in ${base}?`,
  }))) throw new Cancelled();
  install(selected);
  const added = selected.filter(e => e.action === "add").length;
  console.log(`Added ${added}, replaced ${selected.length - added}, skipped ${entries.length - selected.length}.`);
}

main().catch(error => {
  if (error instanceof Cancelled) {
    ui.cancel("Cancelled. No files changed.");
    process.exitCode = 130;
  } else {
    console.error(`prath-stack: ${error.message}`);
    process.exitCode = 1;
  }
});
