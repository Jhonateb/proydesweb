import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.tsx';
import './index.css';

// Importamos nuestras nuevas páginas
import { AdminPage } from './pages/AdminPage.tsx';
import { MeseroPage } from './pages/MeseroPage.tsx';
import { CocinaPage } from './pages/CocinaPage.tsx';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Definimos la ruta principal que contiene nuestra barra de navegación */}
        <Route path="/" element={<App />}>
          {/* Estas son las páginas que se mostrarán dentro del layout */}
          <Route index element={<MeseroPage />} />
          <Route path="cocina" element={<CocinaPage />} />
          <Route path="admin" element={<AdminPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);