export const API_CONFIG = {
  baseUrl: 'http://localhost:8080/api',
  endpoints: {
    auth: {
      login: '/auth/login',
      register: '/auth/register',
      me: '/auth/me'
    },
    products: '/products',
    categories: '/categories',
    orders: '/orders',
    users: '/users'
  }
};
