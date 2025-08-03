import { useState } from 'react';
import ProductCard from "./productCard";
import products from "../data/product";
import SearchBar from "./SearchBar";


export default function ProductList() {
  const [searchTerm, setSearchTerm] = useState('');

  // Filter products by search term
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddToCart = (product) => {
    console.log(`Added to cart: ${product.name}`);
  };

  return (
    <div className="p-4">
      <h1 className="text-center text-2xl font-bold mb-4">Product List</h1>

      {/* Search Input */}
      <SearchBar searchTerm={searchTerm} onSearch={setSearchTerm} />

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="text-center text-gray-500 mt-8">No products found.</p>
      )}
    </div>
  );
}

