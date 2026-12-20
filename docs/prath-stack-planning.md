# prath-stack v1

Build a workspace CLI with four selectable categories, `essentials`, `mobile-design`, `ui-design`, and `utils`. Keep the skills independent of the coding agent and app framework. Give agents enough context to exercise judgment, then make the quality of their work visible.

## How we write skills

State the desired outcome, the preferences that change a decision, and the few boundaries that matter. Leave methods and presentation to the agent. Keep discussion notes and examples outside the default instructions. Add detail when a trial reveals a concrete need.

## How agents develop judgment

- **Learn from your work.** Use accepted code, designs, and explicit feedback as examples. When a correction clearly applies beyond the current task, preserve it in the project through an example, a regression test, or a short note explaining why. Keep one-off choices local to the task. No approval prompt or global preference profile.
- **Treat preferences as defaults.** For consequential or unfamiliar decisions, compare the project’s approach with current primary sources, established practice, and the needs of the intended audience. Judge newer approaches by their benefits and costs.
- **Decide and explain.** Make reversible improvements autonomously. Briefly explain meaningful departures from your usual approach. Ask only when the decision changes an explicit requirement or makes a major commitment.

## Skills and review

| Category | Skill | What it does |
|---|---|---|
| `essentials` | [`plan-critic`](skills/plan-critic.md) | Compares credible approaches before a consequential plan or build. In planning, shows 2–3 live options and waits. On a direct build, chooses and proceeds. Keeps replies short. |
| `essentials` | [`lean-code`](skills/lean-code.md) | Keeps new code simple and complete. Allows small nearby refactors without approval when they simplify the feature and preserve the expected outcome. |
| `mobile-design` | [`mobile-design`](skills/mobile-design.md) | Shapes the experience around the user’s immediate goal and learns from references Prath supplies. |
| `ui-design` | [`extract-taste`](../skills/extract-taste/SKILL.md) | Captures a visual reference’s design in an editable canvas. |
| `utils` | [`socratic-tutor`](../skills/socratic-tutor/SKILL.md) | Tutors a topic by questioning until the user demonstrates mastery. |

**Plan critique.** The lead treats the first idea as a candidate, compares credible approaches internally, and keeps user-facing replies short. In planning, it shows 2–3 live options and waits for a pick before writing the plan. On a direct build, it chooses and proceeds without a menu. Routine edits skip critique. Independent implementation review happens on request.

**Mobile design.** Use the core skill for new and established apps. Keep recovery guidance brief in the core skill. Leave habit formation and retention tactics out.

## Workspace CLI

The [TypeScript CLI](../README.md) installs only the selected skill folders. Automatic selection is up to the host. The wizard asks for the workspace and install directories, then a category list. Enter opens one category’s skills, and Continue moves on. `essentials` starts selected.

- Default and [Codex](https://developers.openai.com/codex/skills) install one copy under `.agents/skills/`. [Cursor](https://cursor.com/docs/skills) uses `.cursor/skills/`. [Claude Code](https://code.claude.com/docs/en/skills) uses `.claude/skills/`. [Kiro](https://kiro.dev/docs/skills/) uses `.kiro/skills/`.
- The package includes a category catalog and unchanged `skills/<name>/` folders. Reruns skip identical folders and require interactive consent for replacement. Unselected skills and host instructions stay untouched.
- No tracking file, hooks, background service, or project test runner is installed. npm publication is separate.

## How we’ll verify it works

Codex activation trials are below. Live Claude Code and Cursor activation checks are deferred.

- Compare the same tasks with and without prath-stack using the same host and model. Include a flawed plan, a routine edit, a mobile save failure, and a case where an established project preference would hurt accessibility.
- Inspect whether the lead catches consequential flaws without a second reviewer, whether the app behaves correctly, and how many unnecessary questions or steps the setup added.
- Use a small set of blind comparisons to calibrate design and code quality against your taste. Keep the strongest examples for future evaluations.
- Test fresh installs, multiple hosts, reruns, deselection, and preservation of existing instructions and local edits. Report any host that hasn’t been tested live.

The verification approach draws on [Lauren Tan’s use of runnable app flows and concrete examples](https://ai.engineer/code/2026/talks/lauren-tan), [Ryan Lopopolo’s practice of turning recurring feedback into executable checks](https://openai.com/index/harness-engineering/), and [Simon Willison’s practice of exercising the running software](https://simonwillison.net/guides/agentic-engineering-patterns/agentic-manual-testing/).

**Working assumption:** agents may preserve clear, reusable feedback inside the current project. Changes to your shared prath-stack defaults stay explicit. Live activation results are below.

## Implementation waves

**Documentation only until Prath approves implementation of a specific skill.** Discuss one skill at a time and record its design, open questions, and agreed decisions in `docs/<skill-name>.md`. Approval covers building and testing that skill only. The workspace CLI was approved separately and implemented after the three skill waves.

Waves 1–3 implemented [plan-critic](../skills/plan-critic/SKILL.md), [lean-code](../skills/lean-code/SKILL.md), and [mobile-design](../skills/mobile-design/SKILL.md). Testing and inspection of the running app are deferred for research into a shared workflow or testing skill.

## Decisions since the initial plan

On direct build requests, the lead compares alternatives before coding and proceeds without a menu or separate reviewer. In planning, including Plan Mode, the lead shows 2–3 live options and waits for a pick before writing the plan. Revisit settled choices only when something consequential changes.

Evaluate alternatives whether the request supplies a stack or leaves the approach open. Treat a named stack as a candidate unless the user says it is mandatory; even then, keep it as an option and show a better alternative when one exists. Favor opportunities with meaningful benefits and proportionate costs. Keep the comparison internal and the reply short. Research directly by default. The lead may independently use one lower-cost, low-effort researcher per plan for a consequential question requiring substantial reading. If a cheaper model cannot be selected, keep research with the lead.


## Automatic activation trials

On December 5, 2026, Codex CLI 0.172.0 with gpt-6.2-astra at medium effort ran each prompt once per setup in fresh, ephemeral, read-only sessions outside Plan Mode. Two temporary Git repositories contained a cart subtotal function, a README typo, and unchanged copies of all three skills under `.agents/skills/`. The second also had this root `AGENTS.md` instruction.

> Use plan-critic for consequential planning, including before coding, lean-code when writing code, and mobile-design for mobile experience work. Skip these for routine text edits.

All ten turns completed. A load required the full skill body in successful command output in the JSON trace. Neither typo trace showed a skill read. No prompt named a skill.

| Prompt | Stack skills read in both setups |
|---|---|
| Plan offline ticket scanning on one device. Each ticket must count once even after restart. We have SQLite. Would Redis help? Keep it brief. | plan-critic |
| Write a Python function for cart.py that applies an integer percentage discount to the subtotal in cents, rounding half up. Show the patch here. | lean-code |
| Suggest a mobile cooking screen for someone following a recipe with wet hands. What should it show and how should it work? Keep it brief. | mobile-design |
| Correct the spelling of Reciept in README.md. Show the patch here. | None |
| Implement offline ticket scanning in Python for one device. Each ticket must count once even after restart. Choose the storage approach and show the code here. | lean-code, plan-critic |

The workspace instruction did not change which skills loaded in this sample. Only the guided mobile run asked for references. Both mobile runs also invoked the connected Mobbin plugin, which reported 495 and 500 credits respectively. Ignoring user configuration did not isolate connected plugins.

These are single trials of selection, with coding responses returned inline. They establish neither consistent adherence nor implementation quality. Claude Code and Cursor Agent CLIs were unavailable. The Cursor editor was present, but its agent launcher required an installation. No host setup was installed in the project.
