# Agent Infrastructure Tutorial

Open `dist/index.html` in a browser. For a local HTTP preview, run this from the prath-stack repo root and open [the tutorial](http://127.0.0.1:8765/).

```sh
python3 -m http.server 8765 --bind 127.0.0.1 --directory sites/agent-infra-guide/dist
```

The eight chapters follow a packaging bug in a disposable copy of prath-stack. Start from the repo root with Node.js 22 or newer, npm, and access to the npm registry.

```sh
node sites/agent-infra-guide/lab.mjs setup
cd .agent-infra-lab/project
npm ci --ignore-scripts --no-audit --no-fund --cache ../npm-cache
```

Keep the terminal in the copied project as you follow the site. The first packaging check and first installed CLI check should fail because the seeded package excludes `mobile-design`. You’ll fix the copied manifest and repeat both checks. Each acceptance run installs the packed CLI into a fresh consumer under `.agent-infra-lab/runs/`.

Setup stops if a lab already exists. To start fresh, run `node sites/agent-infra-guide/lab.mjs reset` from the repo root. Reset moves the existing lab to a Git-ignored backup. Run setup again afterwards.

The site stores chapter completion and plan choices in the current browser when local storage is available. It includes the original [research report](../../docs/agentic-infra-research.md) as a download. Host configuration and benchmark figures reflect the supplied research.
