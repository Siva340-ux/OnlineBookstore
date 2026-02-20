import axios from 'axios';

const API_BASE_URL = 'http://localhost:9090/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if it exists
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Book Service
export const bookService = {
  getAllBooks: () => api.get('/books'),
  getBookById: (id) => api.get(`/books/${id}`),
  createBook: (book) => api.post('/books', book),
  updateBook: (id, book) => api.put(`/books/${id}`, book),
  deleteBook: (id) => api.delete(`/books/${id}`),
  searchBooks: (query) => api.get(`/books/search?query=${query}`),
};

// User Service
export const userService = {
  register: (user) => api.post('/auth/register', user),
  login: (credentials) => api.post('/auth/login', credentials),
  getUserProfile: () => api.get('/users/me'),
  updateProfile: (user) => api.put('/users/profile', user),
  getAllUsers: () => api.get('/users'),
};

// Cart Service
export const cartService = {
  getCart: () => api.get('/cart'),
  addToCart: (bookId, quantity) => api.post('/cart/add', { bookId, quantity }),
  updateCartItem: (itemId, quantity) => api.put(`/cart/items/${itemId}`, { quantity }),
  removeFromCart: (itemId) => api.delete(`/cart/items/${itemId}`),
  clearCart: () => api.delete('/cart/clear'),
};

// Order Service
export const orderService = {
  createOrder: (orderData) => api.post('/orders', orderData),
  getUserOrders: () => api.get('/orders/user'),
  getAllOrders: () => api.get('/orders'),
  getOrderById: (id) => api.get(`/orders/${id}`),
  updateOrderStatus: (id, status) => api.put(`/orders/${id}/status`, { status }),
};

// Checkout Service
export const checkoutService = {
  processCheckout: (checkoutData) => api.post('/checkout', checkoutData),
  validateCheckout: () => api.get('/checkout/validate'),
};

export default api;
