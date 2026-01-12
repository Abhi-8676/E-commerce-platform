export const cartService = {
  get: async () => {
    try {
      // For demo, use localStorage
      return JSON.parse(localStorage.getItem('cart') || '[]');

      // Uncomment for real API:
      // const userId = JSON.parse(localStorage.getItem('user'))?.id;
      // const response = await api.get(`/cart/${userId}`);
      // return response.data.items || [];
    } catch (error) {
      console.error('Error getting cart:', error);
      return [];
    }
  },

  add: async (item) => {
    try {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const existing = cart.find(i => i._id === item._id);
      
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({ ...item, quantity: 1 });
      }
      
      localStorage.setItem('cart', JSON.stringify(cart));
      return cart;

      // Uncomment for real API:
      // const response = await api.post('/cart/add', { ...item, userId });
      // return response.data.items;
    } catch (error) {
      console.error('Error adding to cart:', error);
      throw error;
    }
  },

  update: async (id, quantity) => {
    try {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const item = cart.find(i => i._id === id);
      
      if (item) {
        item.quantity = quantity;
      }
      
      localStorage.setItem('cart', JSON.stringify(cart));
      return cart;

      // Uncomment for real API:
      // const response = await api.put('/cart/update', { productId: id, quantity, userId });
      // return response.data.items;
    } catch (error) {
      console.error('Error updating cart:', error);
      throw error;
    }
  },

  remove: async (id) => {
    try {
      let cart = JSON.parse(localStorage.getItem('cart') || '[]');
      cart = cart.filter(i => i._id !== id);
      
      localStorage.setItem('cart', JSON.stringify(cart));
      return cart;

      // Uncomment for real API:
      // const response = await api.delete(`/cart/remove/${userId}/${id}`);
      // return response.data.items;
    } catch (error) {
      console.error('Error removing from cart:', error);
      throw error;
    }
  },

  clear: async () => {
    try {
      localStorage.setItem('cart', JSON.stringify([]));

      // Uncomment for real API:
      // await api.delete(`/cart/clear/${userId}`);
    } catch (error) {
      console.error('Error clearing cart:', error);
      throw error;
    }
  }
};
