import api from './api';

export const diagnosticoService = {
  // Crear diagnóstico
  crear: async (empresaId) => {
    try {
      const response = await api.post('/diagnostico/crear', { 
        empresa_id: empresaId 
      });
      return response.data;
    } catch (error) {
      throw new Error('Error al crear diagnóstico');
    }
  },

  // Guardar respuesta
  guardarRespuesta: async (diagnosticoId, preguntaId, respuesta, observaciones) => {
    try {
      const response = await api.post(`/diagnostico/${diagnosticoId}/responder`, {
        pregunta_id: preguntaId,
        respuesta: respuesta,
        observaciones: observaciones
      });
      return response.data;
    } catch (error) {
      throw new Error('Error al guardar respuesta');
    }
  },

  // Finalizar diagnóstico
  finalizar: async (diagnosticoId) => {
    try {
      const response = await api.post(`/diagnostico/${diagnosticoId}/finalizar`);
      return response.data;
    } catch (error) {
      throw new Error('Error al finalizar diagnóstico');
    }
  },

  // Obtener diagnóstico
  obtener: async (id) => {
    try {
      const response = await api.get(`/diagnostico/${id}`);
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener diagnóstico');
    }
  },

  // Listar diagnósticos de empresa
  listarPorEmpresa: async (empresaId) => {
    try {
      const response = await api.get(`/diagnostico/empresa/${empresaId}`);
      return response.data;
    } catch (error) {
      throw new Error('Error al listar diagnósticos');
    }
  }
};