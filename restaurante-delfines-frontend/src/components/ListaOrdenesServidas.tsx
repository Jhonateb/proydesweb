import { useState, useEffect } from 'react';
import apiClient from '../services/api';
import type { Mesa } from '../types/mesa';
import type { Empleado } from '../types/empleado';

interface OrdenServida {
    id: string;
    total: number;
    mesa: Mesa;
    empleado: Empleado;
}

// Creamos un prop para que este componente pueda "avisarle" a la página principal
// que una mesa ha sido liberada.
interface Props {
    onMesaLiberada: () => void;
}

export function ListaOrdenesServidas({ onMesaLiberada }: Props) {
    const [ordenes, setOrdenes] = useState<OrdenServida[]>([]);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchOrdenesServidas = async () => {
            try {
                const response = await apiClient.get<OrdenServida[]>('/ordenes/servidas');
                setOrdenes(response.data);
            } catch (err) {
                setError('No se pudieron cargar las órdenes para cobrar.');
            }
        };
        fetchOrdenesServidas();
    }, []);

    const handleMarcarComoPagada = async (ordenId: string) => {
        try {
            await apiClient.patch(`/ordenes/${ordenId}/estado`, { estado: 'Pagada' });
            // Removemos la orden de esta lista
            setOrdenes(prev => prev.filter(o => o.id !== ordenId));
            // Avisamos al componente padre para que actualice la lista de mesas libres
            onMesaLiberada();
        } catch (err) {
            setError('Error al marcar la orden como pagada.');
        }
    };

    if (ordenes.length === 0) {
        return <p>No hay órdenes listas para cobrar.</p>;
    }

    return (
        <div>
            <h3>Órdenes Listas para Cobrar</h3>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <table>
                <thead>
                    <tr>
                        <th>Mesa</th>
                        <th>Mesero</th>
                        <th>Total a Cobrar</th>
                        <th>Acción</th>
                    </tr>
                </thead>
                <tbody>
                    {ordenes.map(orden => (
                        <tr key={orden.id}>
                            <td>#{orden.mesa.numeroDeMesa}</td>
                            <td>{orden.empleado.nombreCompleto}</td>
                            <td>Q{orden.total}</td>
                            <td>
                                <button onClick={() => handleMarcarComoPagada(orden.id)}>
                                    Marcar como Pagada
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}