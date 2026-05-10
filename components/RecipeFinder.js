"use client";

import { useMemo, useState } from "react";
import { MOODS, RECIPES, recipeIngredientHaystack } from "@/lib/recipes";
import { useKitchenStorage } from "@/hooks/useKitchenStorage";
import RecipeCard from "@/components/RecipeCard";
import HandwrittenTitle from "@/components/HandwrittenTitle";

function normalize(s) {
  return String(s ?? "")
    .trim()
    .toLowerCase();
}

function matchesIngredient(query, recipe) {
  const q = normalize(query);
  if (!q) return true;
  return recipeIngredientHaystack(recipe).some((text) => normalize(text).includes(q));
}

const chipBase =
  "rounded-full border px-4 py-2 text-xs font-medium transition duration-200 sm:text-sm";
const chipInactive =
  "border-stone-200/90 bg-white/80 text-stone-600 shadow-sm shadow-stone-900/5 hover:border-orange-200 hover:bg-white hover:text-stone-900";
const chipActive = "border-transparent bg-stone-900 text-white shadow-md shadow-stone-900/15";

export default function RecipeFinder() {
  const kitchen = useKitchenStorage();
  const [query, setQuery] = useState("");
  const [moodId, setMoodId] = useState(null);
  const [savedOnly, setSavedOnly] = useState(false);

  const filtered = useMemo(() => {
    return RECIPES.filter((r) => {
      const moodOk = moodId ? r.mood === moodId : true;
      const ingOk = matchesIngredient(query, r);
      const saveOk = savedOnly ? kitchen.savedIds.includes(r.id) : true;
      return moodOk && ingOk && saveOk;
    });
  }, [query, moodId, savedOnly, kitchen.savedIds]);

  const savedCount = kitchen.savedIds.length;

  return (
    <div id="finder" className="mx-auto max-w-5xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-orange-600/80">
          Recipe × Mood
        </p>
        <HandwrittenTitle className="mt-4 text-stone-800">
          材料と気分で、今夜の一皿を決める
        </HandwrittenTitle>
        <p className="mt-4 text-pretty text-sm leading-relaxed text-stone-600 sm:text-base">
          タイトルを開くと手順と代替案をじっくり読めます。保存やみんなの投稿は、カードを広げてのぞいてみてください。
        </p>
      </div>

      <p
        id="saved"
        className="mx-auto mt-10 max-w-xl scroll-mt-28 text-center text-sm text-stone-500"
        tabIndex={-1}
      >
        保存したレシピ{" "}
        <span className="font-semibold tabular-nums text-stone-800">
          {kitchen.ready ? savedCount : "…"}
        </span>{" "}
        件
      </p>

      <div className="mx-auto mt-8 max-w-xl">
        <label htmlFor="ingredient" className="sr-only">
          材料で検索
        </label>
        <input
          id="ingredient"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="冷蔵庫の材料で検索（例: 卵、豆腐）"
          className="w-full rounded-2xl border border-stone-200/90 bg-white/90 px-4 py-3.5 text-sm text-stone-900 shadow-lg shadow-orange-950/5 outline-none transition placeholder:text-stone-400 focus:border-orange-300/80 focus:ring-4 focus:ring-orange-200/40"
        />
      </div>

      <div id="moods" className="mx-auto mt-10 max-w-3xl">
        <p className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-400">
          気分を選ぶ
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => setMoodId(null)}
            className={`${chipBase} ${moodId === null ? chipActive : chipInactive}`}
          >
            すべて
          </button>
          {MOODS.map((m) => (
            <button
              key={m.id}
              type="button"
              title={m.hint}
              onClick={() => setMoodId(m.id === moodId ? null : m.id)}
              className={`${chipBase} ${moodId === m.id ? chipActive : chipInactive}`}
            >
              {m.label}
            </button>
          ))}
        </div>
        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={() => setSavedOnly((v) => !v)}
            className={`${chipBase} ${
              savedOnly
                ? "border-rose-200 bg-rose-50 text-rose-800 shadow-inner shadow-rose-900/5 ring-1 ring-rose-200/80"
                : chipInactive
            }`}
          >
            {savedOnly ? "★ 保存済みのみ表示中" : "☆ 保存済みだけ見る"}
          </button>
        </div>
      </div>

      <p className="mt-12 text-center text-sm font-medium text-stone-500">
        <span className="tabular-nums text-stone-800">{filtered.length}</span> 件のレシピ
      </p>

      <ul className="mx-auto mt-6 grid max-w-5xl gap-5 sm:grid-cols-2 sm:gap-6">
        {filtered.map((r) => {
          const moodLabel = MOODS.find((m) => m.id === r.mood)?.label ?? r.mood;
          return (
            <RecipeCard
              key={r.id}
              recipe={r}
              moodLabel={moodLabel}
              saved={kitchen.isSaved(r.id)}
              onToggleSave={kitchen.toggleSave}
              logs={kitchen.logs}
              onAddLog={kitchen.addCookLog}
            />
          );
        })}
      </ul>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-sm text-stone-500">
          条件に合うレシピがありません。材料の表記を変えるか、気分・保存フィルタを調整してみてください。
        </p>
      )}
    </div>
  );
}
