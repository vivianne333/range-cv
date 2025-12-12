import { CVState } from "../types";
const KEY = "range_cv_state_v3";
let _timer: number | null = null;
export const saveState = (state: CVState) => {
  if (_timer) window.clearTimeout(_timer);
  _timer = window.setTimeout(() => {
    localStorage.setItem(KEY, JSON.stringify(state));
  }, 250);
};
export const loadState = (): CVState | null => {
  const raw = localStorage.getItem(KEY);
  if (!raw) return null;
  try { return JSON.parse(raw) as CVState; } catch { return null; }
};
export const resetState = () => localStorage.removeItem(KEY);