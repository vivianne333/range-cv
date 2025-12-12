export type Id = string;

export type Tag = {
  id: Id;
  name: string;
  color: string; // hex
};

export type Experience = {
  id: Id;
  title: string;
  org?: string;
  timeframe?: string;
  categories: Id[];
  tagIds?: Id[];
  notes?: string;
};

export type Evidence = {
  id: Id;
  title: string;
  detail: string;
  kind: "Job" | "Projekt" | "Zertifikat" | "Training" | "Sonstiges";
};

export type Theme = {
  id: Id;
  name: string;
  description?: string;
  scores: { frequency: number; strength: number; relevance: number };
  assignedExperienceIds: Id[];
  evidence: Evidence[];
};

export type Feedback = {
  actions: string[];
  notes: string;
  adjustmentsMade: boolean;
};

export type FinalInfo = {
  integrated: { linkedin: boolean; application: boolean; website: boolean; networking: boolean };
  saved: boolean;
  backup: boolean;
  pitch: string;
};

export type CVState = {
  level0Choice: 1 | 2 | 3 | null;
  experiences: Experience[];
  themes: Theme[];
  tags: Tag[];
  topThemeIds: Id[];
  descriptions: Record<Id, string>;
  formatChoice: "A" | "B" | "C" | null;
  feedback: Feedback;
  final: FinalInfo;
  achievements: string[];
  progress: Record<number, boolean>;
  quickStart: boolean;
};