"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import RecipePhoto from "@/components/RecipePhoto";
import { shortsSearchUrl, videoSearchUrl } from "@/lib/recipes";
import { averageRating, postsForRecipe } from "@/lib/communityPosts";
import StarDisplay from "@/components/StarDisplay";

const fieldClass =
  "mt-1 w-full rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-orange-300 focus:ring-4 focus:ring-orange-100";

export default function RecipeCard({ recipe, moodLabel, saved, onToggleSave, logs, onAddLog }) {
  const [open, setOpen] = useState(false);
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState(4);
  const [failureStory, setFailureStory] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [formError, setFormError] = useState("");

  const posts = useMemo(() => postsForRecipe(recipe.id, logs), [recipe.id, logs]);
  const avg = averageRating(posts);

  function handleSubmit(e) {
    if (e && typeof e.preventDefault === "function") e.preventDefault();
    setFormError("");
    if (!author.trim()) {
      setFormError("ニックネームを入力してください。");
      return;
    }
    onAddLog({
      recipeId: recipe.id,
      author,
      rating,
      failureStory,
      photoUrl,
    });
    setFailureStory("");
    setPhotoUrl("");
  }

  return (
    <li className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white/75 shadow-md shadow-stone-900/[0.04] backdrop-blur-md transition duration-300 hover:border-orange-200/60 hover:shadow-lg hover:shadow-orange-950/[0.06]">
      <RecipePhoto recipe={recipe} href={`/recipe/${recipe.id}`} priority={false} />
      <div className="flex flex-col p-5 pt-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-orange-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-orange-900/90">
              {moodLabel}
            </span>
            {avg != null && (
              <span className="flex items-center gap-1 text-xs text-stone-500">
                <StarDisplay value={avg} />
                <span className="tabular-nums font-medium text-stone-700">{avg}</span>
                <span className="text-stone-400">({posts.length})</span>
              </span>
            )}
          </div>
          <h2 className="mt-2.5 text-lg font-semibold leading-snug text-stone-900 sm:text-xl">
            <Link
              href={`/recipe/${recipe.id}`}
              className="rounded-sm underline-offset-4 transition hover:text-orange-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
            >
              {recipe.title}
            </Link>
          </h2>
          <p className="mt-1 text-xs font-medium text-stone-500">目安 {recipe.minutes} 分</p>
          <p className="mt-2">
            <Link
              href={`/recipe/${recipe.id}`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600 underline-offset-2 transition hover:text-orange-700 hover:underline"
            >
              手順・代替案を詳しく見る
              <span aria-hidden className="transition group-hover:translate-x-0.5">
                →
              </span>
            </Link>
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-2">
          <button
            type="button"
            onClick={() => onToggleSave(recipe.id)}
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              saved
                ? "border-rose-200 bg-rose-50 text-rose-800 shadow-inner shadow-rose-900/5"
                : "border-stone-200 bg-white text-stone-600 shadow-sm hover:border-stone-300 hover:bg-stone-50"
            }`}
            aria-pressed={saved}
          >
            {saved ? "★ 保存済み" : "☆ 保存"}
          </button>
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center">
            <a
              href={shortsSearchUrl(recipe.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-amber-200 bg-gradient-to-b from-amber-50 to-amber-100/90 px-3 py-1.5 text-center text-xs font-semibold text-amber-900 shadow-sm transition hover:border-amber-300 hover:shadow"
            >
              Shorts
            </a>
            <a
              href={videoSearchUrl(recipe.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-stone-200 bg-white px-3 py-1.5 text-center text-xs font-semibold text-stone-700 shadow-sm transition hover:border-stone-300 hover:bg-stone-50"
            >
              動画
            </a>
          </div>
        </div>
      </div>

      <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-stone-400">材料</p>
      <p className="mt-1 text-sm leading-relaxed text-stone-700">{recipe.ingredients.join(" · ")}</p>

      <div className="mt-5 border-t border-stone-100 pt-4">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between rounded-xl border border-stone-100 bg-stone-50/80 px-4 py-3 text-left text-sm font-medium text-stone-800 transition hover:border-orange-200/80 hover:bg-white"
          aria-expanded={open}
        >
          <span>みんなの投稿（写真・失敗談・評価）</span>
          <span className="text-xs text-stone-400">{open ? "閉じる" : "開く"}</span>
        </button>

        {open && (
          <div className="mt-4 space-y-4">
            {posts.length === 0 ? (
              <p className="rounded-xl bg-stone-50/90 py-6 text-center text-xs text-stone-500">
                まだ投稿がありません。下のフォームから最初の記録をのこせます。
              </p>
            ) : (
              <ul className="space-y-3">
                {posts.map((p) => {
                  const isSample = String(p.id).startsWith("c-");
                  return (
                    <li
                      key={p.id}
                      className="overflow-hidden rounded-xl border border-stone-200/80 bg-white p-3 shadow-sm"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                        {p.photoUrl ? (
                          <img
                            src={p.photoUrl}
                            alt=""
                            className="h-36 w-full rounded-lg object-cover ring-1 ring-stone-100 sm:h-28 sm:w-40"
                            loading="lazy"
                          />
                        ) : (
                          <div className="flex h-28 w-full items-center justify-center rounded-lg border border-dashed border-stone-200 bg-stone-50 text-xs text-stone-400 sm:w-40">
                            写真なし
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <StarDisplay value={p.rating} />
                            <span className="text-xs text-stone-400">{p.at?.slice?.(0, 10) ?? ""}</span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                isSample
                                  ? "bg-stone-100 text-stone-500"
                                  : "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-100"
                              }`}
                            >
                              {isSample ? "サンプル" : "この端末"}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm font-semibold text-stone-900">{p.author}</p>
                          <p className="mt-1 text-sm leading-relaxed text-stone-600">
                            {p.failureStory ? (
                              <>
                                <span className="text-stone-400">失敗談・メモ：</span>
                                {p.failureStory}
                              </>
                            ) : (
                              <span className="text-stone-400">失敗談なし（うまくいったようです）</span>
                            )}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-stone-200/90 bg-gradient-to-b from-white to-stone-50/80 p-4 shadow-inner shadow-stone-900/5"
            >
              <p className="text-xs font-semibold text-stone-800">このレシピを作った記録をのこす</p>
              <p className="mt-1 text-[11px] leading-relaxed text-stone-500">
                この端末のブラウザに保存されます（他の人とは共有されません）。
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="block text-xs font-medium text-stone-600">
                  ニックネーム
                  <input
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className={fieldClass}
                    maxLength={24}
                    autoComplete="nickname"
                  />
                </label>
                <label className="block text-xs font-medium text-stone-600">
                  評価（1〜5）
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className={fieldClass}
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} — {n >= 4 ? "おいしかった" : n === 3 ? "ふつう" : "がんばろう"}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="mt-3 block text-xs font-medium text-stone-600">
                失敗談・メモ（任意）
                <textarea
                  value={failureStory}
                  onChange={(e) => setFailureStory(e.target.value)}
                  rows={2}
                  className={fieldClass}
                  maxLength={400}
                  placeholder="例: 塩を振りすぎた、火が通らなかった…"
                />
              </label>
              <label className="mt-3 block text-xs font-medium text-stone-600">
                写真の URL（任意）
                <input
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                  className={fieldClass}
                  placeholder="https://… にアップした画像の直リンク"
                  maxLength={500}
                />
              </label>
              {formError && <p className="mt-2 text-xs font-medium text-rose-600">{formError}</p>}
              <button
                type="submit"
                className="mt-4 w-full rounded-xl bg-stone-900 py-2.5 text-sm font-semibold text-white shadow-md shadow-stone-900/20 transition hover:bg-stone-800 sm:w-auto sm:px-8"
              >
                投稿を保存
              </button>
            </form>
          </div>
        )}
      </div>
      </div>
    </li>
  );
}
