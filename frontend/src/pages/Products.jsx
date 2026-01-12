import React, { useState, useEffect } from 'react';
import { Filter } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import ProductFilter from '../components/product/ProductFilter';
import { productService } from '../services/productService';

export default function ProductsPage({ onPageChange }) {
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({ 
    category: '', 
    minPrice: '', 
    maxPrice: '', 
    search: '' 
  });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    loadProducts();
  }, [filters]);

  const loadProducts = async () => {
    const data = await productService.getAll(filters);
    setProducts(data);
  };

  const clearFilters = () => {
    setFilters({ category: '', minPrice: '', maxPrice: '', search: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">All Products</h1>
        <button 
          onClick={() => setShowFilters(!showFilters)} 
          className="md:hidden flex items-center gap-2 px-4 py-2 bg-gray-200 rounded-lg"
        >
          <Filter className="h-4 w-4" /> Filters
        </button>
      </div>

      <div className="flex gap-6">
        <div className={`${showFilters ? 'block' : 'hidden'} md:block w-full md:w-64`}>
          <ProductFilter 
            filters={filters} 
            setFilters={setFilters} 
            onClear={clearFilters} 
          />
        </div>

        <div className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map(product => (
              <ProductCard 
                key={product._id} 
                product={product} 
                onClick={() => onPageChange('product', product._id)} 
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

