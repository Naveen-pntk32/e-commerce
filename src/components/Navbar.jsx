import React from 'react';

const Navbar = ({ cartCount, onToggleCart }) => {
  return (
    <nav className="bg-sage text-charcoal shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-30">
      <h1 className="text-2xl font-bold tracking-wide">🛒 Sahara</h1>
      <button
        onClick={onToggleCart}
        className="bg-charcoal hover:bg-black text-white px-4 py-2 rounded-full font-semibold transition cursor-pointer shadow-sm"
      >
        🛍️ Cart: <span className="text-sage">{cartCount}</span> items
      </button>
    </nav>
  );
};

export default Navbar;