import Link from "next/link";
import HandwrittenTitle from "@/components/HandwrittenTitle";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-white/70 shadow-sm shadow-stone-900/5 backdrop-blur-xl">
      <div className="mx-auto flex h-[3.25rem] max-w-5xl items-center justify-between px-4 sm:h-14 sm:px-6">
        <Link href="/" className="min-w-0 shrink text-stone-800 transition hover:text-orange-700">
          <HandwrittenTitle as="span" size="logo" className="justify-start text-left">
            Mood Kitchen
          </HandwrittenTitle>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          <a
            href="/#finder"
            className="rounded-full px-3 py-1.5 text-xs font-medium text-stone-600 transition hover:bg-white/80 hover:text-stone-900 sm:text-sm"
          >
            さがす
          </a>
          <a
            href="/#moods"
            className="rounded-full px-3 py-1.5 text-xs font-medium text-stone-600 transition hover:bg-white/80 hover:text-stone-900 sm:text-sm"
          >
            気分
          </a>
          <a
            href="/#saved"
            className="rounded-full px-3 py-1.5 text-xs font-medium text-stone-600 transition hover:bg-white/80 hover:text-stone-900 sm:text-sm"
          >
            保存
          </a>
        </nav>
      </div>
    </header>
  );
}
