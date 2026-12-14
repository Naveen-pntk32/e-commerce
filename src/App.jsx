import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import AddProductForm from './components/AddProduct';
import ProductCard from './components/ProductCard';
import CartSidebar from './components/Cart';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(true); 

  const API_URL = 'https://dummyjson.com/products';

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${API_URL}?limit=10`);
        setProducts(response.data.products);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddProduct = async (newProduct) => {
    try {
      const response = await axios.post(`${API_URL}/add`, {
        title: newProduct.name,
        price: newProduct.price,
        thumbnail: newProduct.imageUrl
      });

      setProducts([response.data, ...products]);
    } catch (error) {
      console.error('Error adding product:', error);
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      const updatedProducts = products.filter((product) => product.id !== id);
      setProducts(updatedProducts);
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  const handleAddToCart = (product) => {
    setCart([...cart, product]);
    setIsCartOpen(true); 
  };

  const handleRemoveFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="min-h-screen bg-gray-100 relative">
      <Navbar
        cartCount={cart.length}
        onToggleCart={() => setIsCartOpen(!isCartOpen)}
      />

      {isCartOpen && (
        <CartSidebar
          cart={cart}
          onRemoveFromCart={handleRemoveFromCart}
          onClose={() => setIsCartOpen(false)}
        />
      )}

      <div className="w-full px-6 py-8">
        <AddProductForm onAddProduct={handleAddProduct} />

        <div>
          <h2 className="text-xl font-bold text-charcoal mb-4">
            Available Products ({products.length})
          </h2>

          {loading ? (
            <p className="text-charcoal font-semibold">Loading products from API...</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onDeleteProduct={handleDeleteProduct}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;