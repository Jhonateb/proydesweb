import { TomaDeOrdenes } from "../components/TomaDeOrdenes";
import { ListaOrdenesServidas } from "../components/ListaOrdenesServidas";
import { useState } from "react";

export function MeseroPage() {
    // Usamos un estado simple para forzar la recarga de la lista de mesas en TomaDeOrdenes
    const [key, setKey] = useState(0);

    const handleMesaLiberada = () => {
        // Cuando una mesa se libera, cambiamos la key del componente TomaDeOrdenes.
        // Esto fuerza a React a volver a montarlo, recargando así la lista de mesas libres.
        setKey(prevKey => prevKey + 1);
    };

    return (
        <div>
            <h1>Vista de Mesero</h1>
            <div className="seccion">
                {/* Pasamos la key para que se recargue */}
                <TomaDeOrdenes key={key} />
            </div>
            <hr style={{ margin: '40px 0' }} />
            <div className="seccion">
                <ListaOrdenesServidas onMesaLiberada={handleMesaLiberada} />
            </div>
        </div>
    );
}