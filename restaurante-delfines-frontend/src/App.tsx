import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [nombre, setNombre] = useState<string | null>(null);
  const [rol, setRol] = useState<string | null>(null);

  // ✅ Cargar datos de sesión al iniciar
  useEffect(() => {
    const nombreGuardado = localStorage.getItem("nombre");
    const rolGuardado = localStorage.getItem("rol");

    setNombre(nombreGuardado);
    setRol(rolGuardado);

    // 🔁 Redirigir automáticamente según el rol solo si estamos en "/"
    if (rolGuardado) {
      if (location.pathname === "/" || location.pathname === "/login") {
        switch (rolGuardado) {
          case "Administrador":
            navigate("/admin", { replace: true });
            break;
          case "Mesero":
            navigate("/ordenes", { replace: true });
            break;
          case "Cocinero":
            navigate("/cocina", { replace: true });
            break;
          case "Cajero":
            navigate("/cobros", { replace: true });
            break;
          default:
            navigate("/login", { replace: true });
            break;
        }
      }
    }
  }, [navigate, location.pathname]);

  // 🔒 Cerrar sesión
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // 🎨 Personalizar saludo
  const getSaludo = () => {
    switch (rol) {
      case "Administrador":
        return { icono: "👑", mensaje: `Bienvenido, ${nombre}`, color: "#fbbf24" };
      case "Mesero":
        return { icono: "🍽️", mensaje: `Bienvenido, ${nombre}`, color: "#22c55e" };
      case "Cocinero":
        return { icono: "👨‍🍳", mensaje: `Bienvenido, ${nombre}`, color: "#f97316" };
      case "Cajero":
        return { icono: "💵", mensaje: `Bienvenido, ${nombre}`, color: "#38bdf8" };
      default:
        return { icono: "👋", mensaje: "Bienvenido", color: "#e2e8f0" };
    }
  };

  const saludo = getSaludo();

  return (
    <div>
      <nav className="navbar">
        <div className="nav-links">
          {/* 🔗 Menú dinámico según el rol */}
          {rol === "Administrador" && (
            <>
              <Link to="/ordenes">Toma de Orden</Link>
              <Link to="/cocina">Vista de Cocina</Link>
              <Link to="/admin">Administración</Link>
              <Link to="/cobros">Órdenes por Cobrar</Link>
            </>
          )}

          {rol === "Mesero" && (
            <>
              <Link to="/ordenes">Toma de Orden</Link>
              <Link to="/mesas">Mesas</Link>
            </>
          )}

          {rol === "Cocinero" && (
            <>
              <Link to="/cocina">Vista de Cocina</Link>
            </>
          )}

          {rol === "Cajero" && (
            <>
              <Link to="/cobros">Órdenes por Cobrar</Link>
            </>
          )}
        </div>

        {/* 👤 Info del usuario */}
        <div className="user-info">
          {nombre && (
            <span style={{ marginRight: "15px", color: saludo.color }}>
              {saludo.icono} <strong>{saludo.mensaje}</strong> ({rol})
            </span>
          )}
          <button className="logout-btn" onClick={handleLogout}>
            Cerrar Sesión
          </button>
        </div>
      </nav>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}

export default App;
