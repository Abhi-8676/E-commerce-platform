import React from 'react';
import { Star } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function ProductCard({ product, onClick }) {
  const { addToCart } = useCart();
  const finalPrice = product.price * (1 - product.discount / 100);

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    try {
      await addToCart(product);
      alert(`${product.name} added to cart!`);
    } catch (error) {
      alert('Error adding to cart');
    }
  };

  return (
    <div 
      onClick={onClick} 
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="w-full h-full object-cover" 
        />
        {product.discount > 0 && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
            {product.discount}% OFF
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-2 line-clamp-2">{product.description}</p>
        <div className="flex items-center mb-2">
          <Star className="h-4 w-4 text-yellow-400 fill-current" />
          <span className="ml-1 text-sm">{product.rating} ({product.reviewCount})</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xl font-bold text-emerald-600">
              ₹{finalPrice.toFixed(2)}
            </span>
            {product.discount > 0 && (
              <span className="ml-2 text-sm text-gray-500 line-through">
                ₹{product.price}
              </span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
