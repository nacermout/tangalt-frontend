export async function fetchRecipeDetails(id) {
  const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);

  if (!response.ok) {
    throw new Error('Erreur lors de la récupération des détails de la recette');
  }

  const data = await response.json();
  return data.meals[0];
}

