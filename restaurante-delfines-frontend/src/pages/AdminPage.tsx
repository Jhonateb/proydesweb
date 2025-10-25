import { useState } from 'react';
import { GestionEmpleados } from '../components/GestionEmpleados';
import { GestionInventario } from '../components/GestionInventario';
import { GestionMenu } from '../components/GestionMenu';
import { GestionMesas } from '../components/GestionMesas';
import { GestionMenuInsumos } from '../components/GestionMenuInsumos';

// 1. Ya NO importamos './AdminPage.css'

// 2. Definimos los "tipos" de vistas que podemos mostrar
type AdminView = 'empleados' | 'inventario' | 'menu' | 'mesas' | 'menu-insumos';

export function AdminPage() {
  // 3. Estado para saber qué vista está activa
  const [vistaActual, setVistaActual] = useState<AdminView>('empleados');

  // 4. Función para renderizar el componente correcto
  const renderVista = () => {
    switch (vistaActual) {
      case 'empleados':
        return <GestionEmpleados />;
      case 'inventario':
        return <GestionInventario />;
      case 'mesas':
        return <GestionMesas />;
      case 'menu':
        return <GestionMenu />;
      case 'menu-insumos':
        return <GestionMenuInsumos />;
      default:
        return <GestionEmpleados />;
    }
  };

  // 5. Estilos en línea (inline <style>)
  //    Esto reemplaza el archivo .css importado y evita errores
  const AdminPageStyles = `
    .admin-layout {
      display: grid;
      grid-template-columns: 260px 1fr; /* Columna 1 (menú) de 260px, Columna 2 (contenido) el resto */
      gap: 2rem;
      align-items: flex-start;
    }
    
    .admin-menu {
      background-color: #0B0C10; /* Un poco más oscuro que el fondo del contenido (de App.css) */
      padding: 1.5rem;
      border-radius: 10px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
      position: sticky; /* Para que el menú se quede fijo si el contenido es largo */
      top: 2rem; 
    }
    
    .admin-menu h3 {
      color: #66fcf1; /* Color turquesa de tu tema (de App.css) */
      margin-top: 0;
      margin-bottom: 1.5rem;
      border-bottom: 2px solid #45a29e;
      padding-bottom: 1rem;
    }
    
    .admin-menu button {
      display: block;
      width: 100%;
      padding: 12px 15px;
      margin-bottom: 10px;
      
      background-color: transparent;
      color: #C5C6C7; /* Color de texto general (de App.css) */
      
      border: none;
      border-radius: 8px;
      cursor: pointer;
      
      text-align: left;
      font-size: 0.95rem;
      font-weight: 600;
      
      transition: all 0.3s ease;
    }
    
    .admin-menu button:hover {
      background-color: #1f2833; /* Color de fondo del .content (de App.css) */
      color: #66fcf1; /* Color turquesa */
    }
    
    /* Estilo para el botón que está activo */
    .admin-menu button.active {
      background-color: #45a29e; /* Color verde/turquesa sólido */
      color: #0B0C10; /* Color del fondo principal (oscuro) */
      font-weight: 700;
      box-shadow: 0 4px 10px rgba(69, 162, 158, 0.3);
    }
    
    .admin-content {
      /* El contenido principal no necesita fondo, 
        ya que toma el de .content en App.css 
      */
      min-width: 0; /* Arregla problemas de overflow si las tablas son muy anchas */
    }
    
    /* Adaptación para móviles: menú arriba, contenido abajo */
    @media (max-width: 768px) {
      .admin-layout {
        grid-template-columns: 1fr; /* Una sola columna */
      }
    
      .admin-menu {
        position: static; /* El menú ya no se queda fijo */
        display: flex;
        flex-wrap: wrap; /* Los botones pasan a la siguiente línea si no caben */
        justify-content: center;
      }
      
      .admin-menu h3 {
        width: 100%;
        text-align: center;
        border-bottom: none;
        margin-bottom: 1rem;
      }
    
      .admin-menu button {
        width: auto; /* Los botones ocupan su propio espacio */
        flex-grow: 1;
      }
    }
  `;

  return (
    <>
      {/* 6. Inyectamos los estilos en el DOM */}
      <style>{AdminPageStyles}</style>
      
      {/* 7. Layout de CSS Grid para el menú y el contenido */}
      <div className="admin-layout">
        
        {/* --- Menú Lateral --- */}
        <nav className="admin-menu">
          <h3>Panel de Admin</h3>
          <button 
            className={vistaActual === 'empleados' ? 'active' : ''}
            onClick={() => setVistaActual('empleados')}
          >
            👥 Gestión de Empleados
          </button>
          <button 
            className={vistaActual === 'inventario' ? 'active' : ''}
            onClick={() => setVistaActual('inventario')}
          >
            📦 Gestión de Inventario
          </button>
          <button 
            className={vistaActual === 'menu' ? 'active' : ''}
            onClick={() => setVistaActual('menu')}
          >
            🍽️ Gestión de Menú
          </button>
          <button 
            className={vistaActual === 'mesas' ? 'active' : ''}
            onClick={() => setVistaActual('mesas')}
          >
            🪑 Gestión de Mesas
          </button>
          <button 
            className={vistaActual === 'menu-insumos' ? 'active' : ''}
            onClick={() => setVistaActual('menu-insumos')}
          >
            🔗 Asignar Insumos
          </button>
        </nav>

        {/* --- Contenido Principal --- */}
        <main className="admin-content">
          {/* 8. Renderiza solo el componente activo */}
          {renderVista()}
        </main>
      </div>
    </>
  );
}