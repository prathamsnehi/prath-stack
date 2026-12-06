export const agents = [
  { id: "codex", label: "Codex", root: ".agents" },
  { id: "cursor", label: "Cursor", root: ".agents" },
  { id: "claude-code", label: "Claude Code", root: ".claude" },
];

export const categories = [
  {
    id: "essentials", label: "Essentials", selected: true,
    skills: [
      { id: "plan-critic", summary: "Challenge consequential planning decisions" },
      { id: "lean-code", summary: "Write simple, readable, complete code" },
    ],
  },
  {
    id: "mobile-design", label: "Mobile Design", selected: false,
    skills: [
      { id: "mobile-design", summary: "Design for the user's immediate task" },
    ],
  },
];
