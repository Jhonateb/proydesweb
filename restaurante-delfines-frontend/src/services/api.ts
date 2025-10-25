import axios from 'axios';

<<<<<<< HEAD
// 1. Obtenemos la URL de la API desde el archivo .env
//    Si no existe, usamos http://localhost:3000 como fallback.
const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// 2. Creamos la instancia de axios con la URL correcta
const apiClient = axios.create({
  baseURL: baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
=======
const apiClient = axios.create({
  baseURL: 'http://localhost:3001',
  headers: { 'Content-Type': 'application/json' },
>>>>>>> 610af52148c32b6b27b7768bb9c2c92b3b032d19
});

// Interceptor: agrega el token a las cabeceras si existe
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiClient;
