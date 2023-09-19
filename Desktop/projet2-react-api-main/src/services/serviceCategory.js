
export async function fetchRecipesByCategory(category) {
  const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);

  if (!response.ok) {
    throw new Error('Erreur lors de la récupération des recettes par catégorie');
  }

  const data = await response.json();
  return data.meals;
}

export async function fetchCategories() {
  const response = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php');

  if (!response.ok) {
    throw new Error('Erreur lors de la récupération des catégories');
  }

  const data = await response.json();
  return data.categories;
}

