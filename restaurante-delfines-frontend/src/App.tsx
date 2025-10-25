// En: src/App.tsx
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import "./App.css"; // Importa los estilos que me diste

// 1. Importamos el hook que provee el archivo 2
import { useAuth } from "./auth/AuthContext";

function App() {
  // 2. Usamos el hook 'useAuth' como fuente de verdad
  const { user, logout } = useAuth();
  
  // 3. Traemos los hooks de navegación
  const navigate = useNavigate();
  const location = useLocation();

  // 4. Lógica de redirección (usa 'user' del contexto)
  useEffect(() => {
    if (user) {
      const rolGuardado = user.rol; 
      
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
  }, [user, navigate, location.pathname]); 

  // 5. Lógica de saludo (usa 'user' del contexto)
  const getSaludo = () => {
    if (!user) {
      return { icono: "👋", mensaje: "Bienvenido", color: "#e2e8f0" };
    }
    
    // ⬇️ --- ¡AQUÍ ESTÁ LA CORRECCIÓN! --- ⬇️
    // Usamos 'nombreCompleto' (en lugar de 'nombre')
    const { nombreCompleto, rol } = user;
    
    switch (rol) {
      case "Administrador":
        return { icono: "👑", mensaje: `Bienvenido, ${nombreCompleto}`, color: "#fbbf24" };
      case "Mesero":
        return { icono: "🍽️", mensaje: `Bienvenido, ${nombreCompleto}`, color: "#22c55e" };
      case "Cocinero":
        return { icono: "👨‍🍳", mensaje: `Bienvenido, ${nombreCompleto}`, color: "#f97316" };
      case "Cajero":
        return { icono: "💵", mensaje: `Bienvenido, ${nombreCompleto}`, color: "#38bdf8" };
      default:
        return { icono: "👋", mensaje: "Bienvenido", color: "#e2e8f0" };
    }
  };

  const saludo = getSaludo();

  return (
    <div>
      {/* 6. Barra de navegación (usa los estilos de App.css) */}
      <nav className="navbar">
        <div className="nav-links">
          {/* Menú dinámico según el rol */}
          {user && user.rol === "Administrador" && (
            <>
              <Link to="/ordenes">Toma de Orden</Link>
              <Link to="/cocina">Vista de Cocina</Link>
              <Link to="/admin">Administración</Link>
              <Link to="/cobros">Órdenes por Cobrar</Link>
              <Link to="/historial">Historial</Link>
            </>
          )}
          {user && user.rol === "Mesero" && (
            <>
              <Link to="/ordenes">Toma de Orden</Link>
            </>
          )}
          {user && user.rol === "Cocinero" && (
            <>
              <Link to="/cocina">Vista de Cocina</Link>
            </>
          )}
          {user && user.rol === "Cajero" && (
            <>
              <Link to="/cobros">Órdenes por Cobrar</Link>
              <Link to="/historial">Historial</Link>
            </>
          )}
        </div>

        {/* Info del usuario (usa 'saludo' y 'user' del contexto) */}
        <div className="user-info">
          {user && (
            <span style={{ color: saludo.color }}>
              {saludo.icono} <strong>{saludo.mensaje}</strong> ({user.rol})
            </span>
          )}
          <button className="logout-btn" onClick={logout}>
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