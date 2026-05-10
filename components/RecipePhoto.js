import Image from "next/image";
import Link from "next/link";

export default function RecipePhoto({
  recipe,
  priority = false,
  sizes = "(max-width: 640px) 100vw, 50vw",
  className = "",
  href,
}) {
  const url = recipe?.imageUrl;
  if (!url) return null;

  const inner = (
    <div className={`relative aspect-[5/3] w-full overflow-hidden bg-stone-100 ${className}`}>
      <Image
        src={url}
        alt={`${recipe.title}の完成イメージ`}
        fill
        className="object-cover transition duration-500 group-hover:scale-[1.03]"
        sizes={sizes}
        priority={priority}
      />
      <span className="pointer-events-none absolute bottom-2 left-2 rounded-full bg-stone-900/45 px-2 py-0.5 text-[10px] font-medium text-white/95 backdrop-blur-[2px]">
        完成イメージ
      </span>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="group block ring-0">
        {inner}
      </Link>
    );
  }

  return inner;
}
