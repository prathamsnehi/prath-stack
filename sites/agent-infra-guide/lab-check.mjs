import { spawnSync } from "node:child_process";
import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const project = dirname(fileURLToPath(import.meta.url));
const lab = dirname(project);
const marker = join(lab, ".prath-stack-tutorial");
const runDir = join(lab, "runs");
const journal = join(lab, "install-results.jsonl");
const npm = process.platform === "win32" ? "npm.cmd" : "npm";

function run(args, cwd = project) {
  const tmp = join(lab, "tmp");
  mkdirSync(tmp, { recursive: true });
  const result = spawnSync(npm, ["--prefix", cwd, ...args], {
    cwd,
    env: { ...process.env, npm_config_cache: join(lab, "npm-cache"), TMPDIR: tmp, TEMP: tmp, TMP: tmp },
    encoding: "utf8",
    shell: process.platform === "win32",
  });
  if (result.error) throw result.error;
  return result;
}

function checked(result, action) {
  if (result.status !== 0) throw new Error(`${action} failed.\n${result.stderr || result.stdout}`);
  return result.stdout;
}

function listing() {
  const stdout = checked(run(["pack", "--dry-run", "--json", "--ignore-scripts"]), "Package listing");
  return JSON.parse(stdout)[0].files.map(file => file.path);
}

async function check() {
  const { categories } = await import(pathToFileURL(join(project, "dist/catalog.js")));
  const files = new Set(listing());
  const missing = categories.flatMap(category => category.skills)
    .map(skill => `skills/${skill.id}/SKILL.md`)
    .filter(path => !files.has(path));
  if (missing.length) {
    console.error(`FAIL Package contents\n${missing.map(path => `Missing: ${path}`).join("\n")}\nCheck the files list in package.json.`);
    return 1;
  }
  console.log("PASS Package contains every catalog skill.");
  return 0;
}

function install() {
  checked(run(["run", "build"]), "Build");
  mkdirSync(runDir, { recursive: true });
  const consumer = mkdtempSync(join(runDir, "consumer-"));
  writeFileSync(join(consumer, "package.json"), '{"name":"prath-stack-lab-consumer","private":true}\n');
  const [pack] = JSON.parse(checked(run(["pack", "--json", "--ignore-scripts", "--pack-destination", consumer]), "Pack"));
  checked(run(["install", "--ignore-scripts", "--no-audit", "--no-fund", `./${pack.filename}`], consumer), "Consumer install");
  if (!existsSync(join(consumer, "node_modules/prath-stack/package.json"))) {
    throw new Error("The tarball was not installed in the fresh consumer.");
  }
  const args = ["exec", "--offline", "--", "prath-stack", "init", "--agents", "codex", "--skills", "mobile-design", "--yes"];
  const observed = run(args, consumer);
  const expected = join(consumer, ".agents/skills/mobile-design/SKILL.md");
  const passes = observed.status === 0 && existsSync(expected)
    && readFileSync(expected).equals(readFileSync(join(project, "skills/mobile-design/SKILL.md")));
  const failure = observed.stderr.trim() || (observed.status === 0 ? "Installed skill missing or differs from source." : observed.stdout.trim());
  const message = passes ? "Installed CLI copied mobile-design unchanged." : failure;
  const path = relative(lab, consumer);
  appendFileSync(journal, JSON.stringify({ passed: passes, path, status: observed.status, message }) + "\n");
  console.log(`${passes ? "PASS" : "FAIL"} ${message}\nConsumer: ../${path}`);
  return passes ? 0 : 1;
}

function results() {
  if (!existsSync(journal)) throw new Error("Run npm run verify:install first.");
  const outcomes = readFileSync(journal, "utf8").trim().split("\n").map(JSON.parse);
  for (const [index, row] of outcomes.entries()) {
    console.log(`${index + 1}. ${row.passed ? "PASS" : "FAIL"} ${row.message} · ../${row.path}`);
  }
  return 0;
}

try {
  if (!existsSync(marker) || realpathSync(process.cwd()) !== realpathSync(project)) {
    throw new Error("Run the lab checks from .agent-infra-lab/project.");
  }
  switch (process.argv[2]) {
    case "test": {
      const result = run(["test"]);
      process.stdout.write(result.stdout);
      process.stderr.write(result.stderr);
      process.exitCode = result.status ?? 1;
      break;
    }
    case "check":
      if (!existsSync(join(project, "dist/catalog.js"))) throw new Error("Run npm run lab:test or npm run build first.");
      process.exitCode = await check();
      break;
    case "install":
      process.exitCode = install();
      break;
    case "gate": {
      if (!existsSync(join(project, "dist/catalog.js"))) throw new Error("Run npm run lab:test or npm run build first.");
      const status = await check();
      console.log(status ? "Completion gate: return to the fix." : "Completion gate: accept this check.");
      process.exitCode = status;
      break;
    }
    case "results":
      process.exitCode = results();
      break;
    default:
      throw new Error("Choose test, check, install, gate, or results.");
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
