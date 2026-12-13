import React from 'react';

const Navbar = ({ cartCount }) => {
  return (
    <nav className="bg-blue-600 text-white shadow-md px-6 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold tracking-wide">🛒 Sahara</h1>
      <div className="bg-blue-800 px-4 py-2 rounded-full font-semibold">
        🛍️ Cart: <span className="text-yellow-300">{cartCount}</span> items
      </div>
    </nav>
  );
};

export default Navbar;