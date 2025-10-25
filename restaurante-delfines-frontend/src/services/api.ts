import axios from 'axios';

// 1. Obtenemos la URL de la API desde el archivo .env
//    Si no existe, usamos http://localhost:3000 como fallback.
// (Esta es la versión de HEAD, que es la correcta)
const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// 2. Creamos la instancia de axios con la URL correcta
const apiClient = axios.create({
  baseURL: baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor: agrega el token a las cabeceras si existe
// (Esta parte era igual en ambas ramas)
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiClient;