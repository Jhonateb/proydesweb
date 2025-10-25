// En: src/pages/MeseroPage.tsx

import { TomaDeOrdenes } from "../components/TomaDeOrdenes";

export function MeseroPage() {

  return (
    <div>
      <h1>Vista de Mesero</h1>
      <div className="seccion">
        {/* Esta página ahora solo se encarga de tomar órdenes */}
        <TomaDeOrdenes />
      </div>

      {/* La sección <ListaOrdenesServidas> y el <hr> 
        se eliminaron de aquí porque ahora le pertenecen 
        a la CajeroPage.
      */}
    </div>
  );
}