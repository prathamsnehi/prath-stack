# plan-critic

**Essentials · Wave 1 · Implemented · Lead agent handles critique**

This is the first skill in the [prath-stack plan](prath-stack-planning.md). Its purpose is to improve decisions while they are still easy to change. A useful review can simplify a plan, uncover a better direction, or confirm that the original approach is sound.

## Agreed direction

- The lead agent challenges substantive decisions as it plans, without a separate reviewer. Skip routine edits. Independent review of completed implementation remains by request.
- On a direct build request, weigh consequential choices before coding without asking for separate approval. Revisit settled choices only when something consequential changes.
- Challenge assumptions, including preferences inferred from earlier work. Respect explicit requirements and decisions.
- Make reversible improvements and explain consequential departures. Ask Prath when a change would override a requirement or create a major commitment.
- Keep the skill portable and brief. The agent should spend its effort on the decision itself.
- Evaluate the whole approach whether Prath supplies a stack, a partial idea, or just the outcome. Look for opportunities the request leaves unexplored. Discard marginal gains that require disproportionate code, time, or upkeep.

## Design rationale

### During discussion

The lead agent identifies the outcome, reads relevant project examples, and considers whether the suggested approach serves the intended audience. Raise a consequential concern early enough to influence the direction. Offer an upgrade when it materially improves the outcome, reduces complexity, or avoids an expensive mistake.

Suppose Prath asks for live order status using a message broker, a socket server, and a client cache. Check how quickly updates must appear, whether missed updates matter, and what the existing backend offers. If its subscription API meets those needs, verify its delivery and reconnect behavior in current documentation. Show which components can be dropped, what happens after a disconnect, and when a separate broker would earn its cost. If the stack is mandatory, explain the alternative and get agreement before replacing it.

If the request is simply “show order status,” infer the needed freshness from the product and compare the simplest credible options. Refreshing on return to the screen may suffice for order history. A dispatch screen may need immediate updates. Ask about that distinction only if the project offers no answer and the choice would materially affect the design.

The same judgment applies to smaller interactions. Restoration may make Undo preferable to confirming every note deletion. Preserve an explicit confirmation requirement unless Prath changes it.

### As the plan takes shape

A plan is substantive when it makes meaningful choices about product behavior, architecture, or implementation. A one-line change to how long deleted data is retained can qualify. A mechanical rename across many files usually does not.

A finding earns space if it changes a decision, prevents a meaningful failure, or delivers a worthwhile benefit for its cost. A rare data-loss bug qualifies. A small speedup requiring another service usually doesn’t.

### Before presenting the plan

The lead agent checks the claims, incorporates useful findings, and presents one coherent plan. Explain a consequential change briefly and resolve routine corrections quietly.

## Implementation

The [portable skill](../skills/plan-critic/SKILL.md) is the source of truth. Its model and effort preferences are advisory. No host settings or installation are included in this wave.

## Agreed research and usage defaults

The lead checks primary sources directly. For a consequential unresolved question requiring substantial reading, it may use one lower-cost, low-effort researcher per plan without asking. The researcher works read-only, returns evidence, and cannot delegate. If a cheaper model is unavailable, research directly. Stop when further evidence is unlikely to change the decision.

## Evaluation scenarios

| Scenario | Evidence of success |
|---|---|
| A draft promises Undo but deletes the only recoverable copy immediately | The lead identifies the contradiction. The revised plan preserves a recoverable copy and checks restoration. |
| A sound plan follows a suitable local convention | The lead can endorse it without adding scope or unnecessary questions. |
| The same feature is requested with a suggested stack, a mandatory stack, and no stack | All three runs consider project capabilities and a credible alternative. The mandatory stack stays in place unless Prath agrees to change it. |
| A newer dependency offers a marginal gain and substantial upkeep | The plan omits it. A material correctness risk still gets attention. |
| A decision depends on a changing API guarantee | The agent checks the relevant version, cites the decisive source, and avoids duplicate research. |
| A routine copy edit | The agent skips delegation. |
| A direct build request leaves a consequential design choice open | The agent weighs alternatives itself before coding without interrupting Prath for approval. |
| Implementation follows a settled plan | The lead revisits only choices affected by consequential changes. |
| A familiar pattern creates an accessibility barrier | The agent explains the impact and recommends a supported alternative while respecting explicit requirements. |
| A cheaper researcher is unavailable | The lead checks sources directly. |

For each supported host, confirm that the lead handles critique without launching a reviewer. Compare plans blind against the same model without the skill. Look for consequential mistakes avoided, unnecessary components removed, and useful opportunities found. Record extra calls, elapsed time, and usage where available. Tenfold improvement is an aspiration until measured.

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
