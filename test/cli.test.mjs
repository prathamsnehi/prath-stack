import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, realpathSync, rmSync, readdirSync, readFileSync, writeFileSync, mkdirSync, symlinkSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { inspect, install } from "../dist/install.js";
import { categories } from "../dist/catalog.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const cli = join(root, "dist/cli.js");
function fixture(t) {
  const dir = realpathSync(mkdtempSync(join(tmpdir(), "prath test-")));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}
function run(cwd, ...args) {
  return spawnSync(process.execPath, [cli, ...args], { cwd, encoding: "utf8" });
}
function ok(result) {
  assert.equal(result.status, 0, result.error?.message ?? result.stdout + result.stderr);
  return result.stdout;
}
const all = ["--agents", "codex,cursor,claude-code", "--categories", "essentials", "--skills", "lean-code,mobile-design"];

test("preview, separate directories, combined selection and identical rerun", t => {
  const dir = fixture(t);
  assert.match(ok(run(dir, ...all, "--dry-run")), /Dry run/);
  assert.match(ok(run(dir, ...all, "--dry-run")), /\.cursor\/skills/);
  assert.deepEqual(readdirSync(dir), []);
  writeFileSync(join(dir, "AGENTS.md"), "custom");
  assert.match(ok(run(dir, "init", ...all, "--yes")), /Added 9/);
  assert.deepEqual(readdirSync(dir).sort(), [".agents", ".claude", ".cursor", "AGENTS.md"]);
  assert.equal(readFileSync(join(dir, "AGENTS.md"), "utf8"), "custom");
  assert.match(ok(run(dir, ...all, "--yes")), /skipped 9/);
});

test("host-specific skill directories including kiro", t => {
  const cursor = fixture(t);
  assert.match(ok(run(cursor, "--agents", "cursor", "--skills", "lean-code", "--yes")), /Added 1/);
  assert.deepEqual(readdirSync(cursor), [".cursor"]);
  assert.equal(
    readFileSync(join(cursor, ".cursor/skills/lean-code/SKILL.md"), "utf8"),
    readFileSync(join(root, "skills/lean-code/SKILL.md"), "utf8"),
  );

  const kiro = fixture(t);
  assert.match(ok(run(kiro, "--agents", "kiro", "--skills", "lean-code", "--yes")), /Added 1/);
  assert.deepEqual(readdirSync(kiro), [".kiro"]);
  assert.equal(
    readFileSync(join(kiro, ".kiro/skills/lean-code/SKILL.md"), "utf8"),
    readFileSync(join(root, "skills/lean-code/SKILL.md"), "utf8"),
  );

  const shared = fixture(t);
  assert.match(ok(run(shared, "--agents", "default,codex", "--skills", "lean-code", "--yes")), /Added 1/);
  assert.deepEqual(readdirSync(shared), [".agents"]);
  assert.deepEqual(readdirSync(join(shared, ".agents/skills")), ["lean-code"]);
});

test("utils installs socratic-tutor and its license", t => {
  const dir = fixture(t);
  assert.match(ok(run(dir, "--agents", "codex", "--categories", "utils", "--yes")), /Added 1/);
  const installed = join(dir, ".agents/skills");
  assert.deepEqual(readdirSync(installed), ["socratic-tutor"]);
  for (const file of ["SKILL.md", "LICENSE"]) {
    assert.deepEqual(
      readFileSync(join(installed, "socratic-tutor", file)),
      readFileSync(join(root, "skills/socratic-tutor", file)),
    );
  }
});

test("ui-design installs extract-taste and its helper files", t => {
  const dir = fixture(t);
  assert.match(ok(run(dir, "--agents", "codex", "--categories", "ui-design", "--yes")), /Added 1/);
  const installed = join(dir, ".agents/skills");
  assert.deepEqual(readdirSync(installed), ["extract-taste"]);
  for (const file of ["SKILL.md", "LICENSE", "measure.mjs", "canvas/index.html", "canvas/canvas.js"]) {
    assert.deepEqual(
      readFileSync(join(installed, "extract-taste", file)),
      readFileSync(join(root, "skills/extract-taste", file)),
    );
  }
});

