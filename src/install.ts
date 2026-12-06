import { createHash } from "node:crypto";
import {
  cpSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync,
  realpathSync, renameSync, rmdirSync, rmSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const sources = fileURLToPath(new URL("../skills/", import.meta.url));
type Tree = Map<string, string>;

export function workspace(input: string) {
  if (!input.trim()) throw new Error("Specify an existing workspace directory.");
  const path = realpathSync(resolve(input));
  if (!lstatSync(path).isDirectory()) throw new Error(`Not a directory: ${path}`);
  return path;
}

function directory(path: string) {
  const stat = lstatSync(path, { throwIfNoEntry: false });
  if (stat && !stat.isDirectory()) throw new Error(`Expected a real directory: ${path}`);
  return Boolean(stat);
}

// Include empty directories and executable bits as well as file contents.
function snapshot(root: string): Tree {
  const tree: Tree = new Map();
  function walk(relative: string) {
    const path = join(root, relative);
    const stat = lstatSync(path);
    if (stat.isDirectory()) {
      if (relative) tree.set(relative, "directory");
      for (const name of readdirSync(path).sort()) walk(join(relative, name));
    } else if (stat.isFile()) {
      const hash = createHash("sha256").update(readFileSync(path)).digest("hex");
      tree.set(relative, `${stat.mode & 0o111}:${hash}`);
    } else {
      throw new Error(`Refusing symlink or special file: ${path}`);
    }
  }
  walk("");
  return tree;
}

function diff(before: Tree, after: Tree) {
  const changes: string[] = [];
  for (const [name, value] of after) {
    if (before.get(name) !== value) changes.push(`${before.has(name) ? "change" : "add"} ${name}`);
  }
  for (const name of before.keys()) {
    if (!after.has(name)) changes.push(`remove ${name}`);
  }
  return changes;
}

export function inspect(base: string, host: string, skill: string) {
  if (!/^\.[a-z-]+$/.test(host) || !/^[a-z0-9-]+$/.test(skill)) {
    throw new Error("Invalid catalog path.");
  }
  const source = join(sources, skill);
  if (!directory(sources) || !directory(source)) throw new Error(`Missing bundled skill: ${skill}`);
  const after = snapshot(source);
  if (!after.has("SKILL.md") || after.get("SKILL.md") === "directory") {
    throw new Error(`Missing SKILL.md in ${source}`);
  }
  const parents = [join(base, host), join(base, host, "skills")];
  const target = join(parents[1], skill);
  const before = parents.every(directory) && directory(target) ? snapshot(target) : undefined;
  const changes = before ? diff(before, after) : [];
  const action = !before ? "add" : changes.length ? "replace" : "skip";
  return { base, parents, target, source, before, after, changes, action };
}

type Entry = ReturnType<typeof inspect>;

export function install(entries: Entry[]) {
  if (!entries.length) return;
  const base = entries[0].base;
  if (workspace(base) !== base) throw new Error("Workspace changed. Run again.");
  const stage = mkdtempSync(join(base, ".prath-stack-"));
  const undo: (() => void)[] = [];
  let preserveBackups = false;
  try {
    for (const [i, entry] of entries.entries()) {
      const copy = join(stage, String(i));
      cpSync(entry.source, copy, { recursive: true });
      if (diff(entry.after, snapshot(copy)).length) throw new Error("Bundled skill changed. Run again.");
    }
    for (const [i, { parents, target, before }] of entries.entries()) {
      for (const path of parents) {
        if (!directory(path)) {
          mkdirSync(path);
          undo.push(() => rmdirSync(path));
        }
      }
      // The user may have edited a folder while the preview was open.
      if (directory(target) !== Boolean(before) || (before && diff(before, snapshot(target)).length)) {
        throw new Error(`Changed since preview: ${target}. Run again.`);
      }
      if (before) {
        const backup = join(stage, `backup-${i}`);
        renameSync(target, backup);
        undo.push(() => renameSync(backup, target));
      }
      const copy = join(stage, String(i));
      renameSync(copy, target);
      undo.push(() => renameSync(target, copy));
    }
  } catch (error) {
    try {
      for (const restore of undo.reverse()) restore();
    } catch (rollbackError) {
      preserveBackups = true;
      throw new Error(`${error}. Rollback failed (${rollbackError}). Recovery files at ${stage}`);
    }
    throw error;
  } finally {
    if (!preserveBackups) rmSync(stage, { recursive: true, force: true });
  }
}
