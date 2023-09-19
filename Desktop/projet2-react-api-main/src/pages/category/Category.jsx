import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from 'react-query';

const Category = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();

  const { data: recipes, isLoading, isError } = useQuery(['categoryRecipes', categoryId], async () => {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryId}`);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();
    return data.meals || [];
  });

  const handleSeeAllRecipes = () => {
    navigate('/');
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className='font-[Junge] font-[700] bg-red-500 px-8 py-4 text-white text-3xl mb-4 uppercase text-center'>
        Recettes de la catégorie : <span className='font-[Roboto Condensed] text-black'>{categoryId}</span>
      </h2>

      <button
        className="bg-red-500 px-4 py-2 text-white font-semibold item-center hover:bg-red-300 hover:text-black hover:italic transition duration-300 mb-5"
        onClick={handleSeeAllRecipes}
      >
        Retour 
      </button>
      
      {isLoading && <p>Loading...</p>}

      {isError && <p>Error fetching data.</p>}

      {recipes && recipes.length > 0 && (
        <ul className='grid grid-cols-3 gap-4'>
          {recipes.map((recipe) => (
            <li
              key={recipe.idMeal}
              className='bg-red-200 p-4 hover:bg-red-500 hover:text-white transition duration-300'
            >
           
              <h4 className='font-[Roboto Condensed] text-start text-lg font-[500] '>
                <button onClick={() => navigate( `/recipe/${recipe.idMeal}`)}>
                  {recipe.strMeal}
                </button>
              </h4>
            </li>
          ))}
        </ul>
        
      )}

      {recipes && recipes.length === 0 && (
        <p>Aucune recette trouvée pour cette catégorie.</p>
      )}
    </div>
  );
};

export default Category;
