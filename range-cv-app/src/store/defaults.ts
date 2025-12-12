import { CVState, Theme, Tag } from "../types";
import { newId } from "../utils/ids";

export const defaultThemes = (): Theme[] => {
  const names = [
    "Storytelling & Content Creation",
    "Kundenpsychologie & Kommunikation",
    "Ästhetik & Visuelle Gestaltung",
    "Prozesse & Organisation",
    "Finanzen & Administratives",
    "Event-Management & Logistik",
    "Digitale Tools & Technologie",
    "Persönlichkeitsentwicklung & Lernen"
  ];
  return names.map(n => ({
    id: newId(),
    name: n,
    description: "",
    scores: { frequency: 0, strength: 0, relevance: 0 },
    assignedExperienceIds: [],
    evidence: []
  }));
};

export const defaultTags = (): Tag[] => ([
  { id: newId(), name: "Job",     color: "#60a5fa" },
  { id: newId(), name: "Projekt", color: "#34d399" },
  { id: newId(), name: "Lernen",  color: "#f59e0b" },
  { id: newId(), name: "Hobby",   color: "#a78bfa" },
  { id: newId(), name: "Admin",   color: "#f472b6" }
]);

export const initialState = (): CVState => ({
  level0Choice: null,
  experiences: [],
  themes: defaultThemes(),
  tags: defaultTags(),
  topThemeIds: [],
  descriptions: {},
  formatChoice: null,
  feedback: { actions: [], notes: "", adjustmentsMade: false },
  final: {
    integrated: { linkedin: false, application: false, website: false, networking: false },
    saved: false,
    backup: false,
    pitch: ""
  },
  achievements: [],
  progress: {},
  quickStart: false
});