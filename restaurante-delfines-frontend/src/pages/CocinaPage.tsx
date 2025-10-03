import { useState, useEffect } from 'react';
import apiClient from '../services/api';

// Mantenemos la misma interfaz
interface OrdenConDetalles {
    id: string;
    fechaHora: string;
    estado: string;
    total: number;
    mesa: { numeroDeMesa: number };
    detalles: {
        cantidad: number;
        menuItem: { nombre: string };
    }[];
}

export function CocinaPage() {
    const [ordenesActivas, setOrdenesActivas] = useState<OrdenConDetalles[]>([]);
    const [error, setError] = useState<string | null>(null);

    const fetchOrdenes = async () => {
        try {
            const response = await apiClient.get<OrdenConDetalles[]>('/ordenes/activas');
            setOrdenesActivas(response.data);
        } catch (err) {
            setError('No se pudieron cargar las órdenes activas.');
        }
    };

    useEffect(() => {
        fetchOrdenes();
        const intervalId = setInterval(fetchOrdenes, 30000); 
        return () => clearInterval(intervalId);
    }, []);

    // --- NUEVA FUNCIÓN ---
    const handleMarcarComoServida = async (ordenId: string) => {
        try {
            // Llamamos a nuestro nuevo endpoint del backend
            await apiClient.patch(`/ordenes/${ordenId}/estado`, { estado: 'Servida' });
            
            // Si la llamada es exitosa, removemos la orden de la vista de cocina
            setOrdenesActivas(prevOrdenes => prevOrdenes.filter(o => o.id !== ordenId));
        } catch (err) {
            setError('Error al actualizar la orden. Inténtalo de nuevo.');
        }
    };

    return (
        <div>
            <h1>Órdenes para Cocina</h1>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <div className="cocina-grid">
                {ordenesActivas.map(orden => (
                    <div key={orden.id} className="ticket-orden">
                        <h3>Mesa #{orden.mesa.numeroDeMesa}</h3>
                        <p>Hora: {new Date(orden.fechaHora).toLocaleTimeString()}</p>
                        <ul>
                            {orden.detalles.map(detalle => (
                                <li key={detalle.menuItem.nombre}>
                                    <strong>{detalle.cantidad}x</strong> {detalle.menuItem.nombre}
                                </li>
                            ))}
                        </ul>
                        {/* --- BOTÓN AÑADIDO --- */}
                        <button 
                            className="btn-servida" 
                            onClick={() => handleMarcarComoServida(orden.id)}
                        >
                            Marcar como Servida
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}