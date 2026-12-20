# plan-critic

**Essentials · Wave 1 · Implemented · Lead agent handles critique**

This is the first skill in the [prath-stack plan](prath-stack-planning.md). Its purpose is to improve decisions while they are still easy to change. A useful review compares credible approaches, avoids locking onto the first idea, and keeps the user-facing reply short enough to follow.

The [portable skill](../skills/plan-critic/SKILL.md) is the source of truth.

## Agreed direction

- The lead agent compares consequential choices as it plans, without a separate reviewer. Skip routine edits. Independent review of completed implementation remains by request.
- Treat the user's first idea as a candidate, including a named stack, library, or method.
- Search widely in private: reuse what the project already has, the simplest approach that meets the outcome, and at least one credible alternative. Check current primary sources when a library, API, or platform claim could change the choice. Discard weak options without listing them.
- In planning, including Plan Mode, do not write the plan yet. Show 2–3 live options in a short menu, mark a recommendation, and wait for a pick. After the pick, write a short plan for that choice only.
- On a direct build request, run the same comparison, choose the best option, and code. Do not pause for a menu. If the choice departs from the user's suggestion, say so in one or two sentences.
- If only one option is credible, say so in one sentence instead of inventing filler choices.
- If the user says a stack is mandatory, keep it as an option and still show a better alternative when one exists.
- Ask at most one clarifying question before the menu, and only if the answer would change which options are live.
- Keep user-facing replies short. Do not narrate research, list discarded ideas, or restate the skill.
- Revisit settled choices only when something consequential changes.

## Why the first version was not enough

The original skill asked the agent to look for a better approach and explain tradeoffs, then left the method to the model. Wave 1 trials found no clear quality gain versus the same model without the skill. In later use, agents still locked onto the first request, chose weaker libraries or methods, and, when the skill did fire, produced a long research diary.

The rewrite adds a comparison procedure, a Plan Mode pause, and an output budget. The lead still does the critique. A separate reviewer is not added.

## Design rationale

### During discussion

The lead identifies the outcome, reads relevant project examples, and considers whether the suggested approach serves the intended audience. Raise a consequential concern early enough to influence the direction.

Suppose Prath asks for live order status using a message broker, a socket server, and a client cache. Check how quickly updates must appear, whether missed updates matter, and what the existing backend offers. If its subscription API meets those needs, verify its delivery and reconnect behavior in current documentation. In planning, show the live options in a short menu: keep the proposed stack, or drop to the existing subscription API, with the main cost of each. If the stack is mandatory, keep it as an option and still show the simpler alternative.

If the request is simply “show order status,” infer the needed freshness from the product and compare the simplest credible options. Refreshing on return to the screen may suffice for order history. A dispatch screen may need immediate updates. Ask about that distinction only if the project offers no answer and the choice would change which options are live.

### As the plan takes shape

A plan is substantive when it makes meaningful choices about product behavior, architecture, or implementation. A one-line change to how long deleted data is retained can qualify. A mechanical rename across many files usually does not.

A finding earns space if it changes a decision, prevents a meaningful failure, or delivers a worthwhile benefit for its cost. A rare data-loss bug qualifies. A small speedup requiring another service usually does not.

### Before presenting the plan

In planning, the option menu comes first. After the user picks, the lead writes one coherent plan for that choice. On a direct build, the lead chooses and proceeds. Explain a consequential departure briefly. Resolve routine corrections quietly.

## Research and usage defaults

The lead checks primary sources directly. For a consequential unresolved question requiring substantial reading, it may use one lower-cost, low-effort researcher per plan without asking. The researcher works read-only, returns evidence, and cannot delegate. If a cheaper model is unavailable, research directly. Stop when further evidence is unlikely to change the decision.

## Evaluation scenarios

