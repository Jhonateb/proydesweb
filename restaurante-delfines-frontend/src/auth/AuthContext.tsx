// En: src/auth/AuthContext.tsx

import React, { createContext, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
// Importamos el "tipo" de Empleado para saber qué forma tiene
import type { Empleado } from '../types/empleado'; 

// 1. Definimos la forma del contexto
interface AuthContextType {
  isAuthenticated: boolean;
  user: Empleado | null; // Objeto del empleado o null
  login: (pin: string) => Promise<void>;
  logout: () => void;
}

// 2. Creamos el contexto
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 3. Creamos el Proveedor (Provider) que manejará la lógica
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<Empleado | null>(null);
  const navigate = useNavigate();

  // 4. Función Helper para redirigir
  const redirectByRole = (rol: string) => {
    // IMPORTANTE: Asegúrate que estos nombres coincidan con tu base de datos
    switch (rol) {
      case 'Mesero':
        navigate('/');
        break;
      case 'Cocinero': // O 'cocina'
        navigate('/cocina');
        break;
      case 'Administrador': // O 'administrador'
        navigate('/admin');
        break;
      case 'Cajero': // <-- AÑADE ESTE BLOQUE
      navigate('/caja');
        break;
        default:
        // Si el rol no se reconoce, lo mandamos a la página principal
        navigate('/'); 
    }
  };

  // 5. Lógica de LOGIN (la versión final)
  const login = async (pin: string) => {
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

    try {
      const response = await fetch(`${API_URL}/empleados/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: pin }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error al iniciar sesión');
      }

      const empleadoLogueado: Empleado = await response.json();
      console.log("¡Login exitoso!", empleadoLogueado);

      setIsAuthenticated(true);
      setUser(empleadoLogueado); // Guardamos al usuario

      // Usamos nuestra función para redirigir
      redirectByRole(empleadoLogueado.rol);

    } catch (error) {
      console.error("Error en el login:", error);
      setIsAuthenticated(false);
      setUser(null);
      const errorMessage = error instanceof Error ? error.message : String(error);
      alert(errorMessage || 'PIN incorrecto. Intenta de nuevo.');
    }
  };

  // 6. Lógica de LOGOUT
  const logout = () => {
    setIsAuthenticated(false);
    setUser(null); // Limpiamos al usuario
    navigate('/login'); // Redirige al login al cerrar sesión
  };

  // 7. Retornamos el proveedor
  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}; // <-- Aquí termina AuthProvider

// 8. Hook personalizado (ahora sí está en el nivel superior)
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};