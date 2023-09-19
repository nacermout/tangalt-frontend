import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const Recipe = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    // Placez ici votre logique de récupération des détails de la recette en utilisant l'ID
    // Par exemple, vous pouvez utiliser une requête fetch pour obtenir les détails de la recette
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((data) => {
        const recipeData = data.meals && data.meals[0];
        if (recipeData) {
          setRecipe(recipeData);
        } else {
          throw new Error('Recipe not found');
        }
      })
      .catch((err) => {
        setError(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  const handleGoBack = () => {
    // Gérez le cas où la recette n'est pas trouvée, par exemple en redirigeant vers la page d'accueil
    if (error) {
      navigate('/');
    } else {
      // Utilisez navigate pour revenir à la page de la catégorie
      navigate(`/category/${recipe.strCategory}`);
    }
  };

  return (
    <div className="container mx-auto p-4">
      {loading && <p>Chargement...</p>}
      {error && <p>Une erreur s'est produite lors de la récupération des détails de la recette.</p>}
      {recipe && (
        <div className="w-full h-1/2">
          <div className="mb-2">
            <button onClick={handleGoBack} className="bg-red-500 px-4 py-2 text-white font-semibold item-center hover:bg-red-300 hover:text-black     hover:italic transition duration-300">
              Retour à la catégorie
            </button>
          </div>
          <div className="col-span-2 bg-red-500 px-2 py-4 text-center uppercase text-white font-bold text-3xl">
            <h3 >{recipe.strMeal}</h3>
          </div>
          <div className="w-full h-1/2">
          <div className="bg-red-300 text-center text-white font-bold py-2 px-4">
       <h3 className='font-bold text-black'>Catégorie : <span className='italic text-white'>{recipe.strCategory}</span> </h3> 
      </div>
            
            <img src={recipe.strMealThumb} alt={recipe.strMeal} className="w-full  object-fit" />
          </div>
          <div className="col-span-3">

            <h2 className='text-justify font-bold text-black p-2 mt-2 mb-3 bg-red-200'>Instructions :</h2>  <p className='text-justify prose'>{recipe.strInstructions}</p>
            <h2 className='font-bold text-black p-2 mt-2 mb-3 bg-red-200'>Ingrédients :</h2>
            <ul className="list-disc m-6">
              {Array.from({ length: 20 }, (_, i) => i + 1).map((i) => {
                const ingredientKey = `strIngredient${i}`;
                const measureKey = `strMeasure${i}`;
                if (recipe[ingredientKey]) {
                  return (
                    <li key={ingredientKey}>
                    <span className='font-bold'>{recipe[ingredientKey]} </span>: <span className='text-red-500 p-3 font-bold italic '>{recipe[measureKey]} </span> 
                    </li>
                  );
                }
                return null;
              })}
            </ul>
          </div>
          <div className="col-span-2">
            <button onClick={handleGoBack} className="bg-red-500 px-4 py-2 text-white font-semibold item-center hover:bg-red-300 hover:text-black     hover:italic transition duration-300">
              Retour à la catégorie
            </button>
          </div>
        </div>
      )} 
    </div>
  );
};

export default Recipe;
