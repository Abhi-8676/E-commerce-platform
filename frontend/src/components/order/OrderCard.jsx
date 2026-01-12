import React from 'react';
import { CheckCircle } from 'lucide-react';

export default function OrderCard({ order }) {
  const trackingStages = ['Placed', 'Confirmed', 'Shipped', 'Out for Delivery', 'Delivered'];

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-semibold text-lg">Order #{order.orderId}</h3>
          <p className="text-sm text-gray-600">
            {new Date(order.createdAt).toLocaleDateString()}
          </p>
        </div>
        <div className="text-right">
          <p className="font-bold text-lg">₹{order.total.toFixed(2)}</p>
          <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">
            {order.status}
          </span>
        </div>
      </div>

      <div className="space-y-2 mb-4 border-t pt-4">
        {order.items.map(item => (
          <div key={item._id} className="flex justify-between text-sm">
            <span>{item.name} x {item.quantity}</span>
            <span>₹{(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
      </div>

      <div className="border-t pt-4">
        <h4 className="font-semibold mb-3">Order Tracking</h4>
        <div className="flex justify-between relative">
          <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-300 z-0"></div>
          {trackingStages.map((stage, idx) => {
            const completed = idx === 0;
            return (
              <div key={stage} className="flex flex-col items-center z-10 relative">
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    completed ? 'bg-emerald-600 text-white' : 'bg-gray-300 text-gray-600'
                  }`}
                >
                  {completed ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    <div className="w-3 h-3 rounded-full bg-white"></div>
                  )}
                </div>
                <span className="text-xs mt-2 text-center w-20">{stage}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}