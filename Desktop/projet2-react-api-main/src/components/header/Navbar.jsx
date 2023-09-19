import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-red-600">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div>
            
            <a href="/" className="text-3xl font-bold text-white">The Meal DB</a>

          </div>
          <div className="hidden sm:flex space-x-4">
            
          </div>
          <div className="sm:hidden">
            <button
              onClick={toggleNavbar}
              className="text-white hover:text-red-300 focus:outline-none"
            >
              <svg
                className="h-6 w-6 fill-current"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                {isOpen ? (
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M19 13H5v-2h14v2z"
                  />
                ) : (
                  <>
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M3 5h18v2H3V5zm0 6h18v2H3v-2zm0 6h18v2H3v-2z"
                    />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="sm:hidden bg-red-600">
          <a href="/" className="block py-2 px-4 text-white hover:text-red-300">Home</a>
          <a href="/category" className="block py-2 px-4 text-white hover:text-red-300">Category</a>
          <a href="/recipe" className="block py-2 px-4 text-white hover:text-red-300">Recipe</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
