import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const productAPI = {
  getAll: async () => {
    const response = await api.get('/products');
    return response.data;
  },
};

export const cartAPI = {
  getCart: async () => {
    const response = await api.get('/cart');
    return response.data;
  },

  addToCart: async (productId, qty = 1) => {
    const response = await api.post('/cart', { productId, qty });
    return response.data;
  },

  updateCartItem: async (id, quantity) => {
    const response = await api.patch(`/cart/${id}`, { quantity });
    return response.data;
  },

  removeFromCart: async (id) => {
    const response = await api.delete(`/cart/${id}`);
    return response.data;
  },

  checkout: async (name, email) => {
    const response = await api.post('/checkout', { name, email });
    return response.data;
  },
};

export default api;