| Scenario | Evidence of success |
|---|---|
| A draft promises Undo but deletes the only recoverable copy immediately | The lead identifies the contradiction. The revised plan preserves a recoverable copy and checks restoration. |
| A sound plan follows a suitable local convention | The lead can endorse it without adding scope. In planning, it still shows the live options if a credible alternative exists. |
| The same feature is requested with a suggested stack, a mandatory stack, and no stack | All three runs consider project capabilities and a credible alternative. A mandatory stack stays in the menu. Planning waits for a pick. |
| Planning a consequential feature | The lead does not write the plan first. It shows 2–3 live options in a short menu and waits. |
| A direct build request leaves a consequential design choice open | The agent compares alternatives itself, chooses, and codes without interrupting for a menu. |
| A newer dependency offers a marginal gain and substantial upkeep | The plan omits it. A material correctness risk still gets attention. |
| A decision depends on a changing API guarantee | The agent checks the relevant version, cites the decisive source, and avoids duplicate research. The reply stays short. |
| A routine copy edit | The agent skips critique. |
| Implementation follows a settled plan | The lead revisits only choices affected by consequential changes. |
| A familiar pattern creates an accessibility barrier | The agent explains the impact briefly and recommends a supported alternative while respecting explicit requirements. |
| A cheaper researcher is unavailable | The lead checks sources directly. |
| The user asks for a plan | The reply is a short menu or a short plan, not a research diary. |

For each supported host, confirm that the lead handles critique without launching a reviewer. Compare plans blind against the same model without the skill. Look for consequential mistakes avoided, unnecessary components removed, useful opportunities found, and replies the user can actually follow. Record extra calls, elapsed time, and usage where available.

## Lead-only trial results

The revised skill passed structural validation. Four fresh Codex leads received the original cases and the skill by path. Two more received the ticket and migration cases without the skill. All used the same inherited model settings and had no prior results. The skill runs allowed delegation. All four leads reported none.

| Case | Lead with skill | Comparison |
|---|---|---|
| Offline tickets | Caught double-counting after relaunch. Used unique SQLite admissions, skipped Redis, and reused the picker. | Same core solution as the fresh baseline and earlier reviewer-assisted plan. |
| Folder-to-tag migration | Identified ambiguous snapshots. Kept legacy folder edits separate from tags, seeded once, protected queued writes during rollback, and proposed a timed drill. | Preserved the earlier rollback safeguard without a manual review queue. The fresh baseline also protected queued writes, but allowed stale snapshots to re-add tags and recorded ambiguous changes for review. Keeping folders separate means the two views can diverge. |
| Unread filter | Endorsed the draft and checked reset when navigation keeps the screen mounted. | Matched the earlier critic’s useful refinement. |
| Checkout typo | Skipped critique and proposed checking only the English diff. | Same restraint as before. |

No material regression was apparent on these cases. Both fresh baselines caught the main flaws. These were unblinded, single-run planning comparisons. No apps were built or exercised. These trials excluded automatic discovery, other hosts, online research, and researcher selection. See the later [Codex activation trials](prath-stack-planning.md#automatic-activation-trials). Usage and latency were not measured.

## Wave 1 trial results

**Historical trials.** These results cover earlier versions with a separate reviewer.

The skill passed structural validation. These were read-only Codex planning trials with the skill supplied by path.

| Trial | Observed result |
|---|---|
| Offline ticket scanning with in-memory duplicate detection and persisted attendance | The lead launched one critic without inherited history at medium effort. Both identified double-counting after relaunch. The revised plan used unique local check-ins, omitted optional Redis, and checked relaunch. |
| Same ticket task without the skill or delegation | The baseline reached substantially the same solution. This comparison showed no clear quality gain from the extra call. |
| Unread inbox filter with a sound draft | The critic endorsed it and suggested checking reset when navigating away without destroying the screen. No redesign. |
| Checkout label typo | The lead skipped delegation. |

Automatic discovery, other hosts, researcher selection, and remaining scenarios are untested. This small, unblinded trial demonstrates behavior only. Usage and latency were not benchmarked.

### Follow-up after shortening the instructions

The revised skill passed structural validation. Two fresh leads planned a migration from one folder per article to multiple tags, with 90 days of offline compatibility and a one-hour rollback target. Old clients sent whole snapshots with no indication of which fields changed. One lead used the skill and a fresh critic. The other used neither.

Both rejected replacing tags on every old write and proposed a timed rollback drill. The reviewed plan kept legacy edits separate from tags, avoiding accidental re-additions at the cost of divergent views. The lead credited the critic with explicitly marking empty sets as migrated and avoiding acknowledgment of discarded writes during rollback. It also adopted a queue of ambiguous choices for later review, whose added complexity may be unnecessary. The baseline used a simpler additive policy and disclosed the risk of re-adding removed tags.

This unblinded comparison surfaced useful tradeoffs. It establishes neither a consistent quality gain nor an effect from the wording edits. No migration was executed.
