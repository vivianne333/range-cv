import { CVState, Theme } from "../types";
const themeTotal = (t: Theme) => t.scores.frequency + t.scores.strength + t.scores.relevance;
export const toMarkdown = (state: CVState) => {
  const byId = Object.fromEntries(state.themes.map(t => [t.id, t]));
  const top = state.topThemeIds.map(id => byId[id]).filter(Boolean);
  const header = `# 🎮 RANGE-CV\n\n**Format:** ${state.formatChoice ?? "-"}\n\n`;
  const themes = top.map(t => {
    const desc = (state.descriptions[t.id] ?? "").trim();
    const ev = t.evidence.map(e => `- ${e.title} — ${e.detail} (${e.kind})`).join("\n");
    return `## ${t.name}\n${desc ? desc : "_(Beschreibung folgt)_"}\n\n**Relevante Erfahrungen:**\n${ev || "- (noch leer)"}\n`;
  }).join("\n");
  const meta =
`---\n**Top-Themen (Score):** ${top.map(t => `${t.name} (${themeTotal(t)})`).join(", ")}\n\n` +
`**Aktionen:** ${state.feedback.actions.join(", ") || "-"}\n` +
`**Feedback-Notizen:** ${state.feedback.notes || "-"}\n` +
`**Final:** LinkedIn ${state.final.integrated.linkedin ? "✅" : "❌"}, Bewerbung ${state.final.integrated.application ? "✅" : "❌"}, Website ${state.final.integrated.website ? "✅" : "❌"}, Networking ${state.final.integrated.networking ? "✅" : "❌"}\n` +
`**Pitch (2 Min):** ${state.final.pitch || "-"}\n`;
  return header + themes + "\n" + meta;
};
export const downloadText = (filename: string, content: string) => {
  const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
};