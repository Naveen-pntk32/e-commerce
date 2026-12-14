import React from 'react';

const ProductCard = ({ product, onAddToCart, onDeleteProduct }) => {
  const productName = product.title || product.name;
  const productImage = product.thumbnail || product.imageUrl;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 flex flex-col justify-between">
      <img
        src={productImage}
        alt={productName}
        className="w-full h-44 object-contain bg-[#F5F7F7] p-2"
      />
      <div className="p-4">
        <h3 className="text-lg font-bold text-charcoal truncate">{productName}</h3>
        <p className="text-charcoal/70 font-extrabold text-xl mt-1">₹{product.price}</p>
        
        <div className="mt-4 flex gap-2">
          <button
            onClick={() => onAddToCart({ ...product, name: productName })}
            className="flex-1 bg-sage hover:bg-sage-dark text-charcoal text-sm font-semibold py-2 px-3 rounded transition"
          >
            Add to Cart
          </button>
          <button
            onClick={() => onDeleteProduct(product.id)}
            className="bg-charcoal hover:bg-black text-white text-sm font-semibold py-2 px-3 rounded transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;