import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import HomePage from './pages/Home';
import ProductsPage from './pages/Products';
import CartPage from './pages/Cart';
import CheckoutPage from './pages/Checkout';
import OrdersPage from './pages/Orders';
import LoginPage from './pages/Login';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState(null);

  const handlePageChange = (page, productId = null) => {
    setCurrentPage(page);
    setSelectedProductId(productId);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onPageChange={handlePageChange} currentPage={currentPage} />
      
      {currentPage === 'home' && <HomePage onPageChange={handlePageChange} />}
      {currentPage === 'products' && <ProductsPage onPageChange={handlePageChange} />}
      {currentPage === 'cart' && <CartPage onPageChange={handlePageChange} />}
      {currentPage === 'checkout' && <CheckoutPage onPageChange={handlePageChange} />}
      {currentPage === 'orders' && <OrdersPage />}
      {currentPage === 'login' && <LoginPage onPageChange={handlePageChange} />}

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}