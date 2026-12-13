import React, { useState } from 'react';
import Navbar from './components/Navbar';
import AddProductForm from './components/AddProduct';
import ProductCard from './components/ProductCard';
import CartSidebar from './components/Cart';

const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 2499,
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80'
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 3999,
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80'
  },
  {
    id: 3,
    name: 'Mechanical Keyboard',
    price: 4500,
    imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80'
  }
];

function App() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [cart, setCart] = useState([]);

  // 1. Add Product (Future-la inga axios.post varum)
  const handleAddProduct = (newProduct) => {
    setProducts([...products, newProduct]);
  };

  // 2. Delete Product (Future-la inga axios.delete varum)
  const handleDeleteProduct = (id) => {
    const updatedProducts = products.filter((product) => product.id !== id);
    setProducts(updatedProducts);
  };

  // 3. Add to Cart
  const handleAddToCart = (product) => {
    setCart([...cart, product]);
  };

  // 4. Remove from Cart
  const handleRemoveFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Navbar */}
      <Navbar cartCount={cart.length} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Admin Add Product Section */}
        <AddProductForm onAddProduct={handleAddProduct} />

        {/* Main Content: Left Products Grid, Right Cart Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Products List (3 columns width) */}
          <div className="lg:col-span-3">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Available Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onDeleteProduct={handleDeleteProduct}
                />
              ))}
            </div>
          </div>

          {/* Cart Sidebar (1 column width) */}
          <div className="lg:col-span-1">
            <CartSidebar cart={cart} onRemoveFromCart={handleRemoveFromCart} />
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;