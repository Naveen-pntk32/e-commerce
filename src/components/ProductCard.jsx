import React from 'react';

const ProductCard = ({ product, onAddToCart, onDeleteProduct }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 flex flex-col justify-between">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="w-full h-44 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800">{product.name}</h3>
        <p className="text-blue-600 font-extrabold text-xl mt-1">₹{product.price}</p>
        
        <div className="mt-4 flex gap-2">
          <button
            onClick={() => onAddToCart(product)}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 px-3 rounded transition"
          >
            Add to Cart
          </button>
          <button
            onClick={() => onDeleteProduct(product.id)}
            className="bg-red-500 hover:bg-red-600 text-white text-sm font-semibold py-2 px-3 rounded transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;