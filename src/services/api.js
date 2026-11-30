// Desarrollado por: Jonathan Ulloa (src/services/api.js)
import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('usuarioActivo');
    }
    return Promise.reject(error);
  }
);

export const mensajeDeError = (error) => {
  const data = error?.response?.data;
  if (data?.errores && typeof data.errores === 'object') {
    const detalle = Object.values(data.errores).filter(Boolean).join(' | ');
    if (detalle) {
      return data.mensaje ? `${data.mensaje}: ${detalle}` : detalle;
    }
  }
  if (data?.mensaje) return data.mensaje;
  if (typeof data === 'string' && data.trim()) return data;
  if (error?.message) return error.message;
  return 'Ocurrió un error inesperado al comunicarse con el servidor.';
};

export default api;
