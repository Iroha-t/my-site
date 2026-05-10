"use client";

import { useCallback, useEffect, useState } from "react";
import { isValidRecipeId } from "@/lib/recipes";
import { sanitizeCookLogs } from "@/lib/sanitizeCookLogs";

const SAVED_KEY = "mood-kitchen-saved-ids";
const LOGS_KEY = "mood-kitchen-cook-logs";

function safeParse(json, fallback) {
  try {
    return JSON.parse(json);
  } catch {
    return fallback;
  }
}

export function useKitchenStorage() {
  const [savedIds, setSavedIds] = useState([]);
  const [logs, setLogs] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const parsedS = safeParse(window.localStorage.getItem(SAVED_KEY), []);
    const ids = Array.isArray(parsedS) ? parsedS.filter((id) => isValidRecipeId(id)) : [];
    setSavedIds(ids);

    const parsedL = safeParse(window.localStorage.getItem(LOGS_KEY), []);
    setLogs(sanitizeCookLogs(Array.isArray(parsedL) ? parsedL : []));
    setReady(true);
  }, []);

  const toggleSave = useCallback((recipeId) => {
    if (!isValidRecipeId(recipeId)) return;
    setSavedIds((prev) => {
      const clean = Array.isArray(prev) ? prev.filter((id) => isValidRecipeId(id)) : [];
      const next = clean.includes(recipeId) ? clean.filter((id) => id !== recipeId) : [...clean, recipeId];
      try {
        window.localStorage.setItem(SAVED_KEY, JSON.stringify(next));
      } catch {
        /* ignore quota */
      }
      return next;
    });
  }, []);

  const addCookLog = useCallback((entry) => {
    if (!entry || typeof entry !== "object") return;
    if (!isValidRecipeId(entry.recipeId)) return;
    const author = typeof entry.author === "string" ? entry.author.trim() : "";
    const failureStory = typeof entry.failureStory === "string" ? entry.failureStory.trim() : "";
    const photoUrl = typeof entry.photoUrl === "string" ? entry.photoUrl.trim() : "";
    const rating = Math.min(5, Math.max(1, Math.round(Number(entry.rating) || 1)));

    setLogs((prev) => {
      const row = {
        id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `u-${Date.now()}`,
        recipeId: entry.recipeId,
        author,
        rating,
        failureStory,
        photoUrl,
        at: new Date().toISOString(),
      };
      const next = [row, ...sanitizeCookLogs(Array.isArray(prev) ? prev : [])];
      try {
        window.localStorage.setItem(LOGS_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  return {
    ready,
    savedIds,
    logs,
    toggleSave,
    addCookLog,
    isSaved: (recipeId) => isValidRecipeId(recipeId) && savedIds.includes(recipeId),
  };
}
