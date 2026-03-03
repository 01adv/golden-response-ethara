import type { Conference } from "./types";
import { mockConferences } from "./mockData";
import { getStoredConferences } from "./storage";

export function getAllConferences(): Conference[] {
  const stored = getStoredConferences();
  return [...mockConferences, ...stored];
}

export function formatConferenceDate(date: string) {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return "TBA";
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

