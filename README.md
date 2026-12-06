# prath-stack

Install portable agent skills in an existing workspace. Requires Node.js 22 or later.

## Run from this checkout

```sh
npm ci
npm run build
node dist/cli.js
```

The wizard asks for a workspace, agents, and skills. Use the arrow keys to move, Space to toggle a category or skill, and Enter to continue. Review destinations before confirming. Ctrl+C cancels a prompt without writing.

Essentials starts selected and includes `plan-critic` and `lean-code`. Mobile Design includes `mobile-design`. No agent starts selected.

Codex and Cursor share `.agents/skills/`. Claude Code uses `.claude/skills/`. Other agents that scan these locations may also discover the skills. Each host decides when to use them. The CLI leaves workspace instructions alone.

## Use the installed command

```sh
prath-stack
prath-stack init --agents codex,cursor --categories essentials --dry-run
prath-stack init --agents claude-code --skills lean-code,mobile-design --dir ./app --yes
```

`init` is optional. `--dir` defaults to the current directory. Combine comma-separated `--categories` and `--skills` to replace the default selection. See `--help` for names or `--version` for the package version.

Unattended runs need explicit agents and skills or categories, plus `--dry-run` or `--yes`. A dry run never writes. Identical and unselected folders stay untouched.

For a conflict, the preview lists changes and removals. Keeping the existing folder is the default. Replacing the **entire folder** requires interactive consent even with `--yes`. Unattended installs stop before writing on conflicts. The CLI rejects symlinks inside installation paths and rolls back changes on write errors. It leaves no tracking file.

## Test the package locally

```sh
npm test
npm pack
```

From a different workspace, run the tarball without publishing it. Substitute the actual path and filename from `npm pack`.

```sh
npm exec --package=/absolute/path/prath-stack-0.1.0.tgz -- prath-stack
```

The terminal test uses Expect and skips if it is unavailable. To add a skill, place its self-contained folder under `skills/` and list it in `src/catalog.ts`.
