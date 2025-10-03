import axios from 'axios';

// Creamos una instancia de axios con la configuración base
const apiClient = axios.create({
  // La URL base de nuestro backend
  baseURL: 'http://localhost:3001', 
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;