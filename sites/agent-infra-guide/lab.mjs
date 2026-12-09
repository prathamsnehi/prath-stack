import { copyFileSync, cpSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "../..");
const lab = join(root, ".agent-infra-lab");
const project = join(lab, "project");
const marker = join(lab, ".prath-stack-tutorial");

function assertRegular(path) {
  const file = lstatSync(path);
  if (file.isDirectory()) {
    for (const name of readdirSync(path)) assertRegular(join(path, name));
  } else if (!file.isFile()) {
    throw new Error(`Expected a regular file or directory at ${path}`);
  }
}

function setup() {
  if (Number(process.versions.node.split(".")[0]) < 22) throw new Error("This lab requires Node.js 22 or newer.");
  const entries = ["package.json", "package-lock.json", "tsconfig.json", "src", "test", "skills"];
  for (const entry of entries) assertRegular(join(root, entry));
  try {
    mkdirSync(lab);
  } catch (error) {
    if (error.code === "EEXIST") throw new Error("The lab already exists. Run reset to move it aside, or continue with the existing copy.");
    throw error;
  }
  writeFileSync(marker, "prath-stack tutorial v1\n", { flag: "wx" });
  mkdirSync(project);
  for (const entry of entries) cpSync(join(root, entry), join(project, entry), { recursive: true });
  copyFileSync(join(here, "lab-check.mjs"), join(project, "lab-check.mjs"));

  const file = join(project, "package.json");
  const packageJson = JSON.parse(readFileSync(file, "utf8"));
  // Seed precisely one defect in the copy. The source project still ships all its skills.
  const includedSkills = readdirSync(join(project, "skills"), { withFileTypes: true })
    .filter(entry => entry.isDirectory() && entry.name !== "mobile-design")
    .map(entry => `skills/${entry.name}/`);
  packageJson.files = ["dist/", ...includedSkills];
  Object.assign(packageJson.scripts, {
    "lab:test": "node lab-check.mjs test",
    "verify:package": "node lab-check.mjs check",
    "verify:install": "node lab-check.mjs install",
    "lab:gate": "node lab-check.mjs gate",
    "lab:results": "node lab-check.mjs results",
  });
  const seeded = JSON.stringify(packageJson, null, 2) + "\n";
  writeFileSync(file, seeded);
  writeFileSync(join(lab, "baseline-package.json"), seeded);
  writeFileSync(join(project, "AGENTS.md"), `# Packaging lab

The catalog is in src/catalog.ts. Source folders are in skills/.
A folder present in the source can still be absent from the npm package.

- Run npm run lab:test in this copied project for source tests.
- Run npm run verify:package to list and check what ships.
- Run npm run verify:install for acceptance. From a fresh consumer directory,
  the packaged CLI must successfully install mobile-design.
- The seeded failure is in the package file allowlist. Keep the TypeScript
  implementation and the skill folders unchanged.
`);
  console.log("Created .agent-infra-lab/project with a seeded packaging bug.");
}

function reset() {
  const stat = lstatSync(lab, { throwIfNoEntry: false });
  if (!stat) return console.log("No lab to reset.");
  if (!stat.isDirectory() || !existsSync(marker) || !lstatSync(marker).isFile()
      || readFileSync(marker, "utf8") !== "prath-stack tutorial v1\n") {
    throw new Error("The existing path is not a tutorial lab. It was left in place.");
  }
  const backup = join(root, `.agent-infra-lab-backup-${Date.now()}`);
  renameSync(lab, backup);
  console.log(`Moved the old lab to ${backup}. Run setup to start again.`);
}

try {
  if (process.argv.length !== 3 || !["setup", "reset"].includes(process.argv[2])) {
    throw new Error("Usage: node sites/agent-infra-guide/lab.mjs setup|reset");
  }
  if (process.argv[2] === "setup") setup();
  else reset();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
