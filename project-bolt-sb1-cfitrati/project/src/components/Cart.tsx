import React from 'react';
import { useCartStore } from '../store/cartStore';
import { Trash2, MinusCircle, PlusCircle } from 'lucide-react';
import { PaymentForm } from './PaymentForm';

export const Cart: React.FC = () => {
  const { items, removeFromCart, updateQuantity, total } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">Your cart is empty</p>
        <p className="text-gray-400 mt-2">Start adding some eco-friendly products!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {items.map((item) => (
        <div
          key={item.product.id}
          className="flex items-center gap-6 bg-white p-6 rounded-xl shadow-sm"
        >
          <img
            src={item.product.image}
            alt={item.product.name}
            className="w-24 h-24 object-cover rounded-lg"
          />
          <div className="flex-1">
            <h3 className="font-semibold text-lg">{item.product.name}</h3>
            <p className="text-green-600 font-bold mt-1">₹{item.product.price.toFixed(2)}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => updateQuantity(item.product.id, Math.max(0, item.quantity - 1))}
              className="text-gray-500 hover:text-gray-700"
            >
              <MinusCircle size={20} />
            </button>
            <span className="w-8 text-center font-medium">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
              className="text-gray-500 hover:text-gray-700"
            >
              <PlusCircle size={20} />
            </button>
          </div>
          <button
            onClick={() => removeFromCart(item.product.id)}
            className="text-red-500 hover:text-red-700"
          >
            <Trash2 size={20} />
          </button>
        </div>
      ))}
      
      <PaymentForm />
      
      <p className="text-center text-sm text-gray-500 mt-4">
        Free carbon-neutral shipping on all orders
      </p>
    </div>
  );
};