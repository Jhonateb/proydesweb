import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Importamos CSS
import './index.css';

// Importaciones de ambas ramas
import App from './App';
import { AuthProvider } from './auth/AuthContext';
import ProtectedRoute from './auth/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import { AdminPage } from './pages/AdminPage';
import { MeseroPage } from './pages/MeseroPage';
import { CocinaPage } from './pages/CocinaPage';
import { CajeroPage } from './pages/CajeroPage';
import { TomaDeOrdenes } from './components/TomaDeOrdenes'; // Asumiendo .tsx
import CobrosPage from './pages/CobrosPage'; // Asumiendo .tsx
import HistorialOrdenesPage from './pages/HistorialOrdenesPage'; // Asumiendo .tsx

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* Usamos la estructura de HEAD: 
      BrowserRouter envuelve todo, 
      AuthProvider envuelve las rutas.
    */}
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          
          {/* Ruta pública de Login */}
          <Route path="/login" element={<LoginPage />} />

          {/* Rutas protegidas (usando el patrón de Outlet de HEAD) */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<App />}>
              
              {/* Rutas combinadas de ambas ramas */}
              <Route index element={<MeseroPage />} />
              <Route path="cocina" element={<CocinaPage />} />
              <Route path="admin" element={<AdminPage />} />
              <Route path="caja" element={<CajeroPage />} />
              <Route path="ordenes" element={<TomaDeOrdenes />} />
              <Route path="cobros" element={<CobrosPage />} />
              <Route path="historial" element={<HistorialOrdenesPage />} />

            </Route>
          </Route>

        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
