import { useState, useEffect } from 'react';
import apiClient from '../services/api';
import './CocinaPage.css';

// Definimos la interfaz de la orden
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
  const [cargando, setCargando] = useState(true);

  const fetchOrdenes = async () => {
    try {
      const response = await apiClient.get<OrdenConDetalles[]>('/ordenes/activas');
      setOrdenesActivas(response.data);
    } catch (err) {
      setError('No se pudieron cargar las órdenes activas.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    fetchOrdenes();
    const intervalId = setInterval(fetchOrdenes, 30000); // Actualiza cada 30 segundos
    return () => clearInterval(intervalId);
  }, []);

  const handleMarcarComoServida = async (ordenId: string) => {
    try {
      await apiClient.patch(`/ordenes/${ordenId}/estado`, { estado: 'Servida' });
      setOrdenesActivas(prev => prev.filter(o => o.id !== ordenId));
    } catch {
      setError('Error al actualizar la orden. Inténtalo de nuevo.');
    }
  };

  if (cargando) return <p className="loading-text">Cargando órdenes...</p>;

  return (
    <div className="cocina-container">
      <header className="cocina-header">
        <h2>👨‍🍳 Órdenes para Cocina</h2>
        <p>Visualiza y marca las órdenes que ya fueron servidas</p>
      </header>

      {error && <p className="error-msg">{error}</p>}

      {ordenesActivas.length === 0 ? (
        <p className="no-ordenes">No hay órdenes activas en este momento.</p>
      ) : (
        <div className="cocina-grid">
          {ordenesActivas.map(orden => (
            <div key={orden.id} className="ticket-orden">
              <div className="ticket-header">
                <h3>Mesa #{orden.mesa.numeroDeMesa}</h3>
                <p className="hora">
                  🕒 {new Date(orden.fechaHora).toLocaleTimeString()}
                </p>
              </div>

              <ul className="detalle-lista">
                {orden.detalles.map(detalle => (
                  <li key={detalle.menuItem.nombre}>
                    <strong>{detalle.cantidad}x</strong> {detalle.menuItem.nombre}
                  </li>
                ))}
              </ul>

              <div className="ticket-footer">
                <button
                  className="btn-servida"
                  onClick={() => handleMarcarComoServida(orden.id)}
                >
                  ✅ Marcar como Servida
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
