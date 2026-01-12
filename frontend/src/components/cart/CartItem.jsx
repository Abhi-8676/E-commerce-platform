import React from 'react';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();
  const finalPrice = item.price * (1 - item.discount / 100);

  return (
    <div className="bg-white p-4 rounded-lg shadow-md flex gap-4">
      <img 
        src={item.images[0]} 
        alt={item.name} 
        className="w-24 h-24 object-cover rounded" 
      />
      <div className="flex-1">
        <h3 className="font-semibold text-lg">{item.name}</h3>
        <p className="text-emerald-600 font-bold">₹{finalPrice.toFixed(2)}</p>
        <div className="flex items-center gap-3 mt-2">
          <button 
            onClick={() => updateQuantity(item._id, Math.max(1, item.quantity - 1))} 
            className="p-1 bg-gray-200 rounded hover:bg-gray-300"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="font-semibold">{item.quantity}</span>
          <button 
            onClick={() => updateQuantity(item._id, item.quantity + 1)} 
            className="p-1 bg-gray-200 rounded hover:bg-gray-300"
          >
            <Plus className="h-4 w-4" />
          </button>
          <button 
            onClick={() => removeFromCart(item._id)} 
            className="ml-auto text-red-500 hover:text-red-700"
          >
            <Trash2 className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}