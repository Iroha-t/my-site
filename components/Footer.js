export default function Footer() {
  return (
    <footer className="mt-auto border-t border-stone-200/70 bg-white/40 py-10 text-center text-xs text-stone-500 backdrop-blur-sm">
      <p className="mx-auto max-w-lg leading-relaxed">
        デモ用の架空レシピです。「Shorts」「動画」は YouTube 検索へ飛びます。保存と自分の投稿はブラウザの
        localStorage に保存されます。
      </p>
      <p className="mt-3 font-medium text-stone-400">© {new Date().getFullYear()} Mood Kitchen</p>
    </footer>
  );
}
