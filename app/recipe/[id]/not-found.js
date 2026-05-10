import Link from "next/link";

export default function RecipeNotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center sm:py-28">
      <h1 className="text-2xl font-semibold text-stone-900">レシピが見つかりません</h1>
      <p className="mt-3 text-sm leading-relaxed text-stone-600">
        URL をご確認のうえ、一覧から選び直してください。
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex rounded-full bg-stone-900 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-stone-900/20 transition hover:bg-stone-800"
      >
        一覧へ戻る
      </Link>
    </div>
  );
}
