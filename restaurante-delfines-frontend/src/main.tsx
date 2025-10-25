<<<<<<< HEAD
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
=======
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import "./index.css";

// ✅ Rutas y componentes
import { AdminPage } from "./pages/AdminPage";
import { MeseroPage } from "./pages/MeseroPage";
import { CocinaPage } from "./pages/CocinaPage";
import { TomaDeOrdenes } from "./components/TomaDeOrdenes";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import CobrosPage from "./pages/CobrosPage";
import HistorialOrdenesPage from "./pages/HistorialOrdenesPage";
>>>>>>> 610af52148c32b6b27b7768bb9c2c92b3b032d19



ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
<<<<<<< HEAD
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
=======
    <BrowserRouter>
      <Routes>
        {/* 🔐 Página de Login */}
        <Route path="/login" element={<Login />} />

        {/* 🔒 Rutas protegidas */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <App />
            </ProtectedRoute>
          }
        >
          <Route index element={<MeseroPage />} />
          <Route path="ordenes" element={<TomaDeOrdenes />} />
          <Route path="cocina" element={<CocinaPage />} />
          <Route path="admin" element={<AdminPage />} />
          <Route path="cobros" element={<CobrosPage />} />
          <Route path="/historial" element={<HistorialOrdenesPage />} />

        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

>>>>>>> 610af52148c32b6b27b7768bb9c2c92b3b032d19
