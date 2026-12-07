const LESSONS = [
{
 id:"checks", title:"Fast feedback", full:"Give the agent a fast check", tag:"Deterministic backpressure",
 intro:"When a check gives the same result on the same code, the agent can use it as feedback on its edits. Put the project’s useful checks behind a command it can discover and run.",
 example:"You ask the agent to add a mobile skill. Its TypeScript builds, but the published npm package leaves out the skill folder. A test of the installed tarball catches the mistake that a source-only check misses.",
 terms:[["Deterministic check","A test, linter, or compiler that can return a concrete pass or fail for the same inputs."],["Backpressure","A failed check that sends an actionable signal back before the work proceeds."],["Architecture invariant","A rule that must keep holding, such as keeping database imports out of UI code."]],
 details:[
 ["Give checks one entry point","Expose the relevant existing checks through npm scripts, a justfile, or mise tasks. Use a quiet success summary and show a bounded error with where to look and how to fix it. Keep thorough checks in CI if the local loop needs to stay quick."],
 ["Choose stack-native tools","The report lists Oxlint, Biome, knip and dependency-cruiser for TypeScript; uv, Ruff, ty or Pyrefly, tach and import-linter for Python; cargo-nextest and cargo-deny for Rust; golangci-lint and govulncheck for Go; SwiftLint for Swift; and Dart analysis and custom_lint for Flutter. Measure existing latency before replacing a working toolchain."],
 ["Make repeated mistakes testable","An ast-grep rule can catch a code pattern and give a fix hint. Boundary tests catch forbidden imports. A property test explores many inputs, a mutation test checks whether intentionally broken code trips the tests, and a contract test checks agreed API behavior. Stryker, mutmut, cargo-mutants, fast-check, Hypothesis and Schemathesis are examples. Review suspicious changes to assertion logic."],
 ["Where commit hooks fit","prek, hk and Lefthook run checks around Git operations. Start with commands you can trust and run manually. Add an automatic hook if people repeatedly skip a cheap check that matters."]
 ],
 lab:{title:"What does the check tell the agent?", question:"Try the same broken change with different feedback.", options:[
 ["Prompt only",["Edit","Read diff","Done"],2,"No runnable packaging check found.\nClaim: the new skill should install.","The agent can infer that the source looks reasonable. It hasn’t observed a package install."],
 ["Source checks",["Edit","Type check","Done"],2,"✓ TypeScript build\n✓ Source tests\nPackage contents were not inspected.","A green build proves the compiler accepted the code. It cannot see a skill omitted from the published tarball."],
 ["User-facing check",["Edit","Pack","Install","Check"],3,"FAIL  installed CLI → Missing bundled skill\nFix  include the skill directory in the npm tarball.","The failure names the user-visible break and gives the agent somewhere to look. Re-run the same check after the fix."]
 ]},
 quiz:["Which check catches a skill missing from the distributed CLI?",["Compile the TypeScript","Install the packed package and use the skill","Ask for a more thorough summary"],1,"A real install exercises the same package users receive."],
 next:"Expose one command that checks behavior you already care about.",
 sources:[["OpenAI harness engineering","https://openai.com/index/harness-engineering/"],["HumanLayer on backpressure","https://www.humanlayer.dev/blog/context-efficient-backpressure"],["Lauren Tan’s talk","https://ai.engineer/code/2026/talks/lauren-tan"]]
},
{
 id:"runtime", title:"Runtime proof", full:"Watch the app actually work", tag:"Runtime inspection",
 intro:"Runtime means the program is running. Give the agent a way to exercise what users do and keep a small piece of evidence that you can inspect or rerun.",
 example:"The UI shows “Saved,” but reopening the item reveals that the write failed. A strong check goes through the save, closes the app view, and reopens it to inspect the persisted state.",
 terms:[["Accessibility tree","A structured list of controls and labels exposed to accessibility tools. An agent can locate buttons by role and name."],["Smoke test","A short run of a core user flow that quickly exposes a broken build or integration."],["Proof artifact","Evidence such as a replayable command transcript, trace, screenshot, or test result tied to a specific claim."]],
 details:[
 ["Browser tools","agent-browser and Rodney can drive a browser through Chrome DevTools Protocol (CDP). Playwright CLI offers wider engine support and traces. Inspect interactive controls and the console or network first, then use a targeted screenshot for layout, canvas and visual quality. Next DevTools MCP can expose framework runtime errors."],
 ["Native and cross-platform mobile","Use MobileBuildMCP for build and simulator workflows or AXe for accessibility trees and taps with simctl. Peekaboo helps with macOS capture. Android has adb, UIAutomator and logcat. The research lists Expo agent CLI with Maestro for React Native, and Dart MCP with marionette for Flutter. Choose a specific scheme or emulator and seed realistic test data."],
 ["Backend and terminal apps","Use a disposable environment. PGlite can be useful for fast local SQL feedback and Testcontainers for exercising actual service images before merge. Schemathesis exercises API contracts. For a CLI or terminal UI, a pseudo-terminal can press keys and assert visible output with Expect or tmux."],
 ["Gather evidence for the actual build","A watcher such as Poltergeist can rebuild stale artifacts if that is a recurring problem. A Showboat document combines command input, observed output and images, with replay where supported. Assertions about persisted behavior and screenshots about design answer different questions."]
 ],
 lab:{title:"Pick a surface to inspect", question:"The steps and evidence change with the kind of project.",options:[
 ["Web",["Start dev server","Find Save","Reload","Assert"],3,"role=button name=Save\nreload → item still present\nartifact → browser trace + relevant screenshot","Use a structured browser snapshot to navigate and a screenshot where visual judgment matters."],
 ["iOS",["Build","Launch simulator","Tap Save","Reopen"],3,"scheme → app on chosen simulator\nreopen → item still present\nartifact → screenshot + relevant simulator log","Make the destination explicit and verify the build you just made. Hardware-only behavior needs a device check."],
 ["API / Firebase",["Start disposable service","Seed","Request","Assert"],3,"create → 201\nread → expected record\nwrong account → denied","Use a known fixture and assert real reads and permissions. Keep the test environment apart from production."],
 ["CLI",["Pack","Install","Drive terminal","Assert"],3,"keypress → confirm selection\nexit code → 0\nfilesystem → expected files written","A pseudo-terminal tests the same input flow you see in the interactive wizard."]
 ]},
 quiz:["What provides the best proof for “Save persists the item”?",["A screenshot of the success toast","A test that saves and reopens the item","A passing formatter"],1,"The reopened item demonstrates persistence. The toast only demonstrates a UI message."],
 next:"Pick one core flow, invent a safe seed, and give the agent a repeatable way to exercise it.",
 sources:[["agent-browser","https://github.com/vercel-labs/agent-browser"],["Playwright CLI","https://github.com/microsoft/playwright-cli"],["MobileBuildMCP","https://github.com/getsentry/MobileBuildMCP"],["Showboat","https://github.com/simonw/showboat"]]
},
{
 id:"grounding", title:"Grounding & memory", full:"Tell the agent what only this repo knows", tag:"Bounded grounding",
 intro:"Grounding means basing a decision on current project facts. A short workspace map helps the agent find the right files or command without guessing or reading an encyclopedia.",
 example:"One workspace has several apps. “Run tests” could mean the web suite, a simulator build or Firebase Functions. A helpful map explains which command applies and where the expected behavior is documented.",
 terms:[["AGENTS.md","A file many coding hosts load as workspace guidance. Its discovery and precedence rules depend on the host."],["Versioned documentation","Reference material matched to the dependency actually installed."],["ADR","An architecture decision record that preserves a consequential choice, why you made it, and when to reconsider."]],
 details:[
 ["Use a map, then retrieve details","Keep root guidance focused on commands, surprises, specific invariants and pointers. Vercel’s compressed index pointed to local Next.js docs. The ETH Zurich study found generated context often raised cost without a reliable improvement. The two results come from different tasks and context strategies."],
 ["Preserve useful history in Git","Keep durable reasons in docs/decisions and practical, uncommon fixes in docs/solutions. A short solution can record module, symptoms, cause, resolution, severity and when to retire it. Prefer encoding a repeatable failure in a test or lint rule when possible."],
 ["Carry a long task across sessions","Use a short handoff with the objective, current diff, next step and failing check. A features.json file can hold explicit acceptance states. Reconcile any handoff with the actual files and tests before continuing."],
 ["Prevent drift across tools","Keep one canonical map and use a host-aware import when required. A thin discovery stub can point directly to current tool documentation printed by the matching installed binary. Caches and guidance need maintenance."]
 ],
 lab:{title:"Open the right amount of context", question:"The task is to use the new Next.js route API.",options:[
 ["No map",["Request","Guess API","Edit"],1,"Knowledge → model recollection\nDependency → installed version unknown","The model may give a convincing answer for a version that the app does not use."],
 ["Long overview",["Request","Load guide","Search"],1,"Knowledge → full directory dump + generic advice\nRoute API → still hard to locate","Loading available text has a cost. A broad overview helps only when it directs the next useful action."],
 ["Small map + local docs",["Request","Find version","Open doc","Edit"],2,"AGENTS.md → .docs/nextjs routing index\nOpen only the matching route reference.","Keep the locator at startup and the detailed reference one lookup away."]
 ]},
 quiz:["Which fact is worth putting in the repo map?",["A list of every source file","A fast check that must run from the ios directory","A general description of how React works"],1,"A machine-specific command with a non-obvious working directory saves a real mistake."],
 next:"Write down a command or design constraint you’ve had to explain twice, with a link to the source of truth.",
 sources:[["Vercel’s Next.js evaluation","https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals"],["ETH Zurich context-file study","https://arxiv.org/abs/2602.11988"],["Compound Engineering","https://github.com/EveryInc/compound-engineering-plugin"]]
},
{
 id:"hooks", title:"Hooks & guards", full:"Run a check at the right moment", tag:"Lifecycle automation",
 intro:"A hook is a small program the host runs when something happens. It can check an edited file, intercept a proposed command, or request verification before the agent finishes.",
 example:"The agent edits a TypeScript file. The host triggers a quick check for that file. A completion hook can suggest the next useful action if a fast check fails, then stop retrying at a defined limit.",
 terms:[["Lifecycle event","A named moment such as before a tool call, after a file edit, or when a session is compacted."],["Adapter","A small translation between one shared intent and a host’s event names, configuration and response format."],["Fail closed","A guard denies or pauses an action when it can’t establish that it should proceed."]],
 details:[
 ["Start with a narrow hook","Post-edit quick lint, pre-tool policy checks, bounded stop gates and compaction handoffs each address different failures. A timeout, failed guard or repeated stop can interrupt work. Keep the command useful when run manually and test failure cases before trusting automation."],
 ["Cross-host compilation","A plugin IR is a shared internal representation. It can map an event such as “before running a command” to native host files and normalize working directory, stdin payload and return meaning. The report proposes a single Node runner with thin adapters. See the host explorer for concrete differences."],
 ["Trust is part of installation","Some hosts require explicit hook trust and others change defaults in non-interactive sessions. Shell-command pattern checks are only one layer. Use the host’s permissions and an OS sandbox for actual isolation. Avoid treating one snippet of hook JSON as portable."]
 ],
 lab:{title:"Translate one policy across hosts", question:"Illustrative protocol from the report. Check actual versions before installation.",options:[
 ["Claude Code",["Event","Runner","Decision"],2,"PreToolUse → .claude/settings.json\nRunner exit code 2 → block\nTimeout: seconds","The runner needs to produce the signal recognized by this host."],
 ["Antigravity",["Event","Runner","Decision"],2,"PreToolUse → .agents/hooks.json\nRunner exit code 0 + JSON deny → block\nCWD: config directory","The report warns that returning a Claude-style failure code can fail open."],
 ["Gemini CLI",["Event","Runner","Decision"],2,".gemini/settings.json\n30 seconds → timeout: 30000","Copying a value of 30 into a field measured in milliseconds makes the hook expire almost immediately."],
 ["Codex",["Config","Trust","Event","Runner"],1,".codex/hooks.json → hooks wrapper\nStrict schema → no extra schema key\nReview and trust workflow applies","Generating the file is one step. Registration, trust, and execution need a live host check."]
 ]},
 quiz:["A hook specification says timeout is in milliseconds. How do you express 30 seconds?",["30","300","30000"],2,"The same number represents different durations in different host schemas."],
 next:"Add a hook once you know the manual command catches a recurring miss and the host handles failures predictably.",
 sources:[["Claude Code hooks","https://code.claude.com/docs/en/hooks"],["Codex hooks","https://learn.chatgpt.com/docs/hooks"],["Gemini CLI hooks","https://geminicli.com/docs/hooks/"],["OpenCode plugins","https://opencode.ai/docs/plugins/"]]
},
{
 id:"review", title:"Independent review", full:"Get fresh eyes when the change earns it", tag:"Selective verification",
 intro:"A new reviewer can assess a change without sharing the builder’s assumptions. That extra context costs time and tokens. The value depends on the stakes and on what an independent pass can actually observe.",
 example:"For a payment-state migration, give a reviewer the intended behavior, a focused diff and verification output. Ask it to check a retry or resume path that could leave inconsistent state. A formatter can handle style.",
 terms:[["Fresh context","A new agent session with the goal and evidence, free of the builder's accumulated conversation."],["Review package","A prepared diff, changed-path list, acceptance criteria and relevant test output."],["Worktree","A separate checkout of the same Git repository, useful when two changes need independent working directories."]],
 details:[
 ["The report’s proposal and your earlier choice","Previous prath-stack trials found no apparent loss when removing a mandatory plan reviewer. The report proposes fresh QA after substantive implementation. A conservative experiment is one read-only pass for a risky change or when explicitly requested, with existing plan-critic kept lead-only."],
 ["Ground claims in evidence","Review for missed requirements, state and concurrency bugs, regressions and untested paths. Ask reviewers to explain impact and cite evidence. Confirmation of findings matters more than a model’s self-reported confidence score."],
 ["Escalate selectively","Superpowers-style review packages reduce discovery work. Oracle, Devin Review, CodeRabbit, Bugbot and host-native reviewers are escalation options. Worktrunk can help with separate tasks and environments when parallel writing is genuinely useful."]
 ],
 lab:{title:"Choose the appropriate review cost", question:"Change the stakes and see which evidence a second reviewer could add.",options:[
 ["Copy edit",["Edit","Check diff","Done"],1,"Scope → English label only\nEvidence → expected line changed","The lead can verify this with a narrow diff. An extra agent adds mostly latency."],
 ["Offline sync",["Edit","Replay","Review","Decide"],2,"Package → diff + conflict fixture + failing or passing trace\nReviewer → check reload and retries","A fresh reviewer can assess a distinct behavior without repeating the entire build."],
 ["Sensitive migration",["Edit","Run fixtures","Review","Approve"],2,"Package → migration invariants + rollback drill\nReviewer → inspect edge cases\nHuman → decision before rollout","Independent verification and a human decision are reasonable where mistakes are expensive."]
 ]},
 quiz:["What gives a fresh reviewer the most leverage?",["The entire writer transcript without a task","The goal, focused diff and relevant evidence","A fixed instruction to produce five critiques"],1,"Those inputs let the reviewer assess the actual requirement without inheriting the entire editing session."],
 next:"Keep review optional, then test one high-risk case to see if it catches a consequential miss.",
 sources:[["Anthropic’s long-running app harness","https://www.anthropic.com/engineering/harness-design-long-running-apps"],["Superpowers","https://github.com/obra/superpowers"],["SWR-Bench","https://arxiv.org/abs/2509.01494"]]
},
{
 id:"context", title:"Context & tool cost", full:"Spend context on the next decision", tag:"Context economy",
 intro:"Context is everything the model sees on a turn. Big tool menus, irrelevant files and repeated logs take up attention and can raise costs. Start with targeted retrieval and measure your actual traces.",
 example:"The agent needs one symbol and a failing test line. A scoped search and bounded error message can answer the question without loading every file or every available tool schema.",
 terms:[["MCP","Model Context Protocol connects an agent host to tools and resources. Hosts differ in when they expose tool definitions."],["Prompt cache","A provider may reuse work for a repeating prefix of the prompt. Stable tool definitions and instructions can improve reuse."],["Programmatic tool calling","Running a small program to combine multiple tool calls and pass back only the useful result."]],
 details:[
 ["Read less, find more","Start with rg, narrow file reads, and git history. IDE semantic search or a language server can help conceptual navigation when it has evidence of value. A CLI often keeps context manageable and can work across hosts."],
 ["Give connectors a reason to load","Use native tool discovery or deferred tools when available. Code Mode, Factory Script mode, and mcporter are approaches in the report. Compare actual output size, auth and reliability instead of treating CLI or MCP as universally cheaper."],
 ["Keep dynamic state out of a stable prefix","Provider caching behavior varies. Separate dynamic logs and handoffs from stable instructions. Avoid large churn in tool menus. A low-cost separate researcher can make sense for a bounded job, but investigation can also cost more than it saves."],
 ["Spend effort where it changes the outcome","LangChain’s team tried higher effort for planning and verification with lower effort in the middle. This was part of a larger harness experiment. Use traces and per-task quality to see which choices transfer."]
 ],
 lab:{title:"See what the model has to read", question:"The same local error can arrive in different amounts of context.",options:[
 ["Load everything",75,"Tool schemas + all logs + many files","The useful clue is here, amid input the agent has to sift through."],
 ["Filter output",30,"Only failed check output + nearby source","The model sees evidence and location with fewer unrelated lines."],
 ["Retrieve on demand",12,"One error + exact next command","A small starting point leaves room to retrieve more if the next decision needs it."]
 ]},
 quiz:["What should justify adding a broad tool integration?",["It exposes a capability the agent needs and performs well in your traces","It has the most tools","Its schema takes up more context"],0,"Choose the integration for the access and evidence it enables."],
 next:"Inspect a verbose run and remove one avoidable source of noise before adding a new integration.",
 sources:[["ContextBench","https://arxiv.org/abs/2602.05892"],["Anthropic’s advanced tool use","https://www.anthropic.com/engineering/advanced-tool-use"],["Cloudflare Code Mode","https://blog.cloudflare.com/code-mode/"],["Factory’s harness report","https://factory.ai/news/frontier-harness"]]
},
{
 id:"sandbox", title:"Sandboxed work", full:"Give the agent room to work safely", tag:"Sandboxing & credentials",
 intro:"A sandbox is a boundary enforced outside the model. It limits what an agent process can reach, even when the task goes off course. More autonomy calls for a clearer boundary and a budget.",
 example:"An overnight run can use a temporary checkout and seeded data. The same agent should have no reason to see personal files, production credentials or a live database.",
 terms:[["Egress","Outbound network access. An egress policy can limit where a process may send requests."],["Credential broker","An intermediary that adds a permitted credential to an approved request without making the raw secret available to the agent."],["Circuit breaker","A rule that stops an autonomous loop after repeated failures, a time limit or a cost limit."]],
 details:[
 ["Choose isolation for the workload","A host or OS sandbox can restrict local writes and network access during attended edits. Native simulators need host resources. Containers help dependency reproducibility. MicroVM boundaries can suit higher-autonomy jobs with stronger isolation requirements."],
 ["Keep permissions specific","Check actual filesystem mounts, network, host paths and subprocess behavior. Avoid exposing host Docker control or broad credentials. The research compares Codex sandboxing, srt, devcontainers, Docker Sandboxes, Nix and OneCLI. Treat the report’s version and security references as a starting point for checking the current release."],
 ["Make unattended runs finite","The Ralph pattern starts a fresh process per task or iteration and relies on persistent work artifacts plus deterministic checks. Use an isolated branch, explicit acceptance criteria and a stop rule. Review resulting changes before publication or deployment."]
 ],
 lab:{title:"Decide what the process can reach",question:"Compare representative boundaries. This is a diagram, not an installer.",options:[
 ["Attended local",["Repo","Local test","Approval"],1,"Allow → workspace files and local test\nGate → actions needing additional access","Good for ordinary edits with a human in the loop. Use the host’s permission model."],
 ["Disposable environment",["Checkout","Seed data","Run","Destroy"],2,"Allow → sandbox data and approved services\nKeep outside → personal credentials and production","Good for repeating a flow in an environment that can be safely reset."],
 ["Unattended run",["Isolate","Run","Check","Stop"],3,"Bound → time, spend, retries and permissions\nExport → proposed change + evidence","The work can proceed inside the agreed boundary. A budget and circuit breaker make the exit predictable."]
 ]},
 quiz:["What lets you safely rerun a test that modifies records?",["Use production credentials and observe closely","Use disposable seed data in an isolated environment","Copy all personal secrets into the test environment"],1,"An isolated fixture gives you useful behavior without touching production state."],
 next:"Keep attended work in the normal host sandbox. Use stronger isolation when you introduce unattended runs.",
 sources:[["Codex security","https://developers.openai.com/codex/security"],["Claude Code sandboxing","https://www.anthropic.com/engineering/claude-code-sandboxing"],["Docker Sandboxes","https://docs.docker.com/ai/sandboxes"],["Ralph","https://ghuntley.com/ralph"]]
},
{
 id:"evals", title:"Audits & evals", full:"Measure whether the stack helps", tag:"Security, evaluations & telemetry",
 intro:"An audit inspects a workspace before running anything. An eval runs agreed tasks and scores the outcomes. Together they help you improve the stack with evidence and spot risks before install.",
 example:"Compare four clean runs of the same task with and without a new verification command. Score behavior with the same acceptance check, and record cost and human rework separately.",
 terms:[["Clean-room run","A fresh, controlled workspace with known inputs and a recorded tool and plugin setup."],["pass@k and pass^k","Of k attempts, pass@k asks whether at least one succeeds. Pass^k asks whether all succeed. They answer different questions."],["Telemetry","Signals such as token use, elapsed time, tool errors and retries collected from a run."],["Supply-chain risk","Untrusted instructions, dependencies or configuration can change what executes when you install or open a project."]],
 details:[
 ["Readiness and security inventory","A proposed audit could identify roots, toolchains and checks, then surface trust-sensitive scripts, hooks, MCP configs, provider overrides and unusual text or file types. Treat signals as evidence to review. An audit is not a proof of safety."],
 ["Harden copied material","The report proposes checking symlinks, hardlinks, unexpected executables and binary assets, invisible controls and oversized or obscured content. Design an allowlist around intended files, with explicit handling of legitimate Unicode or tool assets. Keep publishing permissions narrow."],
 ["Benchmark one change at a time","Freeze repo version, model, task, tool access and acceptance criteria. Use clean fixtures, repeat runs, and blind diff or design review where possible. Record time, cost, first-pass correctness, unintended changes and interventions. Promptfoo, Harbor and Inspect AI can help once enough tasks make an eval runner worthwhile."],
 ["Tune from observed failures","OpenTelemetry with Phoenix or Langfuse can help diagnose tool retries and cost. Save useful evidence and protect private logs. When a failure recurs, try a specific fix and retest before making it a default."]
 ],
 lab:{title:"Reliability lab",question:"Select an outcome to toggle whether each illustrative run passed."},
 quiz:["What does pass^3 ask about three attempts?",["Did any attempt pass?","Did all three pass?","Did the third attempt pass?"],1,"All-three success is a stricter reliability question than at-least-one success."],
 next:"Choose a few real tasks and check which proposed addition reduces rework on your own projects.",
 sources:[["Uber’s eval process","https://www.uber.com/blog/how-uber-evals-1-million-agent-skill-invocations-a-month/"],["Anthropic on agent evals","https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"],["SkillsBench","https://arxiv.org/abs/2602.12670"],["Trail of Bits on skill distribution","https://blog.trailofbits.com/2026/06/03/the-sorry-state-of-skill-distribution/"]]
}];

