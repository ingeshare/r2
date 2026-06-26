import { RANGOS_CUMPLIMIENTO } from './constants';

export const obtenerRangoCumplimiento = (porcentaje) => {
  if (porcentaje >= RANGOS_CUMPLIMIENTO.ALTO.min) {
    return RANGOS_CUMPLIMIENTO.ALTO;
  } else if (porcentaje >= RANGOS_CUMPLIMIENTO.MEDIO.min) {
    return RANGOS_CUMPLIMIENTO.MEDIO;
  } else if (porcentaje >= RANGOS_CUMPLIMIENTO.BAJO.min) {
    return RANGOS_CUMPLIMIENTO.BAJO;
  } else {
    return RANGOS_CUMPLIMIENTO.CRITICO;
  }
};

export const formatearFecha = (fecha) => {
  return new Intl.DateTimeFormat('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(fecha));
};

export const validarEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validarNIT = (nit) => {
  return /^\d{6,12}$/.test(nit);
};

export const guardarToken = (token) => {
  localStorage.setItem('access_token', token);
};

export const obtenerToken = () => {
  return localStorage.getItem('access_token');
};

export const eliminarToken = () => {
  localStorage.removeItem('access_token');
};

export const tokenValido = () => {
  return !!obtenerToken();
};