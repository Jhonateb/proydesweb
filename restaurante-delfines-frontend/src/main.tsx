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



ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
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