const HOSTS = [
 ["Claude Code",".claude/skills/","CLAUDE.md; AGENTS.md fallback depends on version and files"," .claude/rules/*.md",".claude/settings.json","Seconds; exit 2 can block",".claude/agents/*.md",".mcp.json",".claude-plugin/plugin.json; explicit loading","An existing CLAUDE.md can shadow AGENTS.md. Use an explicit import when required."],
 ["Codex CLI",".agents/skills/","AGENTS.md and AGENTS.override.md","Scoped directory AGENTS.md",".codex/hooks.json","Seconds; review and trust the hook",".codex/agents/*.toml",".codex/config.toml",".codex-plugin/ and marketplace","The hooks parser can reject an unknown top-level schema key. Verify the exact host version and trust state."],
 ["Cursor",".agents/skills/, .cursor/skills/, .claude/skills/","AGENTS.md and CLAUDE.md"," .cursor/rules/*.mdc",".cursor/hooks.json","Seconds; failClosed behavior matters",".cursor/agents/*.md",".cursor/mcp.json",".cursor-plugin/; report warns about workspace auto-loading","More than one directory may advertise the same skill. The research table describes Cursor as recorded in the report. Verify the specific agent surface before adding adapters."],
 ["Antigravity",".agents/skills/","AGENTS.md and GEMINI.md"," .agents/rules/*.md",".agents/hooks.json","Seconds; JSON deny with exit 0 in report",".agents/agents/*.md","Antigravity MCP config or plugin config",".agents/plugins/<name>/","The config directory can become the hook’s working directory. Test the actual denial signal before relying on a guard."],
 ["Gemini CLI",".agents/skills/, .gemini/skills/","GEMINI.md; AGENTS.md through configuration","Scoped directory GEMINI.md",".gemini/settings.json","Milliseconds",".gemini/agents/*.md",".gemini/settings.json","gemini-extension.json","A timeout of 30 is 30 milliseconds in the report’s schema."],
 ["OpenCode",".agents/skills/, .claude/skills/, .opencode/skills/","AGENTS.md; fallback depends on existing files","opencode.json startup globs",".opencode/plugins/*.ts","JS/TS event API",".opencode/agents/*.md","opencode.json","JS/TS file or npm package","Permission order can be last-match-wins. Appending a broad allow can undo a user's existing deny."]
];

