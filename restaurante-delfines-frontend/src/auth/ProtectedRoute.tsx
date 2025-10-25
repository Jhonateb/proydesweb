import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './AuthContext'; // <-- Importa nuestro nuevo hook

const ProtectedRoute = () => {
  const { isAuthenticated } = useAuth(); // <-- Lee el estado real del contexto

  // Si está autenticado, muestra el contenido.
  // Si no, lo redirige a la página de login.
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;