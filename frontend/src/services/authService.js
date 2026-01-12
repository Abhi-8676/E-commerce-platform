export const authService = {
  login: async (email, password) => {
    try {
      // For demo
      const user = { 
        id: '1', 
        name: 'John Doe', 
        email,
        token: 'demo-token-' + Date.now()
      };
      localStorage.setItem('user', JSON.stringify(user));
      return user;

      // Uncomment for real API:
      // const response = await api.post('/users/login', { email, password });
      // const { user, token } = response.data;
      // localStorage.setItem('user', JSON.stringify({ ...user, token }));
      // return { ...user, token };
    } catch (error) {
      console.error('Error logging in:', error);
      throw error;
    }
  },

  register: async (userData) => {
    try {
      // For demo
      const user = { 
        id: Date.now().toString(), 
        ...userData,
        token: 'demo-token-' + Date.now()
      };
      delete user.password;
      localStorage.setItem('user', JSON.stringify(user));
      return user;

      // Uncomment for real API:
      // const response = await api.post('/users/register', userData);
      // const { user, token } = response.data;
      // localStorage.setItem('user', JSON.stringify({ ...user, token }));
      // return { ...user, token };
    } catch (error) {
      console.error('Error registering:', error);
      throw error;
    }
  },

  logout: async () => {
    try {
      localStorage.removeItem('user');
    } catch (error) {
      console.error('Error logging out:', error);
      throw error;
    }
  }
};