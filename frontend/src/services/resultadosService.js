import api from './api';

export const resultadosService = {
  // Obtener resultado completo
  obtener: async (diagnosticoId) => {
    try {
      const response = await api.get(`/resultados/${diagnosticoId}`);
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener resultados');
    }
  },

  // Descargar PDF
  descargarPDF: async (diagnosticoId) => {
    try {
      const response = await api.get(`/resultados/${diagnosticoId}/descargar`, {
        responseType: 'blob'
      });
      return response.data;
    } catch (error) {
      throw new Error('Error al descargar PDF');
    }
  },

  // Obtener histórico
  obtenerHistorico: async (empresaId) => {
    try {
      const response = await api.get(`/resultados/empresa/${empresaId}`);
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener histórico');
    }
  }
};