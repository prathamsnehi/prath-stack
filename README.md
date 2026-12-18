# prath-stack

Install portable agent skills in an existing workspace. Requires Node.js 22 or later.

## Run from this checkout

```sh
npm ci
npm run build
node dist/cli.js
```

The wizard asks for a workspace, install directories, and skills. Space toggles a directory. Enter opens one category; Space toggles that category’s skills, and Enter returns to the category list. Continue leaves the list. `essentials` starts selected. Review destinations before confirming. Ctrl+C cancels a prompt without writing.

`essentials` starts selected and includes `plan-critic` and `lean-code`. The optional `mobile-design` category includes `mobile-design`. The optional `ui-design` category includes `extract-taste`, which turns visual references into editable design canvases. The optional `utils` category includes `socratic-tutor`, which tutors a topic by questioning until the user demonstrates mastery. No agent starts selected.

`extract-taste` is bundled with its MIT license and comes from Julien Thibeaut’s skills repository. [Source revision](https://github.com/ibelick/skills/tree/aa3806d9817883d1c9d7a0a31d14d22d2da06571/skills/extract-taste)

`socratic-tutor` is bundled with its MIT license and comes from Jane Street’s agent skills repository. [Source revision](https://github.com/janestreet/agent_skills/tree/7c6715c29548a3b39d4a9545c698ee4fd17a7213/socratic-tutor)

Default and Codex install to `.agents/skills/`. Cursor installs to `.cursor/skills/`. Claude Code uses `.claude/skills/`. Kiro uses `.kiro/skills/`. Other agents that scan these locations may also discover the skills. Each host decides when to use them. The CLI leaves workspace instructions alone.

## Use the installed command

```sh
prath-stack
prath-stack init --agents default,cursor --categories essentials --dry-run
prath-stack init --agents codex --categories ui-design --yes
prath-stack init --agents codex --categories utils --yes
prath-stack init --agents claude-code --skills lean-code,mobile-design --dir ./app --yes
prath-stack init --agents kiro --categories essentials --yes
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

## Publish a release

After the workflow is on GitHub, add a **GitHub Actions** trusted publisher in the [npm package settings](https://www.npmjs.com/package/prath-stack/access). Use owner `prathamsnehi`, repository `prath-stack`, and workflow filename `publish.yml`. Leave Environment blank and allow direct publishing with `npm publish`. [npm Trusted Publishing setup](https://docs.npmjs.com/trusted-publishers/)

For each release, bump the version with `npm version patch --no-git-tag-version` or the appropriate minor or major bump. Commit the updated manifest and lockfile and merge them to `main`. The workflow skips versions already on npm. For a new version, it runs the tests, installs and checks the tarball, then publishes that same tarball. You can also run **Publish to npm** manually from `main`.
