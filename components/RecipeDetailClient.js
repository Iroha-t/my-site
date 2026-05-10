"use client";

import Link from "next/link";
import Image from "next/image";
import HandwrittenTitle from "@/components/HandwrittenTitle";
import { useKitchenStorage } from "@/hooks/useKitchenStorage";
import { shortsSearchUrl, videoSearchUrl } from "@/lib/recipes";

export default function RecipeDetailClient({ recipe, moodLabel }) {
  const kitchen = useKitchenStorage();
  const saved = kitchen.isSaved(recipe.id);

  return (
    <article className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-xs">
        <Link
          href="/"
          className="inline-flex items-center gap-1 font-medium text-orange-700 underline-offset-4 hover:text-orange-800 hover:underline"
        >
          <span aria-hidden>←</span> 一覧へ
        </Link>
      </p>

      <header className="mt-8 border-b border-stone-200/90 pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-orange-900/90">
            {moodLabel}
          </span>
          <span className="text-xs font-medium text-stone-500">目安 {recipe.minutes} 分</span>
        </div>
        {recipe.imageUrl ? (
          <div className="relative mt-6 aspect-[2/1] w-full overflow-hidden rounded-2xl bg-stone-100 shadow-inner ring-1 ring-stone-200/80">
            <Image
              src={recipe.imageUrl}
              alt={`${recipe.title}の完成イメージ`}
              fill
              className="object-cover"
              sizes="(max-width: 672px) 100vw, 42rem"
              priority
            />
            <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-900/50 to-transparent px-4 py-8 pt-16 text-center text-xs font-medium text-white/95">
              完成イメージ（イメージ写真）
            </span>
          </div>
        ) : null}
        <HandwrittenTitle as="h1" size="page" className="mt-6 justify-start text-left text-stone-800">
          {recipe.title}
        </HandwrittenTitle>
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => kitchen.toggleSave(recipe.id)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              saved
                ? "border-rose-200 bg-rose-50 text-rose-800 shadow-inner"
                : "border-stone-200 bg-white text-stone-700 shadow-sm hover:border-stone-300 hover:bg-stone-50"
            }`}
          >
            {saved ? "★ 保存済み" : "☆ このレシピを保存"}
          </button>
          <a
            href={shortsSearchUrl(recipe.title)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-amber-200 bg-gradient-to-b from-amber-50 to-amber-100/90 px-4 py-2 text-sm font-semibold text-amber-900 shadow-sm transition hover:border-amber-300 hover:shadow"
          >
            Shorts で探す
          </a>
          <a
            href={videoSearchUrl(recipe.title)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-stone-700 shadow-sm transition hover:bg-stone-50"
          >
            動画で探す
          </a>
        </div>
      </header>

      <section className="mt-10">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-400">材料と代替案</h2>
        <p className="mt-2 text-sm leading-relaxed text-stone-600">
          足りないものがあっても、近いもので続行できるよう代替の目安を載せています。
        </p>
        <ul className="mt-5 space-y-3">
          {(recipe.ingredients ?? []).map((name) => {
            const swaps = recipe.swapsByIngredient?.[name];
            return (
              <li
                key={name}
                className="rounded-2xl border border-stone-200/80 bg-white/90 px-5 py-4 shadow-sm backdrop-blur-sm"
              >
                <p className="font-semibold text-stone-900">{name}</p>
                {swaps?.length ? (
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">
                    <span className="font-medium text-stone-400">なくても・代わりに：</span>
                    {swaps.join(" / ")}
                  </p>
                ) : (
                  <p className="mt-2 text-sm text-stone-500">
                    定番のまま。省略する場合は分量を詰めてください。
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-400">手順（文字）</h2>
        <ol className="mt-5 list-decimal space-y-5 pl-5 text-sm leading-relaxed text-stone-700 marker:font-semibold marker:text-orange-400">
          {(recipe.steps ?? []).map((text, i) => (
            <li key={i} className="pl-2">
              {text}
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
