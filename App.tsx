
import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import AdminDashboard from './components/AdminDashboard';
import { Product, CartItem } from './types';
import { INITIAL_PRODUCTS } from './constants';

const App: React.FC = () => {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);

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

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === product.id);
      if (existing) {
        return prevCart.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prevCart => prevCart.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const clearCart = () => setCart([]);

  return (
    <div className="relative min-h-screen">
      {/* Landing Page selalu dirender */}
      <LandingPage 
        products={products} 
        cart={cart}
        onAddToCart={addToCart}
        onUpdateQuantity={updateQuantity}
        onClearCart={clearCart}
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
