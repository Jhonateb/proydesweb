import axios from 'axios';

// 1. Obtenemos la URL de la API desde el archivo .env
//    Si no existe, usamos http://localhost:3000 como fallback.
const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// 2. Creamos la instancia de axios con la URL correcta
const apiClient = axios.create({
  baseURL: baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;