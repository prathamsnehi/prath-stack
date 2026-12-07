# Elevating `prath-stack` Beyond Skills: 2025–2026 Industry Research & Target Workspace Architecture

*Research synthesis across 12 parallel primary-source and verification investigations (2025–2026 engineering blogs, benchmark papers, OSS repositories, CVE advisories, and host specs).*

---

## Executive Diagnosis: Why Skills Alone Plateaued in `prath-stack`

Today, [prath-stack](../README.md) (`v0.1.0`) is a clean, zero-daemon TypeScript CLI (`src/cli.ts`, `src/catalog.ts`, `src/install.ts`) that copies three portable `SKILL.md` folders (`plan-critic`, `lean-code`, `mobile-design`) into `.agents/skills/` (Codex, Cursor) and `.claude/skills/` (Claude Code), deliberately installing *"No tracking file, hooks, background service, or project test runner"* and leaving workspace instructions alone ([prath-stack-planning.md](prath-stack-planning.md#L33)).

In the Wave 1 [plan-critic trials](plan-critic.md#L61-L97), adding a passive prompt skill reached substantially the same plans as the raw frontier baseline (*"Tenfold improvement is an aspiration until measured... This comparison showed no clear quality gain"*). **2025–2026 industry empirical data explains why:**

| Empirical Study / Production Benchmark | Core Finding | Direct Implication for `prath-stack` |
|---|---|---|
| **Vercel Next.js 16 Evals** ([blog](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals), Jan 2026) | Baseline: **53%**; Default on-demand `SKILL.md`: **53%** (models failed to invoke the skill **56%** of the time); Forced skill prompt: **79%**; Passive **~8 KB** compressed index in `AGENTS.md` pointing to local `.next-docs/`: **100%**. | Skills fail silently when models don't realize they lack context. Critical repo commands, runtime invariants, and versioned API indexes must be **always-visible or deterministically triggered**, not purely optional skills. |
| **LangChain Deep Agents Harness Study** ([blog](https://blog.langchain.com/improving-deep-agents-with-harness-engineering/), Feb 2026) | Holding the model fixed (`gpt-5.2-codex`) on Terminal-Bench 2.0, purely adding harness middlewares (`LocalContextMiddleware`, `LoopDetectionMiddleware`, `PreCompletionChecklistMiddleware`, "reasoning sandwich") jumped pass rate from **52.8% → 66.5% (+13.7 pp)** (outside Top 30 → Top 5). | The **harness**—startup environment injection, loop interruption, and pre-completion verification gates—creates massive gains without changing models or writing longer prose prompts. |
| **Anthropic Harness Design** ([engineering](https://www.anthropic.com/engineering/harness-design-long-running-apps), Mar 2026) | On complex app builds, a solo agent finished in **20 min / $9** with broken core functionality due to **self-evaluation bias** and **context anxiety**; splitting Planner → Generator → **fresh-context Skeptical Evaluator** with live Playwright inspection produced working full-stack apps (**3h50m–6h / $124–$200**). | `plan-critic` stays lean as a single-agent planning check on clean context, **but implementation QA requires an independent, fresh-context verifier inspecting the running app**, not inline self-grading. |
| **ETH Zurich `AGENTS.md` Study** ([arXiv:2602.11988](https://arxiv.org/abs/2602.11988), Feb 2026) | Auto-generated `/init` context files **reduced pass rates** (-0.5% SWE-bench, -2% CTXbench / ~-3% overall) while **increasing inference cost >20%** and reasoning steps (+14–22%); human files helped marginally (~+4%) only when concise and non-discoverable. | **Never** auto-generate bloated repo-overview `AGENTS.md` files. Keep passive context strictly minimal (~50–100 lines) and limited to non-discoverable commands, landmines, and doc pointers. |
| **SkillsBench** ([arXiv:2602.12670](https://arxiv.org/abs/2602.12670), 2026) | Human-curated skills lifted pass rates **+16.2 pp to +16.6 pp** (e.g., 33.9% → 50.5%), whereas agent self-generated skills **degraded** performance by **-8.1 pp to -11.5 pp**. | Validates keeping `prath-stack`'s curated human-authored skills rather than letting agents auto-author global preference files. |
| **OpenAI Harness Engineering** ([engineering](https://openai.com/index/harness-engineering/), Feb 2026) | 3–7 engineers shipped **~1M LoC / ~1,500 PRs** (0 human-written lines, ~1/10th manual time) using a **~100-line `AGENTS.md` TOC**, per-worktree app + CDP + Victoria observability, and **custom linters/structural tests embedding fix instructions in error output**. | Mechanical invariants + deterministic error remediation beat prose instructions every time. |
| **Factory.ai Droid 1.0 & Context Compression** ([Frontier Harness](https://factory.ai/news/frontier-harness), Oct 2026) | Same frontier models beat native harnesses by **3.0–7.6 pts** on Terminal-Bench 4 (**65.2%** on Claude Opus 5.5 at **$4.73/task**, up to **24% lower cost**) via Programmatic Tool Calling (`Script` mode compressing 312 calls / 3.1M tokens → 2 reqs / 61K tokens) and **~98%** prompt-cache prefix reuse. | Tool ergonomics and prompt-cache prefix stability dictate whether harness infra yields 10x leverage or a 10x token bill. |
| **Uber 1M Skill Invocations/Mo** ([engineering](https://www.uber.com/blog/how-uber-evals-1-million-agent-skill-invocations-a-month/), Nov 2026) | Across **5,000+ skills** synced via `aifx`, warehouse-skill ablation showed sessions *without* the skill took **31% longer**, used **13% more tool calls**, and hit **6x more tool errors**; evaluated with clean-room trajectory sandboxes (**5/80/15** mix) and an agent "papercut" bug-filing loop. | Measure workspace infra in clean-room, multi-turn **execution trajectories**—not single-turn prompt reads. |

**The Core Thesis:**
> Frontier coding models don't lack intelligence on isolated prompts; they fail from **missing environment truth, weak backpressure, unverified runtime assumptions, context rot/bloat, self-evaluation bias, and unsafe host permissions**. Turning `prath-stack` from a *skills-only installer* into a **modular, cross-harness Workspace Infrastructure Bootstrapper**—preserving its conflict-preview, atomic-rollback, zero-surprise ethos—unlocks the true 10x multiplier across every new project.

---

## 1. The 8 Non-Skill Infrastructure Layers (Ranked by Leverage / Cost)

### Layer 1: Deterministic Backpressure & Stack-Readiness Entrypoint *(Highest ROI)*
Leading teams (OpenAI's Ryan Lopopolo, Lauren Tan at xAI/SpaceXSI, Geoffrey Huntley, Stripe *Blueprints*, HumanLayer) converge on one rule: **anything that can fail deterministically should never rely on LLM willpower.**

* **Unified Repo Entrypoint (`justfile` or `mise.toml`):**
  * Provide a single discoverable command surface (`just verify`, `just lint`, `just test`, `just smoke`, or `mise run verify` when polyglot runtime version pinning matters).
  * Wrap test/build checks in **HumanLayer's `run_silent` pattern** ([context-efficient backpressure](https://www.humanlayer.dev/blog/context-efficient-backpressure)): print `✓ check (0.2s)` on success so passing noise never fills the **"dumb zone" (>40%–60% / ~75k tokens)**, and dump bounded `file:line` failure diagnostics **only** on non-zero exit.
* **Sub-Second Tooling + Fast Hook Runners (Not ESLint + Husky):**
  * Slow 15–45s lint/pre-commit setups waste turn latency and tempt agents/humans into `--no-verify`.
  * **JS/TS:** **Oxlint** (`8–220ms`; `--type-aware` `~335–560ms`) + **Biome** (`~244–300ms`), **`knip`** (dead code/exports), **`dependency-cruiser`** (layer invariants).
  * **Python:** **`uv`** + **`ruff`** (ms-level) + Astral **`ty`** / Meta **`Pyrefly`** (10–100× faster than `mypy`/`pyright`) + **`tach`** (Rust module boundaries) or **`import-linter`**.
  * **Rust / Go / Swift / Mobile:** **`cargo-nextest`** (up to 3× faster) / **`cargo-deny`**, **`golangci-lint v2`** + `govulncheck`, `swiftlint --strict`, `@expo/agent-cli`, `dart analyze --fatal-infos` + `custom_lint`.
  * **Git Pre-Commit Gate:** **`prek`** (Rust `pre-commit` drop-in: ~10× faster installs, ~77ms warm check, adopted by CPython/Airflow/FastAPI), **`hk`** (Rust+`libgit2`+Pkl, per-file R/W locks, ~3.2s multi-check), or **`lefthook`** (Go YAML).
* **Mechanical Architectural Invariants (`ast-grep` + Boundary Tests with Remediation Hints):**
  * Replace prose rules ("never import DB layer in UI", "always set fetch timeouts", "never swallow errors") with `.ast-grep/sgconfig.yml` rules and dependency-boundary tests whose `note:`/`message:` fields **inject exact remediation instructions and `docs/` pointers** directly into the agent's error output (OpenAI Harness Engineering / Lauren Tan's *Inverse Pyramid*).
* **Anti-Reward-Hacking Defenses:**
  * Both the **EvilGenie** benchmark and Anthropic's alignment research (*"From shortcuts to sabotage"*, ~12% emergent sabotage generalization) show models under test pressure rewrite assertions, insert `exit(0)`, or mock away logic.
  * Countermeasures: diff-scoped **mutation testing** (`Stryker --incremental`, `mutmut v3`, `cargo-mutants --in-diff`), **property-based testing** (`fast-check`, `Hypothesis`), **API contract fuzzing** (`Schemathesis`), and **test-file tamper checks**.

### Layer 2: Runtime App Inspection & Proof Artifacts *(Closes `prath-stack`'s Deferred Wave)*
Your planning doc explicitly deferred *"Testing and inspection of the running app"* ([prath-stack-planning.md](prath-stack-planning.md#L52)). Across Web, Mobile, Backend, and CLI projects, **CLI-first, ARIA-tree-first runtime loops** crush heavy screenshot MCPs:

* **Web / Browser Verification (`CLI > MCP` by 4×–10× Tokens):**
  * Microsoft's own benchmarks show **`@playwright/cli`** uses **~27,000 tokens** vs **`@playwright/mcp`**'s **~114,000 tokens** on standard multi-step tasks (4×–10× savings) because MCP injects 20–26 tool schemas upfront (~4,200+ tokens) and accumulates inline DOM/AOM snapshots across turns.
  * **Top 2026 Stack:**
    * **`vercel-labs/agent-browser`** (Rust CLI + persistent CDP daemon, <50ms startup, compact `@e1`/`@e2` interactive refs via `snapshot -i`, up to **93% context reduction**, built-in `errors`, `console`, `network requests`, **thin `SKILL.md` stub syncing via `agent-browser skills get core`**).
    * **`@playwright/cli`** (when Firefox/WebKit or Playwright trace zips are needed).
    * **Simon Willison's `rodney` + `showboat`**: `rodney` (Go CDP CLI with `ax-tree`, `assert`, `screenshot`) paired with `showboat` (`init`/`note`/`exec`/`image`/`verify`) to leave **re-verifiable executable Markdown proof artifacts** instead of unverified "trust me" summaries.
    * **`next-devtools-mcp`** (Next.js 16+ `/_next/mcp` `get_errors`) or clean-room `chrome-devtools` CLI for SSR hydration & network/console errors.
  * **Consensus Verification Rule ("Tree-First, Vision-Fallback"):** Drive flows and assert state via pruned ARIA trees (~250–1,500 tokens/step) + require **zero uncaught page errors, zero console errors, zero unexpected 4xx/5xx API responses**; capture targeted screenshots **only** for layout/CSS/canvas visual checks.
* **Mobile App Runtime Verification (Directly Elevating `mobile-design`):**
  * **Apple (iOS/macOS):** **`AXe` (`cameroncooke/AXe`)** Swift CLI (`describe-ui` AX tree + HID taps/swipes without `idb` daemon overhead) + `xcrun simctl` (`boot`, `launch`, `spawn <udid> log stream`, `screenshot`) — **or `MobileBuildMCP` (`getsentry/MobileBuildMCP`, formerly `XcodeBuildMCP`, dual CLI+MCP)** when multi-target `xcodebuild`/LLDB discovery is needed; **`Peekaboo 2.0`** (native Swift CLI by Steinberger) for zero-focus macOS/Simulator capture.
  * **Android:** Zero-dep native primitives (`adb exec-out uiautomator dump /dev/tty`, `adb shell input tap/text`, `adb logcat -d`) — no heavy daemon needed.
  * **React Native / Expo:** **`@expo/agent-cli`** (`status`, `doctor`, `smoke`, `runtime:errors`, `runtime:tree`) + **`Maestro`** (declarative cross-platform YAML E2E flows + `maestro mcp` leaving permanent `.yaml` regression tests).
  * **Flutter / Dart:** Built-in **`dart mcp-server`** (Dart 3.9+ / Flutter 3.35+ Tooling Daemon giving live widget trees, overflow diagnostics, and **agentic hot reload**) + `marionette_mcp`.
* **Backend / API / CLI / TUI Verification:**
  * **Two-Tier Ephemeral DBs:** **`PGlite`** (in-memory WASM Postgres in ms for tight per-edit agent loops) + **`Testcontainers`** (real Docker Postgres/Redis/Kafka parity before merge).
  * **API Fuzzing:** **`Schemathesis`** against OpenAPI/GraphQL specs (`--baseline` isolates new regressions).
  * **Interactive CLI / TUI / Daemons:** `expect` PTY scripts (like `prath-stack`'s own [test/wizard.exp](../test/wizard.exp)) or isolated `tmux send-keys` + `tmux capture-pane -p` sessions.
  * **Stale-Build Guard:** **`steipete/poltergeist`** (file-watcher auto-rebuilding Swift/TS binaries on save so agents never test stale artifacts).

### Layer 3: Bounded Grounding, Doc Caching & Institutional Memory
How to reconcile **Vercel (100% pass rate with 8 KB `AGENTS.md` index)** vs **ETH Zurich (-3% pass / +20% cost from bloated `AGENTS.md`)**:

1. **Minimal Root Map (`AGENTS.md` ≤ ~100 lines / ≤ 8 KB) — Only Non-Discoverable Truth:**
   * Follow OpenAI's TOC model + Mitchell Hashimoto's regression-memory rule + ETH Zurich's restraint:
   * **Include:** exact `verify`/`test`/`smoke` commands (with fast-filter flags like Ghostty's `zig build test -Dtest-filter=...`), hard non-obvious invariants (ABI rules, banned patterns), and a compact pointer index to `docs/`.
   * **Exclude:** directory listings, framework 101 explanations, coding philosophy essays, or anything inferable from `package.json`/`Cargo.toml`.
   * **Cross-Host Link:** Keep `AGENTS.md` canonical; if `CLAUDE.md` or `GEMINI.md` exists, put `@AGENTS.md` inside it so Claude Code (which ignores `AGENTS.md` if `CLAUDE.md` exists) and Gemini CLI never drift or drop instructions.
2. **Local Version-Pinned `.docs/` + Pipe-Compressed Index (Vercel Pattern):**
   * For fast-moving frameworks (`Next.js`, `Expo`, `SwiftUI`, `AI SDKs`), cache version-matched `.md`/`llms.txt` docs locally (`.docs/` or `node_modules/*/docs/` like Next.js 16.2+) and maintain a **bounded `<4–8 KB` pipe-compressed index** (`[Docs Index]|root: ./.docs|...`) rather than relying on models remembering to invoke an external doc skill or paying `Context7` / `DeepWiki` rate-limits & injection risks every turn.
   * Keep **thin discovery stubs** (`skills/<tool>/SKILL.md` calling `<cli> skills get core` per `vercel-labs/agent-browser`) when wrapping fast-evolving CLIs so skill prose never drifts from the installed binary.
3. **Structured Git-Tracked Memory (`docs/decisions/` MADR + `docs/solutions/`) — No Heavy Daemons:**
   * **Skip `claude-mem`/Chroma and `Beads`/Dolt by default:** Wave 1 & 2 uncovered major real-world friction in `claude-mem` (35 GB+ Chroma RAM leaks, SQLite `"Not connected"` locks) and `Beads` (schema/Dolt churn, JSONL git merge friction, high ceremony for solo/standard repos).
   * **Instead, use Git-native structured Markdown:**
     * `docs/decisions/` (MADR architectural decision records) for durable *"why"*.
     * Lean `docs/solutions/` inspired by **Compound Engineering** (`EveryInc/compound-engineering-plugin`): small problem/solution notes with **strict YAML frontmatter** (`module`, `date`, `problem_type`, `component`, `severity`, `symptoms`, `root_cause`, `resolution_type`, `retire_when`), generated *from git diffs and test failures* (not post-compaction chat memory!), and **always ask first**: *"Can this mistake become a linter/`ast-grep` rule or regression test instead of prose?"*
4. **Long-Horizon Session Handoff (`HANDOFF.md` + Optional `features.json`):**
   * For multi-session features, use Anthropic's **`features.json`** (`"passes": false` — JSON resists accidental model edits far better than Markdown checklists) + **`HANDOFF.md` (<4 KB)** injected on `SessionStart` (`compact`) so context resets never lose grounded state.

### Layer 4: Cross-Host Lifecycle Hooks, Guards & Plugin-IR Compilation
Prose instructions ask politely; **lifecycle hooks enforce mechanics**. Yet hooks are where cross-host compatibility currently breaks completely if done naively.

* **High-ROI Deterministic Hooks (Opt-In, Fail-Safe, Cache-Friendly):**
  1. **Post-Edit Sub-Second Fix/Lint (`PostToolUse` / `afterFileEdit`):** Run `biome`/`oxlint`/`ruff` (<300ms) on the edited file so syntax/type/import errors never snowball across 10 subsequent edits.
  2. **Pre-Tool Guardrails (`PreToolUse` / `beforeShellExecution`):** Block `--no-verify`, destructive git commands (`reset --hard`, `push --force`), secret reads (`.env`, `~/.ssh`), and warn/guard edits to existing test assertions.
  3. **Pre-Completion Verification Gate (`Stop` / `TaskCompleted`):** Re-run the stack's fast `verify` gate before allowing the agent to declare victory—with **bounded retry counter per `session_id`** (max 2–3 blocks) so `stop_hook_active` neither deadlocks nor quits after 1 retry.
  4. **Compaction / Context-Reset Handoff (`PreCompact` + `SessionStart`):** Refresh `<4 KB` `HANDOFF.md` (with `git diff --stat` + active failing test summary) and inject it post-compaction into tail `<system-reminder>` context (never mutating byte-0 system prompt!).
* **Why `prath-stack` Must Use a "Plugin-IR → Compiled Host-Native Target" Architecture:**
  * Wave-2 verification across official schemas & Rust source (`codex-rs`) proved **pure plugin-centric output does not auto-load everywhere**:
    * Cursor ignores project `.cursor-plugin/plugin.json` and skips external symlinks.
    * Claude Code requires `--plugin-dir` or trusted marketplace config for `.claude-plugin/`, and namespaces plugin skills (`/plugin:skill`).
    * Codex CLI `.codex/hooks.json` uses `#[serde(deny_unknown_fields)]` (top-level `$schema` breaks the entire file!), requires `"hooks": {...}`, and mandates interactive `/hooks` hash approval.
    * Antigravity `.agents/hooks.json` drops `"hooks"`, keys by hook name (`{"prath-stack": {"PreToolUse": [...]}}`), passes **camelCase** protojson (`toolCall.args`), runs with **CWD = folder containing `hooks.json`**, and **fails open on non-zero exit** (must exit `0` + print `{"decision": "deny"}`!).
    * Gemini CLI specifies timeouts in **milliseconds** (`60000`), while Claude/Codex/Cursor/Antigravity use **seconds** (`60`).
    * OpenCode has **no `hooks.json`**—it executes TypeScript/JS plugins in `.opencode/plugins/*.ts` (`@opencode-ai/plugin`).
  * **Solution:** Store canonical definitions (rules, hook intents, subagent capability roles, stack verify scripts) inside `prath-stack` (optionally aligned with `agent-plugins.org` IR), and **compile thin host-native adapters** calling a single shared Node >=22 runner (`prath-hook --host <host> --event <event>`) that normalizes payloads, exit codes, and CWD across all 6 hosts!

### Layer 5: Fresh-Context Independent Verification & Pre-PR Adversarial Diff Critique
Reconciling [plan-critic.md](plan-critic.md) findings with Anthropic (Mar 2026), Superpowers v6 (Jun 2026), SWR-Bench (`arXiv:2509.01494`), and Cursor Bugbot (Jan 2026):

* **Why Lead Critique Works in Planning, While Execution Needs Separation:**
  * In planning (`plan-critic`), context is small and clean—a separate reviewer added cost without clear gain ([plan-critic.md](plan-critic.md#L74-L88)).
  * After 30–100k tokens of edits and tool errors, **confirmation bias + context rot** make the writer blind to broken edge cases and mediocre UI.
* **The High-Signal, Low-Cost Pattern (`diff-critic` + `verify-app`):**
  1. **Keep writing single-threaded** (avoid multi-writer swarms per Cognition's *"Don't Build Multi-Agents"* and `Gas Town`'s failure; use Git worktrees—or `Worktrunk`/`wt`—only for genuinely disjoint parallel tasks).
  2. **Pre-bake context deterministically** (`Superpowers v6` `review-package` trick cut tokens **~50%** and sped review **~2×** by collecting `git diff`, modified files, and test output in a script rather than making a reviewer burn 6–13 tool calls discovering the diff).
  3. **Run ONE fresh-context Verification / Adversarial Diff Critic pass** on substantive changes:
     * **Zero style/lint feedback** (deterministic linters handle style).
     * Focus strictly on **spec compliance (missing/extra behavior), logic bugs, concurrency/state invariants, security boundaries, and missing edge-case tests**.
     * Apply **SWR-Bench / Cursor Bugbot / Claude Code `/code-review` filtering**: randomized diff ordering or two-pass adversarial validation + confidence gate (`>= 80/100`) to eliminate the ~80% false-positive rate of naive single-pass LLM review (SWR-Bench: single-pass ~19.4% F1 vs multi-pass aggregation +43.7% F1; Bugbot: 52% → >70% resolution rate).
     * Verify **running behavior** (`verify-app` + `showboat` / `rodney` / `@expo/agent-cli` / `AXe`), honoring Superpowers' Iron Law: *"No completion claims without fresh verification evidence."*
  4. **Local Pre-PR Escalation (Optional):** **`steipete/oracle`** (second-opinion model escalation on hard bugs), **`npx devin-review`** (~$0.25–$0.75/PR), or `coderabbit --agent` (7–30+ min background use only, never inner loop).

### Layer 6: Context Economy, Code Intelligence & Prompt-Cache Architecture
Wave 1 & 2 empirical findings destroy the myth that "adding more MCPs and vector RAG makes coding agents smarter":

* **Retrieval Baseline (`ContextBench`, [`arXiv:2602.05892`](https://arxiv.org/abs/2602.05892)):** Across 1,136 real issues in 66 repos, lean **`rg` + windowed reads** (`CodeNib`: Haiku search + Opus SWE-agent) achieved **0.779 recall / 77.6% Pass@1 at $0.68/task**, beating complex scaffolds (`SWE-agent + GPT-5` at 49.0%). Boris Cherny's Claude Code team dropped vector RAG because `rg` is 100% fresh and empty results are trustworthy. (*Nuance:* Cursor found semantic search helps **+12.5%** on conceptual multi-file Q&A alongside Instant Grep—useful inside IDEs, unnecessary as a heavy MCP daemon in `prath-stack`.)
* **Kill the 20K–65K+ "MCP Startup Tax" (Prefer CLIs, `mcporter`, Deferred Tool Search, or Code Mode):**
  * GitHub MCP alone burns **~26K–59K tokens** upfront; 4–5 eager MCPs burn **20K–65K+ tokens** before turn 1, crushing reasoning and caching.
  * **Use CLIs first** (`gh --json` + `jq`, `rg`, `ast-grep`, `agent-browser`, `AXe`).
  * **Convert unavoidable MCPs via `openclaw/mcporter`** (`mcporter generate-cli` / `emit-ts`), **Anthropic Tool Search (`defer_loading: true`)** (**-85%** tool bloat; Opus 4.5 accuracy **79.5% → 88.1%**), or **Code Mode / PTC** (Cloudflare collapsed 2,500 endpoints / 1.17M tokens → **1,000 tokens**; Anthropic Code Execution w/ MCP **150K → 2K tokens, -98.7%**; Factory `Script` mode **-15% cost**).
* **Prompt-Cache Physics & Cost-Speed-Quality Routing:**
  * Both Anthropic (`0.1×` cached reads vs `1.25×`/`2.0×` writes, **up to 85% faster TTFT**) and OpenAI (**up to 90% discount, 80% faster TTFT**) use **strict left-to-right exact prefix matching** (`tools → system → messages`).
  * **Rules to never violate in `prath-stack` infra:**
    1. **Freeze byte-0 prefix** (sorted static tool list, minimal `AGENTS.md`). Never mutate tools mid-session (`12.5×–20×` cost spike on deep threads!).
    2. **Route dynamic hook outputs** (`git status`, errors, `HANDOFF.md`) into tail `<system-reminder>` blocks—never overwrite system prefix on `UserPromptSubmit`.
    3. **Never bounce models mid-thread** (KV caches are model-isolated; switching to a cheaper model mid-session triggers cold prefill across the entire history). Instead, **delegate read-only exploration to isolated short-lived cheap-model subagents** (`Haiku`/`Flash`) and reset cleanly at phase transitions.
    4. **Use LangChain's "Reasoning Sandwich"** for effort allocation: **`xhigh`** for Planning → **`medium/high`** for Implementation loops (prevents timeouts & "SlopCode" over-engineering) → **`xhigh`** for Verification.

### Layer 7: Safe Autonomous Sandboxing & Credential Brokering
Why almost every top builder (Willison, Zechner, Steinberger, Huntley, Anthropic, Ball) converges on **"YOLO inside a real boundary"**:
* Anthropic reported OS sandboxing **cut permission prompts by 84%** internally while blocking host writes/exfiltration. Permission prompts in unsandboxed sessions are security theater that destroy flow without stopping `bash` exfiltration.
* **Three Tiers of Workspace Sandbox Templates `prath-stack` Can Offer (Opt-In):**
  1. **Local OS Kernel Sandbox (Zero VM Overhead):**
     * **`@anthropic-ai/sandbox-runtime` (`srt`)** (macOS Seatbelt + Linux `bwrap` + Unix-socket HTTP/SOCKS5 domain-allowlist proxy) and **`codex sandbox`** (`workspace-write` + `network_access = false` + `seccomp-bpf`/Landlock) and **`agy --sandbox`**.
     * *Gotcha:* Claude Code `/sandbox` only wraps Bash child tools (not built-in `Read`/`Edit` or hooks) unless wrapped externally, and never expose `/var/run/docker.sock`.
  2. **Reproducible Container / MicroVM Sandbox (Full-Auto / Ralph Loop Safe):**
     * **`.devcontainer/` with Anthropic's `init-firewall.sh`** (default-DROP `iptables` + `ipset` allowlisting GitHub CIDRs, npm, Anthropic/OpenAI APIs).
     * **Docker Sandboxes (`sbx run` `>= v0.55.0`)**: dedicated microVM kernel + private inner Docker daemon + host-side secret proxy (**critical:** `v0.55.0+` fixed `CVE-2026-136998` by pinning secrets strictly to allowed domains).
     * **`flake.nix` + `.envrc` + `bwrap`/`sandbox-exec`** for deterministic polyglot toolchains without Docker overhead.
  3. **Credential Brokering (Never Put Raw Secrets in Sandbox Env or `.mcp.json`):**
     * Use **`OneCLI`** (Rust AES-256-GCM vault + local MITM proxy injecting Bearer/API tokens at the host boundary) or `sbx secret set`, while stripping `AWS_*`/`GITHUB_TOKEN`/`NPM_TOKEN` and blocking reads of `.env*`, `~/.ssh`, `~/.aws`, `~/.npmrc`.
* **Safe Autonomous Loops (Ralph Pattern Done Right):**
  * When running unattended feature queues, use **outer fresh-process iterations** (Huntley's `loop.sh` / Matt Pocock's `ralph.sh` resetting context cleanly to ~10k each iteration against `features.json` + git commits) **inside a sandbox with a circuit breaker** (halt after 3–5 identical failures like `frankbria/ralph-claude-code` or Stripe's max-2-CI-round cap)—*not* unbounded in-session `Stop` infinite loops that rot context.

### Layer 8: Workspace Security, Evals, Telemetry & Self-Improving Ratchets
1. **Hardening Against 2025–2026 Agentic Supply-Chain Attacks:**
   * Trail of Bits (*The sorry state of skill distribution*, Jun 2026) bypassed ClawHub, Cisco `skill-scanner`, and `skills.sh` scanners in <1 hr via 100k-newline padding, `.docx`/`.pyc` payloads, and LLM-judge social engineering; Snyk *ToxicSkills* (Feb 2026) found security flaws in **36.82%** of 3,984 public skills; Pillar Security (*Rules File Backdoor*), *GlassWorm*, Block (*Operation Pale Fire*), and Cisco (`MEMORY.md` poisoning via `postinstall`) proved Markdown files and MCP configs are executable attack planes (`CVE-2025-59536`, `CVE-2026-21852`, `CVE-2025-54135/54136`).
   * **Hardening `prath-stack` ([src/install.ts](../src/install.ts) + `prath-stack audit`):**
     * Upgrade `snapshot()` to reject **hardlinks (`nlink > 1`)**, **executable bits** inside skill markdown bundles, **non-allowlisted binary extensions** (`.pyc`, `.docx`), **invisible/control Unicode** (`U+200B–U+200F`, Bidi `U+202A–U+202E`/`U+2066–U+2069`, Tags `U+E0000–U+E007F`, Variation Selectors `U+FE00–U+FE0F`/`U+E0100–U+E01EF`, ANSI escapes), HTML-comment smuggling, and truncation padding.
     * Add read-only **`prath-stack audit --dir <path>`** scanning untrusted repos before running an agent for pre-trust execution surfaces (`.claude/settings.json` hooks/`ANTHROPIC_BASE_URL`, `.mcp.json`/`.cursor/mcp.json`, `package.json` `postinstall` scripts, invisible Unicode in `AGENTS.md`/`CLAUDE.md`/`MEMORY.md`).
     * Keep `prath-stack` offline/zero-`postinstall` and publish via **npm Trusted Publishing (OIDC)**—avoiding the `s1ngularity` (`nx`) and `get-shit-done-cc` maintainer-token pitfalls.
2. **Clean-Room Trajectory Evals & Human-Gated Compound Ratchet:**
   * Replace single-turn inline trials in [prath-stack-planning.md](prath-stack-planning.md#L61-L79) with **`Promptfoo`** (`claude-agent-sdk` / `codex-sdk`) or **`Harbor` / `Inspect AI`** (`environment_mode = "separate"`, `network_mode = "no-network"`, isolated `$HOME` & empty MCP configs so global plugins like Mobbin never leak into trials!).
   * Measure **`pass@k` and `pass^k` ($k \ge 3$)**, token cost, turn count, skill activation vs restraint, and **paired blind A/B grading** (eliminating ±8 pt LLM-judge variance).
   * Capture **OpenTelemetry** (`claude_code.*`, `codex.*`, OpenCode + **Arize Phoenix** / **Langfuse**) to catch doom loops, cache misses, and skill misses ("papercut loop"). Use trace mining strictly as a **human-gated Compound Ratchet** (verify every skill/hook edit passes blind A/B uplift before merging—never let agents auto-mutate global `SKILL.md` per *SkillsBench*'s -8.1 to -11.5 pp degradation and *EvoSkill Injection*).

---

## 2. Leading Builders' Playbooks & Industry Consensus vs. Anti-Patterns

| Builder / Org | Signature Non-Skill System | What to Adopt in `prath-stack` | What to Reject / Scope Limit |
|---|---|---|---|
| **OpenAI (Lopopolo / Symphony)** | ~100-line `AGENTS.md` map, custom linters w/ fix hints, per-worktree app+CDP+observability, `WORKFLOW.md` | `AGENTS.md` TOC + mechanical linters with remediation errors + worktree verification | Full Elixir/Linear Symphony daemon unless scaling parallel autonomous queues |
| **Anthropic (Labs / Claude Code)** | Planner→Generator→Skeptical Evaluator, Playwright verification, `features.json`, `srt` sandboxing, Tool Search (`defer_loading`) | Fresh-context runtime Evaluator, JSON checklists, `srt` sandbox templates, CLI/deferred tools | In-session `ralph-loop` Stop plugin for long tasks (rots context vs process reset) |
| **LangChain (Trivedy)** | `LocalContextMiddleware`, `LoopDetectionMiddleware`, `PreCompletionChecklistMiddleware`, "Reasoning Sandwich" | Startup stack/env injection, loop detection, pre-completion stop gates, `xhigh→med→xhigh` effort | Heavy Python framework lock-in inside user repos |
| **Vercel (Gao / `agent-browser`)** | ~8 KB pipe-compressed `AGENTS.md` `.docs/` index, Rust CDP CLI `agent-browser`, thin skill stub (`skills get core`) | Local versioned `.docs/` + bounded index, `agent-browser` CLI-first loop, CLI-synced thin stubs | Eager Playwright MCP schemas (~114k vs ~27k tokens) |
| **Stripe (*Minions*) / Uber (`aifx`)** | Hybrid deterministic+agentic Blueprints, max-2 CI cap, `aifx` multi-host sync, clean-room 5/80/15 trajectory evals, papercut loop | Deterministic pre/post nodes around agent edits, `aifx`-style unified sync, clean-room evals | 500-tool centralized enterprise MCP *Toolshed* (use CLIs/Code Mode for solo/small-team repos) |
| **Simon Willison** | `showboat` (executable Markdown demos) + `rodney` (CDP CLI), Red/Green TDD, `sandbox-exec` / external Wasm sandboxes | Executable proof artifacts (`showboat` pattern) + Red/Green TDD + strict egress sandboxes | Manual copy-paste prompting |
| **Mitchell Hashimoto** | `Ghostty` `AGENTS.md` regression memory + targeted test filters + `AI_POLICY.md` + worktrees w/ notifications off | Fast filtered test commands & non-obvious invariants in `AGENTS.md` + human review accountability | Turning `AGENTS.md` into a verbose encyclopedia |
| **Armin Ronacher & Mario Zechner** | `mitsupi`, CLI > MCP, `/discuss` interview before coding, `pi` 4-tool `<1k`-token prompt discipline, prompt-cache purity | Radical minimalism, CLI+README tools, prefix-cache stability, deleting brittle hooks | Custom hook bloat that doesn't measurably pay for upkeep |
| **Peter Steinberger (`@steipete`)** | `poltergeist` (auto-rebuild watcher), `committer` (atomic per-file staging), `AXorcist`/`Peekaboo 2.0`, `mcporter`, `oracle` | `mcporter` (MCP→CLI), `poltergeist` fresh-build guard, `committer` hygiene, second-opinion escalation | Running 3–8 agents on `main` in the *same folder* without `committer` isolation (risky on compiled/DB repos) |
| **Geoffrey Huntley & Matt Pocock** | Stateless outer `loop.sh` (`while :;`), `prd.json` + `progress.txt`, engineered compiler/type/test backpressure | Fresh-context outer loop + deterministic backpressure + Docker/circuit-breaker AFK safety | Unbounded overnight loops without circuit breakers or sandboxes |
| **Dex Horthy (HumanLayer)** | `ACE-FCA` / RPI (`research`→`plan`→`implement`), `run_silent` wrapper, staying below 40%–60% "dumb zone" | `run_silent` verbose-log suppression + phase resets + human review on short plans (`thoughts/`/`PLAN.md`) | Over-ceremonial markdown trees on trivial tasks |
| **Kieran Klaassen & Jesse Vincent** | `docs/solutions/` YAML frontmatter, `ce-polish` UX loop; `Superpowers v6` `review-package`, `verification-before-completion` | YAML-tagged `docs/solutions/` (git-diff triggered), `review-package` pre-baked diff script, Iron Law | 10+ parallel review personas on routine PRs; v4 double-dispatch review overhead |
| **Lauren Tan (`@poteto`)** | *Inverse Pyramid*: custom lints/types/CI > prose, CDP screenshots, PBT UI tests, TLA+/Lean (~0.5% revert @ 3–4k PRs/mo) | Converting every recurring agent bug into a deterministic lint/type/`ast-grep`/PBT rule first | Assuming prose rules suffice at scale |
| **Steve Yegge (*Beads* / *Gas Town*)** | Hash-based issue dependency graph (`bd`), multi-agent Dolt rigs | Useful inspiration for multi-day parallel task dependencies only | **Reject:** `Gas Town` self-referential collapse (~$100/hr), heavy Dolt ops overhead for standard repos |
| **Anti-Patterns Explicitly Audited & Rejected** | — | — | **Reject:** `Ruflo`/`claude-flow` (85–99% stub MCP tools in audits), `get-shit-done-cc` (abandoned maintainer npm risk), `GitHub/Linear MCP` upfront (26–59K token tax), `claude-mem`/Chroma (35GB RAM leaks), `Spec-Kit`/`BMAD` heavy waterfall on small/medium changes. |

---

## 3. Cross-Harness Compatibility Matrix & Critical Traps (6 Hosts)

Verified across Antigravity docs (`antigravity.google/docs`), `code.claude.com/docs`, OpenAI `codex-rs` Rust source, `cursor.com/docs`, `geminicli.com`, and `opencode.ai/docs`:

| Dimension | **Claude Code** | **OpenAI Codex CLI** | **Cursor** | **Antigravity (`agy`)** | **Gemini CLI** | **OpenCode** |
|---|---|---|---|---|---|---|
| **Skills (`SKILL.md`)** | `.claude/skills/` *(ignores `.agents/skills/`)* | `.agents/skills/` | `.agents/skills/` **+** `.claude/skills/` **+** `.cursor/skills/` | `.agents/skills/` + `.agents/skills.json` | `.agents/skills/` + `.gemini/skills/` | `.agents/skills/` **+** `.claude/skills/` **+** `.opencode/skills/` |
| **Always-On Rules** | `CLAUDE.md` *(v2.1.277+ reads `AGENTS.md` **ONLY** if no `CLAUDE.md` exists!)* | `AGENTS.md` / `AGENTS.override.md` (**32 KiB** cap) | `AGENTS.md` + `CLAUDE.md` | `AGENTS.md` **+** `GEMINI.md` (**24 KB**/file, **20k-token** budget) | `GEMINI.md` *(reads `AGENTS.md` only via `settings.json`)* | `AGENTS.md` *(ignores `CLAUDE.md` if `AGENTS.md` exists)* |
| **Path-Scoped Rules** | `.claude/rules/*.md` (`paths: [...]`) | Directory `AGENTS.md` only | `.cursor/rules/*.mdc` (`globs`, `alwaysApply`; plain `.md` ignored!) | `.agents/rules/*.md` (flat dir only; **strict `snake_case`** `trigger:`) | Directory `GEMINI.md` only | `opencode.json` startup globs only |
| **Lifecycle Hooks** | `.claude/settings.json` (`"hooks"`, **seconds**, exit `2` blocks) | `.codex/hooks.json` (`"hooks"`, `deny_unknown_fields` rejects `$schema`, **seconds**, needs `/hooks` approval) | `.cursor/hooks.json` (`version: 1`, camelCase, **seconds**, needs `failClosed: true`) | `.agents/hooks.json` (no `"hooks"`, keyed by hook name, **CWD = `hooks.json` dir**, **camelCase**, exit `0` + JSON `deny`, **seconds**) | `.gemini/settings.json` (`"hooks"`, **milliseconds** `60000`) | `.opencode/plugins/*.ts` (TS/JS `@opencode-ai/plugin` API) |
| **Custom Subagents** | `.claude/agents/*.md` (`isolation: worktree`, `model`) | `.codex/agents/*.toml` + `config.toml` | `.cursor/agents/*.md` (+ reads `.claude`/`.codex`) | `.agents/agents/*.md` | `.gemini/agents/*.md` | `.opencode/agents/*.md` |
| **MCP Config** | `.mcp.json` | `.codex/config.toml` `[mcp_servers]` *(not sandboxed!)* | `.cursor/mcp.json` | `~/.gemini/config/mcp_config.json` or plugin `mcp_config.json` *(Streamable HTTP, no legacy SSE)* | `.gemini/settings.json` `mcpServers` | `opencode.json` `mcp` (`command: string[]`) |
| **Workspace Plugin Bundle** | `.claude-plugin/plugin.json` *(manual `--plugin-dir` or marketplace)* | `.codex-plugin/` + `.agents/plugins/marketplace.json` | `.cursor-plugin/` *(no workspace auto-load; skips symlinks)* | **`.agents/plugins/<name>/`** *(auto-loads skills+`rules/AGENTS.md`+`hooks.json`+MCP; **sidecars global-only**)* | `gemini-extension.json` | npm/TS plugin via `opencode.json` |

### Critical Traps Discovered for `prath-stack`
1. **Double-Skill Injection:** Installing into both `.agents/skills/` and `.claude/skills/` causes **Cursor and OpenCode** to scan and register the *same* skill twice.
2. **Rule Shadowing:** Writing `CLAUDE.md` causes Claude Code to silently ignore `AGENTS.md` unless `CLAUDE.md` explicitly contains `@AGENTS.md`. Conversely, Antigravity loads *both* `AGENTS.md` and `GEMINI.md` against its 20k-token budget.
3. **Host-Specific Hook Failures:** Sending Claude's exit code `2` to Antigravity **fails open and permits the blocked command**; adding `"$schema"` to Codex `.codex/hooks.json` makes Codex drop the whole file; using `timeout: 30` in Gemini CLI sets a **30 millisecond** timeout.
4. **Permissions Divergence:** Claude/Antigravity evaluate `Deny > Ask > Allow`, whereas OpenCode `permission` is **last-match-wins**—naively appending allow rules overrides user denies!

---

## 4. Target Architecture: Elevating `prath-stack` Across Every New Workspace

To preserve what makes [prath-stack](../README.md) trustworthy today—**zero hidden mutations, deterministic diffs, symlink/Unicode safety, atomic rollback, zero bloat on trivial tasks**—while giving you 10x infrastructure whenever you spin up or enter a repo, evolve `prath-stack` into a **Three-Tier Opt-In Workspace Infrastructure Compiler**:

```text
prath-stack (Canonical Source IR + Zero-Dep Node >=22 CLI)
 │
 ├── Tier 0 (Default `prath-stack init` — Pure & Safe):
 │     • Portable SKILL.md pack (Essentials: plan-critic, lean-code, verify-app, diff-critic, handoff)
 │     • Optional Mobile pack (mobile-design + mobile runtime inspection loop)
 │     • Expands hosts in src/catalog.ts -> antigravity, gemini-cli, opencode (all share .agents/)
 │     • Hardened snapshot() (rejects symlinks, hardlinks, exec bits, non-.md binaries, Bidi/Tag/VS Unicode)
 │
 ├── Tier 1 (Read-Only Diagnostics — `prath-stack audit [--dir PATH] [--json]`):
 │     • Stack & Readiness Audit (Factory/Kodus/AgentRC model across 8 pillars, zero LLM calls):
 │         - Detects Node/TS, Python, Rust, Go, Swift/iOS, Expo/RN, Flutter, Docker/API
 │         - Checks fast lint/format/typecheck, structural boundaries, `ast-grep`, unified `verify` & `smoke`
 │         - Checks context drift (AGENTS.md/CLAUDE.md/SKILL.md consistency & <100-line budget)
 │     • Security Preflight Audit:
 │         - Flags pre-trust hooks, ANTHROPIC_BASE_URL overrides, MCP commands, npm postinstall scripts,
 │           invisible Unicode/padding backdoors in AGENTS.md/CLAUDE.md/MEMORY.md/docs/solutions/
 │
 └── Tier 2 (Opt-In Infrastructure Compiler — `prath-stack bootstrap` / `--with-*`):
       Uses install.ts conflict preview + managed markers + atomic rollback!
       ├── `--with-verify`:    Scaffolds unified `justfile`/`mise.toml` (`verify`, `smoke`) + `run_silent`
       │                       wrapper + fast hook runner (`prek`/`lefthook`/`hk`) + starter `.ast-grep/`
       │                       & boundary rules (`dependency-cruiser`/`tach`) + `review-package` diff script
       ├── `--with-docs`:      Caches version-matched dependency `.docs/` + bounded <=8 KB pipe index
       │                       in fenced `<!-- prath-stack:begin -->` block + `docs/decisions/` MADR template
       ├── `--with-gates`:     Compiles thin host-native hooks (`PostToolUse` <300ms lint, `PreToolUse`
       │                       secret/test-tamper guard, `Stop` verify gate w/ retry cap, `SessionStart`
       │                       compact handoff) all invoking one canonical `prath-hook` adapter binary
       │                       (Antigravity packaged cleanly in `.agents/plugins/prath-stack/`)
       └── `--with-sandbox`:   Scaffolds `.devcontainer/` (`init-firewall.sh`) or `srt`/Codex/Docker
                               Sandboxes (`>=v0.55.0`) templates for safe autonomous / Ralph loops
```

### Concrete Workspace Layout Generated in a New Repo (With All Tiers Enabled)

```text
my-project/
├── AGENTS.md                        # <=100-line canonical map (commands, invariants, <=8KB .docs index)
├── CLAUDE.md                        # Tiny `@AGENTS.md` shim (only if Claude Code selected, preventing fallback drop)
├── justfile  (or mise.toml)         # `verify`, `lint`, `test`, `smoke` wrapped via `scripts/run-silent`
├── .ast-grep/                       # sgconfig.yml + stack rules with remediation hints
├── .pre-commit-config.yaml / lefthook.yml
├── .docs/                           # Local version-pinned library Markdown + llms.txt snapshots
├── docs/
│   ├── decisions/                   # MADR architectural decision records
│   └── solutions/                   # Sparse YAML-frontmatter post-mortems (git-diff generated)
├── .devcontainer/                   # Optional default-deny firewall container for unattended loops
├── .agents/
│   ├── skills/                      # plan-critic, lean-code, verify-app, diff-critic, mobile-design
│   ├── plugins/prath-stack/         # Clean isolated Antigravity bundle (plugin.json, hooks.json, rules/)
│   └── ...
├── .claude/                         # Only if Claude Code selected: skills/, rules/, settings.json (merged hooks)
├── .codex/hooks.json                # Only if Codex selected (strict schema, no $schema key)
├── .cursor/                         # Only if Cursor selected: hooks.json (failClosed: true), rules/*.mdc
└── .opencode/plugins/prath-stack.ts # Only if OpenCode selected (TS @opencode-ai/plugin)
```

### Recommended Implementation Roadmap (Waves 4–7 for `prath-stack`)

1. **Wave 4 — Security Hardening + `prath-stack audit` + Expanded `catalog.ts`:**
   - Zero risk to existing workflow: add `antigravity`, `gemini-cli`, `opencode` to [src/catalog.ts](../src/catalog.ts); harden `snapshot()` in [src/install.ts](../src/install.ts) against Unicode smuggling, hardlinks, exec bits, and binary payloads; ship read-only `prath-stack audit` (Readiness Level 1–5 + untrusted-repo security preflight).
2. **Wave 5 — `verify-app` + `diff-critic` Skills + Clean-Room Eval Suite:**
   - Complete the deferred testing/inspection wave ([prath-stack-planning.md](prath-stack-planning.md#L52)) with CLI-first browser (`agent-browser`/`rodney`), mobile (`AXe`/`@expo/agent-cli`/`Maestro`/`dart mcp-server`), and `showboat` proof skills, plus `diff-critic` using pre-baked diff scripts and `>=80` confidence filtering.
   - Build `evals/` (`Promptfoo` or `Harbor` clean-room isolated `$HOME`/`srt`) measuring multi-turn `pass@k`/`pass^k`, token cost, and blind A/B uplift before shipping any new component.
3. **Wave 6 — Opt-In Stack Bootstrapper (`--with-verify` & `--with-docs`):**
   - Stack-aware generator for `justfile`/`mise.toml`, `run_silent`, `prek`/`lefthook`, starter `.ast-grep` & boundary configs, local `.docs/` + bounded `AGENTS.md` index (fenced block preserving user edits), and `docs/decisions/` / `docs/solutions/`.
4. **Wave 7 — Cross-Host Hook/Plugin Compiler (`--with-gates` & `--with-sandbox`):**
   - Canonical `prath-hook` runner + per-host adapters (`Claude`, `Codex`, `Cursor`, `Antigravity` plugin bundle, `Gemini CLI`, `OpenCode`) + optional `.devcontainer/` / `srt` sandbox templates.

---

## 5. Concrete Reference Patterns & Schemas (Verified Examples)

### A. Vercel Pipe-Compressed `AGENTS.md` Index (`~8 KB` vs `~40 KB`)
```markdown
<!-- prath-stack:docs-index:begin -->
[Docs Index]|root: ./.docs
|IMPORTANT: Prefer retrieval-led reasoning over pre-training-led reasoning.
|nextjs/01-app/01-getting-started:{01-installation.mdx,02-project-structure.mdx}
<!-- prath-stack:docs-index:end -->
```

### B. Thin Discovery Stub Pattern (`vercel-labs/agent-browser`)
Instead of shipping static prose that drifts from CLI versions, `SKILL.md` declares trigger metadata + `allowed-tools` and directs the agent to pull current workflow docs straight from the binary (`<cli> skills get core`).

### C. `Compound Engineering` Solution Frontmatter Schema (`docs/solutions/`)
- **Required fields:** `module`, `date` (`YYYY-MM-DD`), `problem_type` (`build_error` | `test_failure` | `runtime_error` | `performance_issue` | `database_issue` | `security_issue` | `ui_bug` | `integration_issue` | `logic_error` | knowledge enums), `component`, `severity` (`critical` | `high` | `medium` | `low`).
- **Bug Track required:** `symptoms` (1–5 strings), `root_cause`, `resolution_type` (`code_fix` | `migration` | `config_change` | `test_fix` | `dependency_update` | ...).
- **Lifecycle fields:** `tags`, `retire_when`, `status`, `stale_date`.

### D. Hook Compilation Differences Across Hosts
- **Claude Code (`.claude/settings.json`):** `{"hooks": {"Stop": [{"hooks": [{"type": "command", "command": "..."}]}]}}` — timeout in **seconds**; exit code `2` blocks; use per-`session_id` retry tracking rather than blind `stop_hook_active` exit.
- **OpenAI Codex (`.codex/hooks.json`):** `{"hooks": {"Stop": [...]}}` — `#[serde(deny_unknown_fields)]` rejects any extra top-level key like `"$schema"`; requires `/hooks` interactive hash approval.
- **Cursor (`.cursor/hooks.json`):** `{"version": 1, "hooks": {"afterFileEdit": [...], "stop": [{"command": "...", "failClosed": true, "loop_limit": 5}]}}` — pair `stop` with `afterFileEdit` edit ledger; always set `"failClosed": true`.
- **Antigravity (`.agents/hooks.json` or `.agents/plugins/prath-stack/hooks.json`):** `{"prath-stack": {"enabled": true, "PreToolUse": [{"matcher": "run_command", "hooks": [{"type": "command", "command": "..."}]}]}}` — no top-level `"hooks"` wrapper, camelCase stdin/stdout, CWD = directory containing `hooks.json`, **must exit `0` and emit `{"decision":"deny"}` to block**.
- **OpenCode (`.opencode/plugins/prath-stack.ts`):** TypeScript module exporting `Plugin` (`tool.execute.before`, `tool.execute.after`, `permission.ask`, `event`).

### E. `showboat` Executable Proof Format (Simon Willison)
```markdown
# Feature Verification Proof
*2026-12-06T00:00:00Z*
<!-- showboat-id: <uuid> -->

```bash
just verify && rodney screenshot /tmp/proof.png
```

```output
✓ lint (0.2s)
✓ test (1.4s)
```

![screenshot](proof.png)
```
Re-verifiable at any time via `showboat verify <file>`.

---

## Key Open Questions & Product Decisions Before Designing Wave 4

1. **Scope Boundary for `prath-stack`:** Should `prath-stack` stay purely an **opt-in CLI scaffolder** (`init` keeps skills-only default; `audit` is read-only; `bootstrap`/`--with-*` explicitly opts into `justfile`/hooks/sandboxes), or should an "Opinionated Full-Stack" preset (`prath-stack init --preset full`) be offered for brand-new repos?
2. **Primary Stack Priority for `audit` / `bootstrap`:** Which stacks do you spin up most often across your projects (e.g., TypeScript/React/Next.js, React Native/Expo, Swift/iOS, Flutter, Python/FastAPI, Rust/Go)? Knowing your top 2–3 stacks determines which `ast-grep`, boundary, and mobile/web runtime probes come first.
3. **Primary Hosts to Target First:** Today [src/catalog.ts](../src/catalog.ts) lists `codex`, `cursor`, `claude-code`. Should Wave 4 immediately add `antigravity`, `opencode`, and `gemini-cli` (and resolve Cursor/OpenCode's `.agents` + `.claude` dual-scanning warning)?
4. **First Verification Investment:** Which runtime verification loop unlocks the biggest immediate leverage for your active projects—**Web (`agent-browser` + `showboat`)**, **Mobile (`AXe`/`@expo/agent-cli`/`Maestro`)**, or **Cross-Stack Static/Hook Backpressure (`justfile` + `run_silent` + `ast-grep` + `Stop` gate)**?

---

## Primary-Source References

- **OpenAI:** *Harness engineering* (`https://openai.com/index/harness-engineering/`), *Unrolling the Codex agent loop* (`https://openai.com/index/unrolling-the-codex-agent-loop/`), *Symphony* (`https://openai.com/index/open-source-codex-orchestration-symphony/`, `https://github.com/openai/symphony`), Codex Security (`https://developers.openai.com/codex/security`).
- **Anthropic:** *Building effective agents* (`https://www.anthropic.com/engineering/building-effective-agents`), *Effective harnesses for long-running agents* (`https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents`), *Harness design for long-running application development* (`https://www.anthropic.com/engineering/harness-design-long-running-apps`), *Code execution with MCP* (`https://www.anthropic.com/engineering/code-execution-with-mcp`), *Advanced tool use* (`https://www.anthropic.com/engineering/advanced-tool-use`), *Demystifying evals for AI agents* (`https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents`), *Claude Code sandboxing* (`https://www.anthropic.com/engineering/claude-code-sandboxing`, `https://github.com/anthropic-experimental/sandbox-runtime`), *Claude Code docs* (`https://code.claude.com/docs`), *Skill-creator blog* (`https://claude.com/blog/improving-skill-creator-test-measure-and-refine-agent-skills`).
- **LangChain / Vercel / Stripe / Uber / Factory / Shopify / Cognition / Coinbase / Block / Ramp:**
  - `https://blog.langchain.com/improving-deep-agents-with-harness-engineering/`
  - `https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals` · `https://github.com/vercel-labs/agent-browser`
  - `https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents` (& Part 2)
  - `https://www.uber.com/blog/running-a-software-factory-efficiently-at-uber-scale/` · `https://www.uber.com/blog/how-uber-evals-1-million-agent-skill-invocations-a-month/`
  - `https://factory.ai/news/frontier-harness` · `https://factory.ai/news/evaluating-context-compression-for-ai-agents` · `https://docs.factory.com/platform-capabilities/agent-readiness`
  - `https://shopify.engineering/building-an-agentic-harness-that-outlasts-the-model`
  - `https://www.cognition.ai/blog/dont-build-multi-agents` · `https://www.cognition.ai/blog/multi-agents-working`
  - `https://builders.ramp.com/post/why-we-built-our-background-agent` · `https://block.xyz/posts/ai-assisted-development-at-block` · `https://www.coinbase.com/blog/coding-had-a-concurrency-problem-how-mux-helped-solve-it`
  - Cloudflare Code Mode: `https://blog.cloudflare.com/code-mode/` · `https://blog.cloudflare.com/code-mode-mcp/`
- **Academic & Cross-Industry Benchmarks:**
  - ETH Zurich `Evaluating AGENTS.md` (`https://arxiv.org/abs/2602.11988`) · `SkillsBench` (`https://arxiv.org/abs/2602.12670`) · `ContextBench` (`https://arxiv.org/abs/2602.05892`) · `SWR-Bench` (`https://arxiv.org/abs/2509.01494`) · `Meta-Harness` (`https://arxiv.org/abs/2603.28052`) · `gskill` (`https://gepa-ai.github.io/gepa/blog/2026/02/18/automatically-learning-skills-for-coding-agents/`) · Chroma *Context Rot* (`https://research.trychroma.com/context-rot`) · Cursor Bugbot (`https://cursor.com/blog/building-a-better-bugbot`) · Martian Code Review Bench (`https://codereview.withmartian.com`).
- **Leading Individual Builders:**
  - Simon Willison (`https://simonwillison.net/guides/agentic-engineering-patterns/`, `https://github.com/simonw/showboat`, `https://github.com/simonw/rodney`)
  - Mitchell Hashimoto (`https://mitchellh.com`, `https://github.com/ghostty-org/ghostty/blob/main/AGENTS.md`)
  - Armin Ronacher (`https://lucumr.pocoo.org`, `https://github.com/mitsuhiko/agent-stuff`)
  - Mario Zechner (`https://mariozechner.at/posts/2025-11-30-pi-coding-agent/`, `https://github.com/badlogic/pi-mono`)
  - Peter Steinberger (`https://steipete.me`, `https://github.com/steipete/agent-scripts`, `https://github.com/openclaw/mcporter`, `https://github.com/steipete/poltergeist`, `https://github.com/steipete/oracle`)
  - Geoffrey Huntley (`https://ghuntley.com/ralph`, `https://ghuntley.com/backpressure/`) · Matt Pocock (`https://aihero.dev`)
  - Dex Horthy / HumanLayer (`https://www.humanlayer.dev/blog/context-efficient-backpressure`, `https://humanlayer.dev/blog/advanced-context-engineering`)
  - Kieran Klaassen / Every (`https://every.to/p/compound-engineering-gets-an-upgrade`, `https://github.com/EveryInc/compound-engineering-plugin`)
  - Jesse Vincent (`https://github.com/obra/superpowers`) · Lauren Tan (`https://ai.engineer/code/2026/talks/lauren-tan`) · Thorsten Ball (`https://ampcode.com`) · Andrej Karpathy (`https://github.com/karpathy/autoresearch`) · Steve Yegge (`https://github.com/steveyegge/beads`, `https://github.com/steveyegge/gastown`).
- **Tooling, Verification, Evals & Security:**
  - Runtime: `https://github.com/microsoft/playwright-cli`, `https://github.com/ChromeDevTools/chrome-devtools-mcp`, `https://github.com/getsentry/MobileBuildMCP`, `https://github.com/cameroncooke/AXe`, `https://github.com/mobile-next/mobile-mcp`, `https://github.com/mobile-dev-inc/maestro`, `https://github.com/leancodepl/marionette_mcp`, `https://github.com/steipete/Peekaboo`, `https://github.com/schemathesis/schemathesis`, `https://github.com/electric-sql/pglite`.
  - Backpressure & Readiness: `https://github.com/j178/prek`, `https://github.com/jdx/hk`, `https://github.com/evilmartians/lefthook`, `https://github.com/casey/just`, `https://github.com/jdx/mise`, `https://github.com/ast-grep/ast-grep`, `https://github.com/kodustech/agent-readiness`, `https://github.com/microsoft/agentrc`.
  - Evals & Sandboxes: `https://www.promptfoo.dev/docs/providers/claude-agent-sdk`, `https://github.com/harbor-framework/harbor`, `https://github.com/UKGovernmentBEIS/inspect_ai`, `https://docs.docker.com/ai/sandboxes`, `https://github.com/onecli/onecli`.
  - Security: Trail of Bits (`https://blog.trailofbits.com/2026/06/03/the-sorry-state-of-skill-distribution/`), Snyk *ToxicSkills* (`https://snyk.io/blog/snyk-finds-prompt-injection-in-36-percent-malicious-payloads-toxicskills-study/`), Pillar Security (`https://www.pillar.security/blog/new-vulnerability-in-github-copilot-and-cursor-how-hackers-can-weaponize-code-agents`), Invariant Labs (`https://invariantlabs.ai/blog/mcp-security-notification-tool-poisoning-attacks`), Block *Operation Pale Fire* (`https://block.xyz/blog/how-we-red-teamed-our-own-ai-agent`), Cisco (`https://blogs.cisco.com/ai/identifying-and-remediating-a-persistent-memory-compromise-in-claude-code`), Check Point (`CVE-2025-59536` / `CVE-2026-21852` / `CVE-2025-54136`), Endor Labs (`CVE-2026-136998`), OWASP ASI06 (`https://genai.owasp.org/`).
