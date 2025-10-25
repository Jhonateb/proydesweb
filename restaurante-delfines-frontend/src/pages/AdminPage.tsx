import { GestionEmpleados } from '../components/GestionEmpleados';
import { GestionInventario } from '../components/GestionInventario';
import { GestionMenu } from '../components/GestionMenu';
import { GestionMesas } from '../components/GestionMesas';
import { GestionMenuInsumos } from '../components/GestionMenuInsumos'; // 👈 nuevo

export function AdminPage() {
  return (
    <div>
      <h1>Panel de Administración</h1>

      <div className="seccion">
        <GestionEmpleados />
      </div>
      <hr style={{ margin: '40px 0' }} />

      <div className="seccion">
        <GestionInventario />
      </div>
      <hr style={{ margin: '40px 0' }} />

      <div className="seccion">
        <GestionMesas />
      </div>
      <hr style={{ margin: '40px 0' }} />

      <div className="seccion">
        <GestionMenu />
      </div>
      <hr style={{ margin: '40px 0' }} />

      <div className="seccion">
        <GestionMenuInsumos />
      </div>
    </div>
  );
}
