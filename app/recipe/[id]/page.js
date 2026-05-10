import { notFound } from "next/navigation";
import { getRecipeById, MOODS, RECIPES } from "@/lib/recipes";
import RecipeDetailClient from "@/components/RecipeDetailClient";

export function generateStaticParams() {
  return RECIPES.map((r) => ({ id: r.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const recipe = getRecipeById(id);
  if (!recipe) return { title: "レシピが見つかりません" };
  return { title: `${recipe.title} — Mood Kitchen` };
}

export default async function RecipePage({ params }) {
  const { id } = await params;
  const recipe = getRecipeById(id);
  if (!recipe) notFound();

  const moodLabel = MOODS.find((m) => m.id === recipe.mood)?.label ?? recipe.mood;

  return <RecipeDetailClient recipe={recipe} moodLabel={moodLabel} />;
}