const STUDIES = [
 ["Vercel", "Next.js API documentation", [["Baseline",53],["On-demand skill",53],["Forced skill",79],["Local index",100]], "Evaluated Next.js 16 tasks. An always-visible index pointed to version-matched docs. This shows what worked for this framework, not a universal benefit for longer instruction files.", "https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals"],
 ["LangChain", "Terminal-Bench 2.0", [["Starting harness",52.8],["Revised harness",66.5]], "Same model, multiple changes to context, loop detection and verification. The reported 13.7-point lift does not isolate a single change.", "https://blog.langchain.com/improving-deep-agents-with-harness-engineering/"],
 ["SkillsBench", "Curated skill benchmark", [["Baseline",33.9],["Curated skills",50.5]], "A curated sample showed a large improvement. The report also notes worse results for agent-generated skills in tested settings. This is evidence for curation, not for installing a long list of skills.", "https://arxiv.org/abs/2602.12670"],
 ["Anthropic", "Long-running app builds", null, "The report describes a solo run at about $9 and 20 minutes with broken core functionality, and much heavier planner/builder/evaluator runs reported at $124–$200 and roughly four to six hours. Scope and setup varied. Use this as a pattern for difficult app builds, not an ROI estimate.", "https://www.anthropic.com/engineering/harness-design-long-running-apps"],
 ["ETH Zurich", "AGENTS.md experiments", null, "The research describes no reliable general gain from auto-generated repo context and costs over 20% higher in studied settings. Human-written notes were more favorable in some settings. Prioritize short facts and commands the model cannot readily infer.", "https://arxiv.org/abs/2602.11988"],
 ["OpenAI", "Harness engineering case study", null, "A team described a short repo map, checks with remediation hints, and app and observability tooling per worktree. A production case study illustrates operating practices and does not isolate their effect.", "https://openai.com/index/harness-engineering/"],
 ["Factory", "Tool and cache costs", null, "The vendor study reports improved terminal benchmark scores and lower costs on selected comparisons by batching tool calls and reusing cache prefixes. Its findings depend on model, task and harness.", "https://factory.ai/news/frontier-harness"],
 ["Uber", "Trajectory evals", null, "Uber reports that removing its warehouse skill made studied sessions 31% longer with 13% more tool calls and six times the tool errors. Its process joins clean-room task reruns with feedback from friction in real sessions.", "https://www.uber.com/blog/how-uber-evals-1-million-agent-skill-invocations-a-month/"]
];

