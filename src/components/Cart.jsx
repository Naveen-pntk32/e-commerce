import React from 'react';

const CartSidebar = ({ cart, onRemoveFromCart }) => {
  const totalPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 h-fit">
      <h2 className="text-xl font-bold text-gray-800 border-b pb-3 mb-4">
        🛍️ Your Cart ({cart.length})
      </h2>

      {cart.length === 0 ? (
        <p className="text-gray-500 text-sm">Cart empty-ah irukku. Products add pannunga!</p>
      ) : (
        <div className="space-y-3">
          {cart.map((item, index) => (
            <div key={index} className="flex justify-between items-center border-b pb-2">
              <div>
                <p className="font-semibold text-gray-700 text-sm">{item.name}</p>
                <p className="text-xs text-gray-500">₹{item.price}</p>
              </div>
              <button
                onClick={() => onRemoveFromCart(index)}
                className="text-red-500 hover:text-red-700 text-xs font-bold"
              >
                ✕ Remove
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 pt-4 border-t flex justify-between items-center">
        <span className="font-bold text-gray-700">Total Amount:</span>
        <span className="text-xl font-extrabold text-green-600">₹{totalPrice}</span>
      </div>
    </div>
  );
};

export default CartSidebar;