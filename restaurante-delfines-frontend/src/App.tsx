import { Link, Outlet } from 'react-router-dom';
import './App.css';

function App() {
  return (
    <div>
      <nav className="navbar">
        <Link to="/">Tomar Orden (Mesero)</Link>
        <Link to="/cocina">Vista de Cocina</Link>
        <Link to="/admin">Administración</Link>
      </nav>
      <main className="content">
        {/* Aquí es donde React Router renderizará la página actual */}
        <Outlet />
      </main>
    </div>
  );
}

export default App;