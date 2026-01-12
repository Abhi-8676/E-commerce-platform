import React from 'react';
import ProductCard from '../components/product/ProductCard';
import { productService } from '../services/productService';

export default function HomePage({ onPageChange }) {
  const [featuredProducts, setFeaturedProducts] = React.useState([]);

  React.useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const products = await productService.getAll();
    setFeaturedProducts(products.slice(0, 3));
  };

  return (
    <div>
      <div className="bg-linear-to-r from-emerald-500 to-teal-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Welcome to LocalStore</h1>
          <p className="text-xl mb-8">
            Fresh products from your neighborhood, delivered to your doorstep
          </p>
          <button 
            onClick={() => onPageChange('products')} 
            className="bg-white text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Shop Now
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8">Featured Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProducts.map(product => (
            <ProductCard 
              key={product._id} 
              product={product} 
              onClick={() => onPageChange('product', product._id)} 
            />
          ))}
        </div>
      </div>

      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Fruits', 'Vegetables', 'Dairy', 'Bakery'].map(cat => (
              <div 
                key={cat} 
                className="bg-white p-6 rounded-lg text-center hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => onPageChange('products')}
              >
                <h3 className="font-semibold text-lg">{cat}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}