test("invalid and incomplete unattended requests never write", t => {
  const dir = fixture(t);
  for (const args of [[], ["--yes"], all, ["oops"], [...all, "--agents", "unknown"],
    [...all, "--skills", "../foo"], [...all, "--categories", ""], [...all, "--dir", "missing", "-y"]]) {
    assert.equal(run(dir, ...args).status, 1);
  }
  assert.deepEqual(readdirSync(dir), []);
  const help = ok(run(dir, "-h"));
  assert.match(help, /--categories/);
  assert.match(help, /default, codex, cursor, claude-code, kiro/);
  assert.match(help, /\.cursor\/skills/);
  assert.match(help, /\.kiro\/skills/);
  assert.equal(ok(run(dir, "-v")).trim(), JSON.parse(readFileSync(join(root, "package.json"))).version);
});

test("conflict preview includes removals and blocks unattended writes", t => {
  const dir = fixture(t);
  const folder = join(dir, ".claude/skills/lean-code");
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "SKILL.md"), "mine");
  writeFileSync(join(folder, "extra"), "keep");
  const preview = ok(run(dir, ...all, "--dry-run"));
  assert.match(preview, /change SKILL.md/);
  assert.match(preview, /remove extra/);
  assert.equal(run(dir, ...all, "-y").status, 1);
  assert.deepEqual(readdirSync(dir), [".claude"]);
  ok(run(dir, "--agents", "claude-code", "--skills", "mobile-design", "-y"));
  assert.equal(readFileSync(join(folder, "SKILL.md"), "utf8"), "mine");
  assert.equal(readFileSync(join(folder, "extra"), "utf8"), "keep");
});

test("refuse linked parents, skill folders and nested links", t => {
  const external = fixture(t);
  for (const rel of [".agents", ".agents/skills", ".agents/skills/lean-code", ".agents/skills/lean-code/sub",
    ".cursor", ".cursor/skills", ".cursor/skills/lean-code"]) {
    const dir = fixture(t);
    const link = join(dir, rel);
    mkdirSync(join(link, ".."), { recursive: true });
    symlinkSync(external, link, "junction");
    assert.equal(run(dir, ...all, "-y").status, 1);
  }
  assert.deepEqual(readdirSync(external), []);
});

test("mid-install failure restores replaced folders and removes new ones", t => {
  const dir = fixture(t);
  const first = join(dir, ".agents/skills/lean-code");
  mkdirSync(first, { recursive: true });
  writeFileSync(join(first, "local"), "mine");
  const plan = [inspect(dir, ".agents", "lean-code"), inspect(dir, ".claude", "plan-critic"),
    inspect(dir, ".agents", "mobile-design")];
  mkdirSync(plan[2].target);
  assert.throws(() => install(plan), /Changed since preview/);
  assert.deepEqual(readdirSync(dir), [".agents"]);
  assert.deepEqual(readdirSync(first), ["local"]);
  assert.equal(readFileSync(join(first, "local"), "utf8"), "mine");
  assert.deepEqual(readdirSync(plan[2].target), []);
});

test("catalog covers each bundled skill exactly once", () => {
  assert.deepEqual(categories.flatMap(c => c.skills.map(s => s.id)).sort(),
    readdirSync(join(root, "skills")).filter(s => !s.startsWith(".")).sort());
});

test("interactive wizard, conflict choices and cancellation", t => {
  const dir = fixture(t);
  const result = spawnSync("expect", [join(root, "test/wizard.exp"), cli, dir],
    { cwd: dir, encoding: "utf8", timeout: 30000 });
  if (result.error?.code === "ENOENT") return t.skip("Expect is unavailable");
  ok(result);
});
