
import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import AdminDashboard from './components/AdminDashboard';
import { Product } from './types';
import { INITIAL_PRODUCTS } from './constants';

const App: React.FC = () => {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);

  // Initialize data from local storage or constants
  useEffect(() => {
    const savedProducts = localStorage.getItem('dimsum_products');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(INITIAL_PRODUCTS);
      localStorage.setItem('dimsum_products', JSON.stringify(INITIAL_PRODUCTS));
    }
  }, []);

  const handleUpdateProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem('dimsum_products', JSON.stringify(newProducts));
  };

  return (
    <div className="relative min-h-screen">
      {/* Landing Page selalu dirender */}
      <LandingPage 
        products={products} 
        onNavigateAdmin={() => setIsAdminOpen(true)} 
      />

      {/* Admin Dashboard sebagai Overlay */}
      {isAdminOpen && (
        <div className="fixed inset-0 z-[100] animate-in slide-in-from-bottom duration-500">
          <AdminDashboard 
            products={products} 
            onUpdateProducts={handleUpdateProducts}
            onNavigateHome={() => setIsAdminOpen(false)} 
          />
        </div>
      )}
    </div>
  );
};

export default App;
