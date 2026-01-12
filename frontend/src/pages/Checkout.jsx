import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { orderService } from '../services/orderService';

export default function CheckoutPage({ onPageChange }) {
  const { cart, total, clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: '', 
    phone: '', 
    email: '', 
    address: '', 
    city: '', 
    pincode: '', 
    paymentMethod: 'cod'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const order = await orderService.create({
        items: cart,
        total,
        shippingAddress: formData,
        paymentMethod: formData.paymentMethod
      });
      clearCart();
      alert('Order placed successfully! Order ID: ' + order.orderId);
      onPageChange('orders');
    } catch (error) {
      alert('Error placing order');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-semibold text-xl mb-4">Shipping Information</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <input 
              required 
              type="text" 
              placeholder="Full Name" 
              value={formData.name} 
              onChange={(e) => setFormData({...formData, name: e.target.value})} 
              className="px-4 py-2 border rounded-lg" 
            />
            <input 
              required 
              type="tel" 
              placeholder="Phone" 
              value={formData.phone} 
              onChange={(e) => setFormData({...formData, phone: e.target.value})} 
              className="px-4 py-2 border rounded-lg" 
            />
            <input 
              required 
              type="email" 
              placeholder="Email" 
              value={formData.email} 
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
              className="px-4 py-2 border rounded-lg md:col-span-2" 
            />
            <input 
              required 
              type="text" 
              placeholder="Address" 
              value={formData.address} 
              onChange={(e) => setFormData({...formData, address: e.target.value})} 
              className="px-4 py-2 border rounded-lg md:col-span-2" 
            />
            <input 
              required 
              type="text" 
              placeholder="City" 
              value={formData.city} 
              onChange={(e) => setFormData({...formData, city: e.target.value})} 
              className="px-4 py-2 border rounded-lg" 
            />
            <input 
              required 
              type="text" 
              placeholder="Pincode" 
              value={formData.pincode} 
              onChange={(e) => setFormData({...formData, pincode: e.target.value})} 
              className="px-4 py-2 border rounded-lg" 
            />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-semibold text-xl mb-4">Payment Method</h3>
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input 
                type="radio" 
                name="payment" 
                value="cod" 
                checked={formData.paymentMethod === 'cod'} 
                onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})} 
              />
              <span>Cash on Delivery</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input 
                type="radio" 
                name="payment" 
                value="card" 
                checked={formData.paymentMethod === 'card'} 
                onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})} 
              />
              <span>Credit/Debit Card</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input 
                type="radio" 
                name="payment" 
                value="upi" 
                checked={formData.paymentMethod === 'upi'} 
                onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})} 
              />
              <span>UPI</span>
            </label>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-semibold text-xl mb-4">Order Summary</h3>
          <div className="space-y-2">
            {cart.map(item => (
              <div key={item._id} className="flex justify-between text-sm">
                <span>{item.name} x {item.quantity}</span>
                <span>₹{(item.price * (1 - item.discount / 100) * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="border-t pt-2 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <button 
          type="submit" 
          className="w-full py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-semibold text-lg"
        >
          Place Order
        </button>
      </form>
    </div>
  );
}