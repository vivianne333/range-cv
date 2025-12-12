import { CVState, Experience } from "../types";
import { initialState, defaultTags } from "./defaults";

export const migrate = (raw: any): CVState => {
  if (!raw || typeof raw !== "object") return initialState();
  const base = initialState();
  const s = { ...base, ...raw } as CVState & any;
  if (!Array.isArray(s.tags)) s.tags = defaultTags();
  s.experiences = (s.experiences ?? []).map((e: Experience) => ({
    tagIds: [],
    categories: [],
    ...e,
    tagIds: Array.isArray(e.tagIds) ? e.tagIds : []
  }));
  return s as CVState;
};