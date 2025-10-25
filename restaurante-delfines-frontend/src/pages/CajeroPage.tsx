// En: src/pages/CajeroPage.tsx

import { ListaOrdenesServidas } from '../components/ListaOrdenesServidas';

export function CajeroPage() {
  return (
    <div>
      <h1>Panel de Caja</h1>
      <p>Órdenes pendientes de cobro.</p>

      <div className="seccion">
        {/* Aquí reutilizamos el mismo componente que tenía el mesero,
          pero ahora vive en su propia página.
        */}
        <ListaOrdenesServidas onMesaLiberada={() => {}} />
      </div>
    </div>
  );
}