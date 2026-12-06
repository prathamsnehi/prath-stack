# mobile-design-established

**Archived proposal.** See the current [mobile design discussion](../mobile-design.md).

Use this skill when the app has a clear direction, even if that direction exists only in approved designs. A new feature in an established app belongs here. Use [mobile-design-greenfield](mobile-design-greenfield.md) when the direction itself is open. Both are framework-neutral and work independently of Essentials in the [workspace plan](../prath-stack-planning.md).

## Proposed `SKILL.md`

```markdown
---
name: mobile-design-established
description: Use when planning, building, or critiquing mobile screens and flows within an established design direction, including entirely new features.
---

# Extend an established mobile design

Find the closest comparable flow and any approved designs. Understand what users already expect. Reuse the app’s components, typography, spacing, icons, navigation, feedback, and voice.

Where no pattern fits, extend the design language just enough to serve the task. If an existing pattern makes the feature hard to use or inaccessible, explain the issue and propose the smallest effective departure. Keep unrelated screens unchanged.

Walk through the change in context, including how people arrive and where they go next. Keep actions reachable, status consistent, and work recoverable. Check realistic content, interruptions, and relevant accessibility settings. Prioritize friction people will actually encounter.
```

## Example

A field notebook already distinguishes local saves from synced observations. For a new photo attachment flow, reuse those labels and the app’s progress and retry controls. If the photo upload fails, keep the observation available and show which attachment needs attention. A new attachment type alone gives no reason to revisit the app’s visual direction.
