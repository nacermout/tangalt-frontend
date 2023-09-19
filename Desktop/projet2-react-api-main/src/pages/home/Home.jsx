import React from 'react';
import { useQuery } from 'react-query';
import { useNavigate } from 'react-router-dom';
import { fetchCategories } from '../../services/serviceCategory';

const Home = () => {
  const { data: categories, isLoading, isError } = useQuery('categories', fetchCategories);
  const navigate = useNavigate();

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error fetching data</div>;

  return (
    <div className="container mx-auto my-5">
      <h2 className='bg-red-500 px-8 py-4 text-white text-3xl mb-4 uppercase text-center font-bold'>CHOISIR PARMI CES CATÉGORIES</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {categories.map((category) => (
          <div
            key={category.idCategory}
            className="border p-4  gap-4 shadow-md flex flex-col justify-center items-center  hover:text-red-600 hover:bg-red-200 transition duration-300"
          >
            <h3 className="text-lg justify top-0 left-0 bg-red-200 text-black px-2 py-1 font-bold hover:text-red-600 ">
              {category.strCategory.split(' ').map((word, index) => (
                <span
                  key={index}
                  className="  inline-block mx-12"
                >
                  {word}
                </span>
              ))}
            </h3>
            <button
              onClick={() => navigate(`/category/${category.strCategory}`)}
              className="w-full h-auto flex justify-center items-center"
            >
              <img
                src={category.strCategoryThumb}
                alt={category.strCategory}
                className="max-w-full max-h-full object-contain"
              />
              
            </button>
            
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
