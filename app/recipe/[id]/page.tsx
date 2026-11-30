
import { notFound } from "next/navigation";
import { recipes, getRecipe } from "../../data/recipes";
export function generateStaticParams() {
  return recipes.map((recipe) => ({
    id: recipe.id,
  }));
}
export default async function RecipePage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;

  const recipe = getRecipe(id);

  if (!recipe) {
    notFound();
  }

  return (
    <main>
      <h1>{recipe.title}</h1>

      <h2>Ingredients</h2>

      <ul>
        {recipe.ingredients.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2>Cooking Steps</h2>

      <ol>
        {recipe.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </main>
  );
}
