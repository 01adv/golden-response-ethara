import type { Conference } from "./types";

const STORAGE_KEY = "custom_conferences";

export function getStoredConferences(): Conference[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch (error) {
    console.error("Failed to parse stored conferences", error);
    return [];
  }
}

export function saveConference(conference: Conference) {
  try {
    const existing = getStoredConferences();
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([...existing, conference])
    );
  } catch (error) {
    console.error("Failed to save conference", error);
  }
}

