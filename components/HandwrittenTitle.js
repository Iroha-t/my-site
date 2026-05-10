/**
 * タイトル用（丸ゴシックで視認性を確保）
 */
const sizeClasses = {
  hero: {
    text: "text-2xl font-semibold leading-snug tracking-tight sm:text-4xl sm:font-bold sm:leading-tight",
  },
  page: {
    text: "text-2xl font-semibold leading-snug tracking-tight sm:text-3xl sm:font-bold",
  },
  logo: {
    text: "text-base font-semibold tracking-tight sm:text-lg sm:font-bold",
  },
};

export default function HandwrittenTitle({ children, as: Tag = "h1", size = "hero", className = "" }) {
  const s = sizeClasses[size] ?? sizeClasses.hero;

  return (
    <Tag
      className={`font-title flex flex-wrap items-center justify-center text-balance text-center text-stone-900 ${s.text} ${className}`}
    >
      {children}
    </Tag>
  );
}
