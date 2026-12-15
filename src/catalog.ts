export const agents = [
  { id: "default", label: "Default", root: ".agents" },
  { id: "codex", label: "Codex", root: ".agents" },
  { id: "cursor", label: "Cursor", root: ".cursor" },
  { id: "claude-code", label: "Claude Code", root: ".claude" },
];

export const categories = [
  {
    id: "essentials", selected: true,
    skills: [
      { id: "plan-critic", summary: "consequential plans" },
      { id: "lean-code", summary: "simple, complete code" },
    ],
  },
  {
    id: "mobile-design", selected: false,
    skills: [
      { id: "mobile-design", summary: "the immediate task" },
    ],
  },
  {
    id: "ui-design", selected: false,
    skills: [
      { id: "extract-taste", summary: "visual references" },
    ],
  },
  {
    id: "utils", selected: false,
    skills: [
      { id: "socratic-tutor", summary: "question to mastery" },
    ],
  },
];
