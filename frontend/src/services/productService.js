import api from './api';

// Mock data for demo
const mockProducts = [
  { _id: '1', name: 'Fresh Apples', description: 'Organic red apples from local farms', price: 120, discount: 10, images: ['https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400'], category: 'Fruits', stock: 50, rating: 4.5, reviewCount: 23 },
  { _id: '2', name: 'Whole Wheat Bread', description: 'Freshly baked whole wheat bread', price: 40, discount: 0, images: ['https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400'], category: 'Bakery', stock: 30, rating: 4.8, reviewCount: 45 },
  { _id: '3', name: 'Organic Milk', description: 'Fresh organic milk from local dairy', price: 60, discount: 5, images: ['https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400'], category: 'Dairy', stock: 100, rating: 4.7, reviewCount: 67 },
  { _id: '4', name: 'Fresh Tomatoes', description: 'Vine-ripened red tomatoes', price: 30, discount: 0, images: ['https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400'], category: 'Vegetables', stock: 75, rating: 4.3, reviewCount: 34 },
  { _id: '5', name: 'Brown Rice', description: 'Premium quality brown rice', price: 150, discount: 15, images: ['https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400'], category: 'Grains', stock: 200, rating: 4.6, reviewCount: 89 },
  { _id: '6', name: 'Greek Yogurt', description: 'Creamy Greek yogurt', price: 80, discount: 0, images: ['https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400'], category: 'Dairy', stock: 45, rating: 4.9, reviewCount: 120 }
];

export const productService = {
  // Get all products with filters
  getAll: async (filters = {}) => {
    try {
      // For demo, use mock data with filtering
      return mockProducts.filter(p => {
        if (filters.category && p.category !== filters.category) return false;
        if (filters.minPrice && p.price < Number(filters.minPrice)) return false;
        if (filters.maxPrice && p.price > Number(filters.maxPrice)) return false;
        if (filters.search && !p.name.toLowerCase().includes(filters.search.toLowerCase())) return false;
        return true;
      });

      // Uncomment for real API:
      // const response = await api.get('/products', { params: filters });
      // return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  },

  // Get single product
  getById: async (id) => {
    try {
      // For demo
      return mockProducts.find(p => p._id === id);

      // Uncomment for real API:
      // const response = await api.get(`/products/${id}`);
      // return response.data;
    } catch (error) {
      console.error('Error fetching product:', error);
      throw error;
    }
  },

  // Create product (Admin)
  create: async (productData) => {
    try {
      const response = await api.post('/products', productData);
      return response.data;
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  },

  // Update product (Admin)
  update: async (id, productData) => {
    try {
      const response = await api.put(`/products/${id}`, productData);
      return response.data;
    } catch (error) {
      console.error('Error updating product:', error);
      throw error;
    }
  },

  // Delete product (Admin)
  delete: async (id) => {
    try {
      const response = await api.delete(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  }
};