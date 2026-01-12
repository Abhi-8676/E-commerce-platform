export const orderService = {
  create: async (orderData) => {
    try {
      const order = {
        _id: Date.now().toString(),
        orderId: 'ORD' + Date.now(),
        ...orderData,
        status: 'placed',
        createdAt: new Date(),
        trackingSteps: [
          { status: 'Placed', timestamp: new Date(), completed: true }
        ]
      };
      
      const orders = JSON.parse(localStorage.getItem('orders') || '[]');
      orders.push(order);
      localStorage.setItem('orders', JSON.stringify(orders));
      return order;

      // Uncomment for real API:
      // const response = await api.post('/orders', orderData);
      // return response.data;
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  },

  getAll: async () => {
    try {
      return JSON.parse(localStorage.getItem('orders') || '[]');

      // Uncomment for real API:
      // const userId = JSON.parse(localStorage.getItem('user'))?.id;
      // const response = await api.get(`/orders/user/${userId}`);
      // return response.data;
    } catch (error) {
      console.error('Error fetching orders:', error);
      return [];
    }
  },

  getById: async (id) => {
    try {
      const orders = JSON.parse(localStorage.getItem('orders') || '[]');
      return orders.find(o => o._id === id);

      // Uncomment for real API:
      // const response = await api.get(`/orders/${id}`);
      // return response.data;
    } catch (error) {
      console.error('Error fetching order:', error);
      throw error;
    }
  },

  cancel: async (id) => {
    try {
      // Uncomment for real API:
      // const response = await api.put(`/orders/${id}/cancel`);
      // return response.data;
      console.log('Cancel order:', id);
    } catch (error) {
      console.error('Error cancelling order:', error);
      throw error;
    }
  }
};