const BUILDERS = [
 ["OpenAI · Ryan Lopopolo", "Both docs and checks", "Use a short repo map and failure messages with fixes. Add a runnable app per worktree when parallel work requires it. Symphony is aimed at sustained queues.", "https://openai.com/index/harness-engineering/"],
 ["Anthropic Labs", "Builder and evaluator", "Give a difficult implementation an evaluator with a fresh session and a runnable app. Use file-backed handoffs on multi-session jobs. Budget the extra pass.", "https://www.anthropic.com/engineering/harness-design-long-running-apps"],
 ["LangChain · Trivedy", "Harness feedback", "Inject local facts, detect loops, and check completion. Test one change at a time before adding a middleware framework.", "https://blog.langchain.com/improving-deep-agents-with-harness-engineering/"],
 ["Vercel", "Local references", "Point to matching docs and use browser tools that can return a compact view. Thin stubs can follow the installed CLI’s documentation.", "https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals"],
 ["Stripe and Uber", "Measured workflows", "Run deterministic checks around model work, cap retries, and compare complete trajectories. Borrow bounded workflows ahead of a company-scale tool catalog.", "https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents"],
 ["Simon Willison", "Executable proof", "Use Rodney to exercise the app and Showboat to record commands, results and images. A real artifact can answer a question that a narrative summary cannot.", "https://github.com/simonw/showboat"],
 ["Mitchell Hashimoto", "Small repo notes", "Capture recurring mistakes, exact filtered tests and non-obvious invariants. Keep humans accountable for review.", "https://github.com/ghostty-org/ghostty/blob/main/AGENTS.md"],
 ["Armin Ronacher and Mario Zechner", "Small tool surfaces", "Favor narrow CLI access, discussion for ambiguous tasks, scoped reads and stable context. Add hooks only when the failure they address is clear.", "https://mariozechner.at/posts/2025-11-30-pi-coding-agent/"],
 ["Peter Steinberger", "Reliable local tooling", "Use rebuild and capture tools when needed, keep staging scoped, and call a second model for hard questions. Separate genuinely parallel changes.", "https://github.com/steipete/agent-scripts"],
 ["Geoffrey Huntley and Matt Pocock", "Bounded fresh runs", "Use file-backed progress and deterministic feedback. Limit retries and permissions before running an outer loop unattended.", "https://ghuntley.com/ralph"],
 ["HumanLayer · Dex Horthy", "Actionable errors", "Filter known passing output. Preserve concise failures, and use distinct research, plan and implementation phases when the task warrants them.", "https://www.humanlayer.dev/blog/context-efficient-backpressure"],
 ["Kieran Klaassen and Jesse Vincent", "Reusable evidence", "Keep short solution notes, package a focused review diff and verify before completion. Avoid a committee on routine changes.", "https://github.com/EveryInc/compound-engineering-plugin"],
 ["Lauren Tan", "Inverse pyramid", "Make good code easy to write through interfaces and examples, then lean on fast mechanical checks, live execution and small amounts of prose.", "https://ai.engineer/code/2026/talks/lauren-tan"],
 ["Steve Yegge", "Task graphs and queues", "A dependency graph can help coordinate genuinely complex programs. The report flags maintenance and operating cost for everyday solo projects.", "https://github.com/steveyegge/beads"]
];

const PATTERNS = [
 ["Compressed doc index","This points to more detail without loading the whole reference.","# Framework reference\n[Docs Index]|root: ./.docs\n|routes:{handlers.mdx,layouts.mdx}"],
 ["Thin discovery stub","A short pointer lets the installed executable explain its current workflow.","Tool: agent-browser\nDocumentation: agent-browser skills get core\nUse the installed version’s help for exact commands."],
 ["Solution note","Remember a durable reason or unusual failure in Git. Link a test when one exists.","module: distributed-cli\nproblem_type: build_error\nsymptoms: [Skill missing from packed release]\nroot_cause: npm file list excluded the folder\nresolution_type: config_change\nretire_when: package layout changes"],
 ["Hook adapter","Keep the same purpose while translating the host’s event and denial protocol.","intent: guard shell action\nClaude Code: recognized blocking exit code\nAntigravity: JSON deny response per host contract\nTest the adapter with the real host."],
 ["Executable proof","Record what you ran and what you observed. Keep the evidence attached to the claim.","# Feature verification\ncommand: npm pack + install into a temp directory\nobserved: mobile skill appears in installed wizard\nartifact: terminal transcript\nreplay: run the recorded smoke check"]
];
