import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query'; 
import Navbar from './components/header/Navbar';
import Footer from './components/footer/Footer';
import Home from './pages/home/Home';
import Category from './pages/category/Category';
import Recipe from './pages/recipe/Recipe';




const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div>
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/category" element={<Category />} />
            <Route path="/category/:categoryId" element={<Category />} />
            <Route path="/recipe/:id" element={<Recipe />} />
        
           
          </Routes>
          <Footer />
        </Router>
      </div>
    </QueryClientProvider>
  );
}

export default App;
