import api from './api';

export const empresaService = {
  // Crear empresa
  crear: async (datos) => {
    try {
      const response = await api.post('/empresa/crear', datos);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Error al crear empresa');
    }
  },

  // Obtener empresa
  obtener: async (id) => {
    try {
      const response = await api.get(`/empresa/${id}`);
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener empresa');
    }
  },

  // Listar empresas del usuario
  listar: async () => {
    try {
      const response = await api.get('/empresa/mis-empresas');
      return response.data;
    } catch (error) {
      throw new Error('Error al listar empresas');
    }
  },

  // Actualizar empresa
  actualizar: async (id, datos) => {
    try {
      const response = await api.put(`/empresa/${id}`, datos);
      return response.data;
    } catch (error) {
      throw new Error('Error al actualizar empresa');
    }
  },

  // Eliminar empresa
  eliminar: async (id) => {
    try {
      await api.delete(`/empresa/${id}`);
    } catch (error) {
      throw new Error('Error al eliminar empresa');
    }
  }
};