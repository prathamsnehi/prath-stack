const REFERENCES = [
 {
  "url": "https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals",
  "section": "Executive Diagnosis: Why Skills Alone Plateaued in `prath-stack`",
  "context": "Vercel Next.js 16 Evals** ([blog]( Jan 2026) | Baseline: **53%**; Default on-demand `SKILL.md`: **53%** (models failed to invoke the skill **56%** of the time); Forced sk"
 },
 {
  "url": "https://blog.langchain.com/improving-deep-agents-with-harness-engineering/",
  "section": "Executive Diagnosis: Why Skills Alone Plateaued in `prath-stack`",
  "context": "LangChain Deep Agents Harness Study** ([blog]( Feb 2026) | Holding the model fixed (`gpt-5.2-codex`) on Terminal-Bench 2.0, purely adding harness middlewares (`LocalConte"
 },
 {
  "url": "https://www.anthropic.com/engineering/harness-design-long-running-apps",
  "section": "Executive Diagnosis: Why Skills Alone Plateaued in `prath-stack`",
  "context": "Anthropic Harness Design** ([engineering]( Mar 2026) | On complex app builds, a solo agent finished in **20 min / $9** with broken core functionality due to **self-evalua"
 },
 {
  "url": "https://arxiv.org/abs/2602.11988",
  "section": "Executive Diagnosis: Why Skills Alone Plateaued in `prath-stack`",
  "context": "ETH Zurich `AGENTS.md` Study** ([arXiv:2602.11988]( Feb 2026) | Auto-generated `/init` context files **reduced pass rates** (-0.5% SWE-bench, -2% CTXbench / ~-3% overall)"
 },
 {
  "url": "https://arxiv.org/abs/2602.12670",
  "section": "Executive Diagnosis: Why Skills Alone Plateaued in `prath-stack`",
  "context": "SkillsBench** ([arXiv:2602.12670]( 2026) | Human-curated skills lifted pass rates **+16.2 pp to +16.6 pp** (e.g., 33.9% → 50.5%), whereas agent self-generated skills **de"
 },
 {
  "url": "https://openai.com/index/harness-engineering/",
  "section": "Executive Diagnosis: Why Skills Alone Plateaued in `prath-stack`",
  "context": "OpenAI Harness Engineering** ([engineering]( Feb 2026) | 3–7 engineers shipped **~1M LoC / ~1,500 PRs** (0 human-written lines, ~1/10th manual time) using a **~100-line `"
 },
 {
  "url": "https://factory.ai/news/frontier-harness",
  "section": "Executive Diagnosis: Why Skills Alone Plateaued in `prath-stack`",
  "context": "Factory.ai Droid 1.0 & Context Compression** ([Frontier Harness]( Oct 2026) | Same frontier models beat native harnesses by **3.0–7.6 pts** on Terminal-Bench 4 (**65.2%**"
 },
 {
  "url": "https://www.uber.com/blog/how-uber-evals-1-million-agent-skill-invocations-a-month/",
  "section": "Executive Diagnosis: Why Skills Alone Plateaued in `prath-stack`",
  "context": "Uber 1M Skill Invocations/Mo** ([engineering]( Nov 2026) | Across **5,000+ skills** synced via `aifx`, warehouse-skill ablation showed sessions *without* the skill took *"
 },
 {
  "url": "https://www.humanlayer.dev/blog/context-efficient-backpressure)):",
  "section": "Layer 1: Deterministic Backpressure & Stack-Readiness Entrypoint",
  "context": "Wrap test/build checks in **HumanLayer's `run_silent` pattern** ([context-efficient backpressure]( print `✓ check (0.2s)` on success so passing noise never fills the **\"d"
 },
 {
  "url": "https://arxiv.org/abs/2602.05892)):**",
  "section": "Layer 6: Context Economy, Code Intelligence & Prompt-Cache Architecture",
  "context": "Retrieval Baseline (`ContextBench`, [`arXiv:2602.05892`]( Across 1,136 real issues in 66 repos, lean **`rg` + windowed reads** (`CodeNib`: Haiku search + Opus SWE-agent) "
 },
 {
  "url": "https://openai.com/index/unrolling-the-codex-agent-loop/",
  "section": "Primary-Source References",
  "context": "OpenAI:** *Harness engineering* (``), *Unrolling the Codex agent loop* (``), *Symphony* (``, ``), Codex Security"
 },
 {
  "url": "https://openai.com/index/open-source-codex-orchestration-symphony/",
  "section": "Primary-Source References",
  "context": "OpenAI:** *Harness engineering* (``), *Unrolling the Codex agent loop* (``), *Symphony* (``, ``), Codex Security"
 },
 {
  "url": "https://github.com/openai/symphony",
  "section": "Primary-Source References",
  "context": "OpenAI:** *Harness engineering* (``), *Unrolling the Codex agent loop* (``), *Symphony* (``, ``), Codex Security"
 },
 {
  "url": "https://developers.openai.com/codex/security",
  "section": "Primary-Source References",
  "context": "OpenAI:** *Harness engineering* (``), *Unrolling the Codex agent loop* (``), *Symphony* (``, ``), Codex Security"
 },
 {
  "url": "https://www.anthropic.com/engineering/building-effective-agents",
  "section": "Primary-Source References",
  "context": "Anthropic:** *Building effective agents* (``), *Effective harnesses for long-running agents* (``), *Harness design for long-running application development* (``), *Code e"
 },
 {
  "url": "https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents",
  "section": "Primary-Source References",
  "context": "Anthropic:** *Building effective agents* (``), *Effective harnesses for long-running agents* (``), *Harness design for long-running application development* (``), *Code e"
 },
 {
  "url": "https://www.anthropic.com/engineering/code-execution-with-mcp",
  "section": "Primary-Source References",
  "context": "Anthropic:** *Building effective agents* (``), *Effective harnesses for long-running agents* (``), *Harness design for long-running application development* (``), *Code e"
 },
 {
  "url": "https://www.anthropic.com/engineering/advanced-tool-use",
  "section": "Primary-Source References",
  "context": "Anthropic:** *Building effective agents* (``), *Effective harnesses for long-running agents* (``), *Harness design for long-running application development* (``), *Code e"
 },
 {
  "url": "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents",
  "section": "Primary-Source References",
  "context": "Anthropic:** *Building effective agents* (``), *Effective harnesses for long-running agents* (``), *Harness design for long-running application development* (``), *Code e"
 },
 {
  "url": "https://www.anthropic.com/engineering/claude-code-sandboxing",
  "section": "Primary-Source References",
  "context": "Anthropic:** *Building effective agents* (``), *Effective harnesses for long-running agents* (``), *Harness design for long-running application development* (``), *Code e"
 },
 {
  "url": "https://github.com/anthropic-experimental/sandbox-runtime",
  "section": "Primary-Source References",
  "context": "Anthropic:** *Building effective agents* (``), *Effective harnesses for long-running agents* (``), *Harness design for long-running application development* (``), *Code e"
 },
 {
  "url": "https://code.claude.com/docs",
  "section": "Primary-Source References",
  "context": "Anthropic:** *Building effective agents* (``), *Effective harnesses for long-running agents* (``), *Harness design for long-running application development* (``), *Code e"
 },
 {
  "url": "https://claude.com/blog/improving-skill-creator-test-measure-and-refine-agent-skills",
  "section": "Primary-Source References",
  "context": "Anthropic:** *Building effective agents* (``), *Effective harnesses for long-running agents* (``), *Harness design for long-running application development* (``), *Code e"
 },
 {
  "url": "https://github.com/vercel-labs/agent-browser",
  "section": "Primary-Source References",
  "context": ""
 },
 {
  "url": "https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents",
  "section": "Primary-Source References",
  "context": "& Part 2"
 },
 {
  "url": "https://www.uber.com/blog/running-a-software-factory-efficiently-at-uber-scale/",
  "section": "Primary-Source References",
  "context": ""
 },
 {
  "url": "https://factory.ai/news/evaluating-context-compression-for-ai-agents",
  "section": "Primary-Source References",
  "context": ""
 },
 {
  "url": "https://docs.factory.com/platform-capabilities/agent-readiness",
  "section": "Primary-Source References",
  "context": ""
 },
 {
  "url": "https://shopify.engineering/building-an-agentic-harness-that-outlasts-the-model",
  "section": "Primary-Source References",
  "context": ""
 },
 {
  "url": "https://www.cognition.ai/blog/dont-build-multi-agents",
  "section": "Primary-Source References",
  "context": ""
 },
 {
  "url": "https://www.cognition.ai/blog/multi-agents-working",
  "section": "Primary-Source References",
  "context": ""
 },
 {
  "url": "https://builders.ramp.com/post/why-we-built-our-background-agent",
  "section": "Primary-Source References",
  "context": ""
 },
 {
  "url": "https://block.xyz/posts/ai-assisted-development-at-block",
  "section": "Primary-Source References",
  "context": ""
 },
 {
  "url": "https://www.coinbase.com/blog/coding-had-a-concurrency-problem-how-mux-helped-solve-it",
  "section": "Primary-Source References",
  "context": ""
 },
 {
  "url": "https://blog.cloudflare.com/code-mode/",
  "section": "Primary-Source References",
  "context": "Cloudflare Code Mode:"
 },
 {
  "url": "https://blog.cloudflare.com/code-mode-mcp/",
  "section": "Primary-Source References",
  "context": "Cloudflare Code Mode:"
 },
 {
  "url": "https://arxiv.org/abs/2602.05892",
  "section": "Primary-Source References",
  "context": "ETH Zurich `Evaluating AGENTS.md` (``) · `SkillsBench` (``) · `ContextBench` (``) · `SWR-Bench` (``) · `Meta-Harness` (``) · `gskill` (``) · Chroma *Context Rot* (``) · C"
 },
 {
  "url": "https://arxiv.org/abs/2509.01494",
  "section": "Primary-Source References",
  "context": "ETH Zurich `Evaluating AGENTS.md` (``) · `SkillsBench` (``) · `ContextBench` (``) · `SWR-Bench` (``) · `Meta-Harness` (``) · `gskill` (``) · Chroma *Context Rot* (``) · C"
 },
 {
  "url": "https://arxiv.org/abs/2603.28052",
  "section": "Primary-Source References",
  "context": "ETH Zurich `Evaluating AGENTS.md` (``) · `SkillsBench` (``) · `ContextBench` (``) · `SWR-Bench` (``) · `Meta-Harness` (``) · `gskill` (``) · Chroma *Context Rot* (``) · C"
 },
 {
  "url": "https://gepa-ai.github.io/gepa/blog/2026/02/18/automatically-learning-skills-for-coding-agents/",
  "section": "Primary-Source References",
  "context": "ETH Zurich `Evaluating AGENTS.md` (``) · `SkillsBench` (``) · `ContextBench` (``) · `SWR-Bench` (``) · `Meta-Harness` (``) · `gskill` (``) · Chroma *Context Rot* (``) · C"
 },
 {
  "url": "https://research.trychroma.com/context-rot",
  "section": "Primary-Source References",
  "context": "ETH Zurich `Evaluating AGENTS.md` (``) · `SkillsBench` (``) · `ContextBench` (``) · `SWR-Bench` (``) · `Meta-Harness` (``) · `gskill` (``) · Chroma *Context Rot* (``) · C"
 },
 {
  "url": "https://cursor.com/blog/building-a-better-bugbot",
  "section": "Primary-Source References",
  "context": "ETH Zurich `Evaluating AGENTS.md` (``) · `SkillsBench` (``) · `ContextBench` (``) · `SWR-Bench` (``) · `Meta-Harness` (``) · `gskill` (``) · Chroma *Context Rot* (``) · C"
 },
 {
  "url": "https://codereview.withmartian.com",
  "section": "Primary-Source References",
  "context": "ETH Zurich `Evaluating AGENTS.md` (``) · `SkillsBench` (``) · `ContextBench` (``) · `SWR-Bench` (``) · `Meta-Harness` (``) · `gskill` (``) · Chroma *Context Rot* (``) · C"
 },
 {
  "url": "https://simonwillison.net/guides/agentic-engineering-patterns/",
  "section": "Primary-Source References",
  "context": "Simon Willison (``, ``,"
 },
 {
  "url": "https://github.com/simonw/showboat",
  "section": "Primary-Source References",
  "context": "Simon Willison (``, ``,"
 },
 {
  "url": "https://github.com/simonw/rodney",
  "section": "Primary-Source References",
  "context": "Simon Willison (``, ``,"
 },
 {
  "url": "https://mitchellh.com",
  "section": "Primary-Source References",
  "context": "Mitchell Hashimoto (``,"
 },
 {
  "url": "https://github.com/ghostty-org/ghostty/blob/main/AGENTS.md",
  "section": "Primary-Source References",
  "context": "Mitchell Hashimoto (``,"
 },
 {
  "url": "https://lucumr.pocoo.org",
  "section": "Primary-Source References",
  "context": "Armin Ronacher (``,"
 },
 {
  "url": "https://github.com/mitsuhiko/agent-stuff",
  "section": "Primary-Source References",
  "context": "Armin Ronacher (``,"
 },
 {
  "url": "https://mariozechner.at/posts/2025-11-30-pi-coding-agent/",
  "section": "Primary-Source References",
  "context": "Mario Zechner (``,"
 },
 {
  "url": "https://github.com/badlogic/pi-mono",
  "section": "Primary-Source References",
  "context": "Mario Zechner (``,"
 },
 {
  "url": "https://steipete.me",
  "section": "Primary-Source References",
  "context": "Peter Steinberger (``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/steipete/agent-scripts",
  "section": "Primary-Source References",
  "context": "Peter Steinberger (``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/openclaw/mcporter",
  "section": "Primary-Source References",
  "context": "Peter Steinberger (``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/steipete/poltergeist",
  "section": "Primary-Source References",
  "context": "Peter Steinberger (``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/steipete/oracle",
  "section": "Primary-Source References",
  "context": "Peter Steinberger (``, ``, ``, ``,"
 },
 {
  "url": "https://ghuntley.com/ralph",
  "section": "Primary-Source References",
  "context": "Geoffrey Huntley (``, ``) · Matt Pocock"
 },
 {
  "url": "https://ghuntley.com/backpressure/",
  "section": "Primary-Source References",
  "context": "Geoffrey Huntley (``, ``) · Matt Pocock"
 },
 {
  "url": "https://aihero.dev",
  "section": "Primary-Source References",
  "context": "Geoffrey Huntley (``, ``) · Matt Pocock"
 },
 {
  "url": "https://www.humanlayer.dev/blog/context-efficient-backpressure",
  "section": "Primary-Source References",
  "context": "Dex Horthy / HumanLayer (``,"
 },
 {
  "url": "https://humanlayer.dev/blog/advanced-context-engineering",
  "section": "Primary-Source References",
  "context": "Dex Horthy / HumanLayer (``,"
 },
 {
  "url": "https://every.to/p/compound-engineering-gets-an-upgrade",
  "section": "Primary-Source References",
  "context": "Kieran Klaassen / Every (``,"
 },
 {
  "url": "https://github.com/EveryInc/compound-engineering-plugin",
  "section": "Primary-Source References",
  "context": "Kieran Klaassen / Every (``,"
 },
 {
  "url": "https://github.com/obra/superpowers",
  "section": "Primary-Source References",
  "context": "Jesse Vincent (``) · Lauren Tan (``) · Thorsten Ball (``) · Andrej Karpathy (``) · Steve Yegge (``,"
 },
 {
  "url": "https://ai.engineer/code/2026/talks/lauren-tan",
  "section": "Primary-Source References",
  "context": "Jesse Vincent (``) · Lauren Tan (``) · Thorsten Ball (``) · Andrej Karpathy (``) · Steve Yegge (``,"
 },
 {
  "url": "https://ampcode.com",
  "section": "Primary-Source References",
  "context": "Jesse Vincent (``) · Lauren Tan (``) · Thorsten Ball (``) · Andrej Karpathy (``) · Steve Yegge (``,"
 },
 {
  "url": "https://github.com/karpathy/autoresearch",
  "section": "Primary-Source References",
  "context": "Jesse Vincent (``) · Lauren Tan (``) · Thorsten Ball (``) · Andrej Karpathy (``) · Steve Yegge (``,"
 },
 {
  "url": "https://github.com/steveyegge/beads",
  "section": "Primary-Source References",
  "context": "Jesse Vincent (``) · Lauren Tan (``) · Thorsten Ball (``) · Andrej Karpathy (``) · Steve Yegge (``,"
 },
 {
  "url": "https://github.com/steveyegge/gastown",
  "section": "Primary-Source References",
  "context": "Jesse Vincent (``) · Lauren Tan (``) · Thorsten Ball (``) · Andrej Karpathy (``) · Steve Yegge (``,"
 },
 {
  "url": "https://github.com/microsoft/playwright-cli",
  "section": "Primary-Source References",
  "context": "Runtime: ``, ``, ``, ``, ``, ``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/ChromeDevTools/chrome-devtools-mcp",
  "section": "Primary-Source References",
  "context": "Runtime: ``, ``, ``, ``, ``, ``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/getsentry/MobileBuildMCP",
  "section": "Primary-Source References",
  "context": "Runtime: ``, ``, ``, ``, ``, ``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/cameroncooke/AXe",
  "section": "Primary-Source References",
  "context": "Runtime: ``, ``, ``, ``, ``, ``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/mobile-next/mobile-mcp",
  "section": "Primary-Source References",
  "context": "Runtime: ``, ``, ``, ``, ``, ``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/mobile-dev-inc/maestro",
  "section": "Primary-Source References",
  "context": "Runtime: ``, ``, ``, ``, ``, ``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/leancodepl/marionette_mcp",
  "section": "Primary-Source References",
  "context": "Runtime: ``, ``, ``, ``, ``, ``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/steipete/Peekaboo",
  "section": "Primary-Source References",
  "context": "Runtime: ``, ``, ``, ``, ``, ``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/schemathesis/schemathesis",
  "section": "Primary-Source References",
  "context": "Runtime: ``, ``, ``, ``, ``, ``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/electric-sql/pglite",
  "section": "Primary-Source References",
  "context": "Runtime: ``, ``, ``, ``, ``, ``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/j178/prek",
  "section": "Primary-Source References",
  "context": "Backpressure & Readiness: ``, ``, ``, ``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/jdx/hk",
  "section": "Primary-Source References",
  "context": "Backpressure & Readiness: ``, ``, ``, ``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/evilmartians/lefthook",
  "section": "Primary-Source References",
  "context": "Backpressure & Readiness: ``, ``, ``, ``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/casey/just",
  "section": "Primary-Source References",
  "context": "Backpressure & Readiness: ``, ``, ``, ``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/jdx/mise",
  "section": "Primary-Source References",
  "context": "Backpressure & Readiness: ``, ``, ``, ``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/ast-grep/ast-grep",
  "section": "Primary-Source References",
  "context": "Backpressure & Readiness: ``, ``, ``, ``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/kodustech/agent-readiness",
  "section": "Primary-Source References",
  "context": "Backpressure & Readiness: ``, ``, ``, ``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/microsoft/agentrc",
  "section": "Primary-Source References",
  "context": "Backpressure & Readiness: ``, ``, ``, ``, ``, ``, ``,"
 },
 {
  "url": "https://www.promptfoo.dev/docs/providers/claude-agent-sdk",
  "section": "Primary-Source References",
  "context": "Evals & Sandboxes: ``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/harbor-framework/harbor",
  "section": "Primary-Source References",
  "context": "Evals & Sandboxes: ``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/UKGovernmentBEIS/inspect_ai",
  "section": "Primary-Source References",
  "context": "Evals & Sandboxes: ``, ``, ``, ``,"
 },
 {
  "url": "https://docs.docker.com/ai/sandboxes",
  "section": "Primary-Source References",
  "context": "Evals & Sandboxes: ``, ``, ``, ``,"
 },
 {
  "url": "https://github.com/onecli/onecli",
  "section": "Primary-Source References",
  "context": "Evals & Sandboxes: ``, ``, ``, ``,"
 },
 {
  "url": "https://blog.trailofbits.com/2026/06/03/the-sorry-state-of-skill-distribution/",
  "section": "Primary-Source References",
  "context": "Security: Trail of Bits (``), Snyk *ToxicSkills* (``), Pillar Security (``), Invariant Labs (``), Block *Operation Pale Fire* (``), Cisco (``), Check Point (`CVE-2025-595"
 },
 {
  "url": "https://snyk.io/blog/snyk-finds-prompt-injection-in-36-percent-malicious-payloads-toxicskills-study/",
  "section": "Primary-Source References",
  "context": "Security: Trail of Bits (``), Snyk *ToxicSkills* (``), Pillar Security (``), Invariant Labs (``), Block *Operation Pale Fire* (``), Cisco (``), Check Point (`CVE-2025-595"
 },
 {
  "url": "https://www.pillar.security/blog/new-vulnerability-in-github-copilot-and-cursor-how-hackers-can-weaponize-code-agents",
  "section": "Primary-Source References",
  "context": "Security: Trail of Bits (``), Snyk *ToxicSkills* (``), Pillar Security (``), Invariant Labs (``), Block *Operation Pale Fire* (``), Cisco (``), Check Point (`CVE-2025-595"
 },
 {
  "url": "https://invariantlabs.ai/blog/mcp-security-notification-tool-poisoning-attacks",
  "section": "Primary-Source References",
  "context": "Security: Trail of Bits (``), Snyk *ToxicSkills* (``), Pillar Security (``), Invariant Labs (``), Block *Operation Pale Fire* (``), Cisco (``), Check Point (`CVE-2025-595"
 },
 {
  "url": "https://block.xyz/blog/how-we-red-teamed-our-own-ai-agent",
  "section": "Primary-Source References",
  "context": "Security: Trail of Bits (``), Snyk *ToxicSkills* (``), Pillar Security (``), Invariant Labs (``), Block *Operation Pale Fire* (``), Cisco (``), Check Point (`CVE-2025-595"
 },
 {
  "url": "https://blogs.cisco.com/ai/identifying-and-remediating-a-persistent-memory-compromise-in-claude-code",
  "section": "Primary-Source References",
  "context": "Security: Trail of Bits (``), Snyk *ToxicSkills* (``), Pillar Security (``), Invariant Labs (``), Block *Operation Pale Fire* (``), Cisco (``), Check Point (`CVE-2025-595"
 },
 {
  "url": "https://genai.owasp.org/",
  "section": "Primary-Source References",
  "context": "Security: Trail of Bits (``), Snyk *ToxicSkills* (``), Pillar Security (``), Invariant Labs (``), Block *Operation Pale Fire* (``), Cisco (``), Check Point (`CVE-2025-595"
 }
];
