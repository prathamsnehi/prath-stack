export const agents = [
  { id: "default", label: "Default", root: ".agents" },
  { id: "codex", label: "Codex", root: ".agents" },
  { id: "cursor", label: "Cursor", root: ".cursor" },
  { id: "claude-code", label: "Claude Code", root: ".claude" },
  { id: "kiro", label: "Kiro", root: ".kiro" },
];

export const categories = [
  {
    id: "essentials", selected: true,
    skills: [
      { id: "plan-critic", summary: "Compare approaches, then pick with the user in planning" },
      { id: "lean-code", summary: "Write simple, readable, complete code" },
    ],
  },
  {
    id: "mobile-design", selected: false,
    skills: [
      { id: "mobile-design", summary: "Design for the user's immediate task" },
    ],
  },
  {
    id: "ui-design", selected: false,
    skills: [
      { id: "extract-taste", summary: "Turn a visual reference into an editable design canvas" },
    ],
  },
  {
    id: "utils", selected: false,
    skills: [
      { id: "socratic-tutor", summary: "Tutor a topic by questioning until mastery" },
    ],
  },
];
