export const reviewService = {
  getByProduct: async (productId) => {
    try {
      // Uncomment for real API:
      // const response = await api.get(`/reviews/product/${productId}`);
      // return response.data;
      return [];
    } catch (error) {
      console.error('Error fetching reviews:', error);
      return [];
    }
  },

  create: async (reviewData) => {
    try {
      // Uncomment for real API:
      // const response = await api.post('/reviews', reviewData);
      // return response.data;
      console.log('Create review:', reviewData);
    } catch (error) {
      console.error('Error creating review:', error);
      throw error;
    }
  }
};

