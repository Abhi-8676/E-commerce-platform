import React, { useState } from 'react';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

export default function Navbar({ onPageChange, currentPage }) {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <div 
              className="text-2xl font-bold text-emerald-600 cursor-pointer" 
              onClick={() => onPageChange('home')}
            >
              LocalStore
            </div>
            <div className="hidden md:flex space-x-6">
              <button 
                onClick={() => onPageChange('home')} 
                className={`${currentPage === 'home' ? 'text-emerald-600' : 'text-gray-700'} hover:text-emerald-600`}
              >
                Home
              </button>
              <button 
                onClick={() => onPageChange('products')} 
                className={`${currentPage === 'products' ? 'text-emerald-600' : 'text-gray-700'} hover:text-emerald-600`}
              >
                Products
              </button>
              <button 
                onClick={() => onPageChange('orders')} 
                className={`${currentPage === 'orders' ? 'text-emerald-600' : 'text-gray-700'} hover:text-emerald-600`}
              >
                Orders
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={() => onPageChange('cart')} 
              className="relative p-2 hover:bg-gray-100 rounded-full"
            >
              <ShoppingCart className="h-6 w-6" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>

            {user ? (
              <div className="flex items-center space-x-2">
                <span className="hidden md:block text-sm">{user.name}</span>
                <button 
                  onClick={logout} 
                  className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button 
                onClick={() => onPageChange('login')} 
                className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
              >
                Login
              </button>
            )}

            <button 
              onClick={() => setMobileMenu(!mobileMenu)} 
              className="md:hidden p-2"
            >
              {mobileMenu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenu && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-2 space-y-2">
            <button 
              onClick={() => { onPageChange('home'); setMobileMenu(false); }} 
              className="block w-full text-left py-2"
            >
              Home
            </button>
            <button 
              onClick={() => { onPageChange('products'); setMobileMenu(false); }} 
              className="block w-full text-left py-2"
            >
              Products
            </button>
            <button 
              onClick={() => { onPageChange('orders'); setMobileMenu(false); }} 
              className="block w-full text-left py-2"
            >
              Orders
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
