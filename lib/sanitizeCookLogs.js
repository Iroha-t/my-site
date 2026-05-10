import { isValidRecipeId } from "@/lib/recipes";

/** localStorage から復元した行を表示・集計用に正規化する */
export function sanitizeCookLogRow(raw) {
  if (!raw || typeof raw !== "object") return null;
  const recipeId = typeof raw.recipeId === "string" ? raw.recipeId : "";
  if (!isValidRecipeId(recipeId)) return null;
  const id = typeof raw.id === "string" && raw.id ? raw.id : `u-${Date.now()}`;
  const author = typeof raw.author === "string" ? raw.author : "";
  const failureStory = typeof raw.failureStory === "string" ? raw.failureStory : "";
  const photoUrl = typeof raw.photoUrl === "string" ? raw.photoUrl : "";
  const rating = Math.min(5, Math.max(0, Math.round(Number(raw.rating) || 0)));
  const at = raw.at != null ? String(raw.at) : "";
  return { id, recipeId, author, failureStory, photoUrl, rating, at };
}

export function sanitizeCookLogs(list) {
  if (!Array.isArray(list)) return [];
  return list.map(sanitizeCookLogRow).filter(Boolean);
}
