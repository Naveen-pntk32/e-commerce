import React from 'react';

const CartSidebar = ({ cart, onRemoveFromCart, onClose }) => {
  const totalPrice = cart.reduce((total, item) => total + Number(item.price), 0);

  return (
    <div className="fixed top-20 right-6 z-40 w-80 sm:w-96 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-gray-200 transition-all">
      <div className="flex justify-between items-center border-b pb-3 mb-4">
        <h2 className="text-xl font-bold text-charcoal">
          🛍️ Your Cart ({cart.length})
        </h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-charcoal font-bold text-sm px-2 py-1 rounded-lg hover:bg-gray-100"
        >
          ✕
        </button>
      </div>

      {cart.length === 0 ? (
        <p className="text-gray-500 text-sm">Add Products to your Cart!</p>
      ) : (
        <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
          {cart.map((item, index) => (
            <div key={index} className="flex justify-between items-center border-b pb-2">
              <div className="pr-2">
                <p className="font-semibold text-charcoal text-sm">{item.name}</p>
                <p className="text-xs text-gray-500">₹{item.price}</p>
              </div>
              <button
                onClick={() => onRemoveFromCart(index)}
                className="text-charcoal/60 hover:text-red-600 text-xs font-bold shrink-0"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="mt-5 pt-4 border-t flex justify-between items-center">
        <span className="font-bold text-charcoal">Total Amount:</span>
        <span className="text-xl font-extrabold text-charcoal">
          ₹{totalPrice.toFixed(2)}
        </span>
      </div>
    </div>
  );
};

export default CartSidebar;