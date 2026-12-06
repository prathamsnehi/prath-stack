# lean-code

**Essentials · Wave 2 · Implemented**

The [portable skill](../skills/lean-code/SKILL.md) is the source of truth. It passed structural validation.

## Agreed scope

Focus on code the agent writes for the current task, including new logic in existing files. Small, nearby refactors are at the agent’s discretion when they directly simplify the feature and preserve the expected outcome. Unrelated cleanup stays out of scope.

## Examples to test later

When adding retry to a failed save, reuse the existing save path, preserve the draft, and prevent duplicate submissions. Check failure followed by retry. A generic retry framework adds little here. Dropping failure handling to shorten the diff also misses the goal.

When adding a cancellation button to a new screen, call the existing eligibility check. Leave the older screens and their layouts alone.

If the eligibility rule is inline in a nearby handler, you can extract it into a small function both callers use. Check that the same orders remain eligible and blocked orders still show the expected reason.

When adding a subtotal display to a cart, derive it from existing prices and quantities. Check that changing quantity and removing an item update the display. Leave the cart model intact.

Assess correctness first, then compare how many places a future change must touch and how easy the behavior is to trace. Line count alone cannot establish quality.
