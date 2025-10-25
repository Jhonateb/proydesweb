import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CajeroPage } from './pages/CajeroPage.tsx';

// Importamos las páginas
import App from './App.tsx';
import { AdminPage } from './pages/AdminPage.tsx';
import { MeseroPage } from './pages/MeseroPage.tsx';
import { CocinaPage } from './pages/CocinaPage.tsx';
import LoginPage from './pages/LoginPage.tsx';
import ProtectedRoute from './auth/ProtectedRoute.tsx';
import { AuthProvider } from './auth/AuthContext.tsx';

// Importamos CSS
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>   {/* <-- 1. BrowserRouter DEBE IR AFUERA */}
      <AuthProvider>  {/* <-- 2. AuthProvider DEBE IR ADENTRO */}
        <Routes>
          
          <Route path="/login" element={<LoginPage />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<App />}>
              <Route index element={<MeseroPage />} />
              <Route path="cocina" element={<CocinaPage />} />
              <Route path="admin" element={<AdminPage />} />
              <Route path="caja" element={<CajeroPage />} /> {/* <-- 2. AÑADE LA NUEVA RUTA */}
            </Route>
          </Route>
          
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);