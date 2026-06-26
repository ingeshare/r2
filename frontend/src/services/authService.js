import api from './api';

export const authService = {
  // Login
  login: async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Error al iniciar sesión');
    }
  },

  // Registro
  register: async (email, password, nombre) => {
    try {
      const response = await api.post('/auth/register', { 
        email, 
        password, 
        nombre 
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Error al registrarse');
    }
  },

  // Obtener usuario actual
  getCurrentUser: async () => {
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener usuario');
    }
  },

  // Logout (local)
  logout: () => {
    localStorage.removeItem('access_token');
  }
};