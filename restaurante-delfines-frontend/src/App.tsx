// En: src/App.tsx

import { Link, Outlet } from 'react-router-dom';
import './App.css';
import { useAuth } from './auth/AuthContext'; // <-- 1. Importamos el hook

function App() {
  const { user, logout } = useAuth(); 

  return (
    <div>
      <nav className="navbar">
        
        {/* Asegúrate de que 'mesero' sea el valor correcto de tu enum */}
        {user && user.rol === 'Mesero' && (
          <Link to="/">Tomar Orden</Link>
        )}

        {/* Si tu enum usa 'cocinero', cámbialo aquí: */}
        {user && user.rol === 'Cocinero' && ( // <-- CAMBIA 'cocina' por 'cocinero' si es necesario
          <Link to="/cocina">Vista de Cocina</Link>
        )}

        {/* Si tu enum usa 'administrador', cámbialo aquí: */}
        {user && user.rol === 'Administrador' && ( // <-- CAMBIA 'admin' por 'administrador' si es necesario
          <Link to="/admin">Administración</Link>
        )}
        {user && user.rol === 'Cajero' && ( // <-- AÑADE ESTE BLOQUE
          <Link to="/caja">Panel de Caja</Link>
        )}
        
        <button onClick={logout} className="btn btn-logout">
        Cerrar Sesión
        </button>
        </nav>
      
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}

export default App;