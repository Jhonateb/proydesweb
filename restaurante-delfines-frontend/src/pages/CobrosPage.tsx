import { useEffect, useState } from "react";
import apiClient from "../services/api";
import "./CobrosPage.css";

interface DetalleOrden {
  id: string;
  nombre: string;
  cantidad: number;
  precio: number;
}

interface Orden {
  id: string;
  mesa: { numeroDeMesa: number };
  mesero: { nombreCompleto: string };
  total: number;
  estado: string;
  detalles: DetalleOrden[];
}

export default function CobrosPage() {
  const [ordenes, setOrdenes] = useState<Orden[]>([]);
  const [ordenSeleccionada, setOrdenSeleccionada] = useState<Orden | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 🧭 Cargar órdenes pendientes
  const cargarOrdenes = async () => {
    try {
      setCargando(true);
      const res = await apiClient.get<Orden[]>("/ordenes");
      const pendientes = res.data.filter(o => o.estado === "Pendiente" || o.estado === "En preparación");
      setOrdenes(pendientes);
    } catch (err) {
      console.error(err);
      setError("No se pudieron cargar las órdenes pendientes.");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarOrdenes();
  }, []);

  // 💵 Marcar una orden como pagada
  const marcarComoPagada = async (id: string) => {
    try {
      await apiClient.patch(`/ordenes/${id}`, { estado: "Pagada" });
      alert("✅ Orden marcada como pagada.");
      setOrdenSeleccionada(null);
      cargarOrdenes();
    } catch {
      alert("❌ Error al marcar como pagada.");
    }
  };

  if (cargando) return <p className="mensaje">Cargando órdenes...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="cobros-container">
      <h2>Órdenes Pendientes de Cobro</h2>

      <div className="cobros-grid">
        {/* Lista de órdenes */}
        <div className="lista-ordenes">
          {ordenes.length === 0 ? (
            <p>No hay órdenes pendientes.</p>
          ) : (
            ordenes.map((orden) => (
              <div
                key={orden.id}
                className={`orden-card ${ordenSeleccionada?.id === orden.id ? "activa" : ""}`}
                onClick={() => setOrdenSeleccionada(orden)}
              >
                <h4>Mesa #{orden.mesa.numeroDeMesa}</h4>
                <p>Mesero: {orden.mesero.nombreCompleto}</p>
                <strong>Total: Q{orden.total.toFixed(2)}</strong>
              </div>
            ))
          )}
        </div>

        {/* Detalles de la orden */}
        <div className="detalle-orden">
          {ordenSeleccionada ? (
            <>
              <h3>Detalles de la Orden</h3>
              <p><strong>Mesa:</strong> #{ordenSeleccionada.mesa.numeroDeMesa}</p>
              <p><strong>Mesero:</strong> {ordenSeleccionada.mesero.nombreCompleto}</p>
              <hr />
              {ordenSeleccionada.detalles.map((d) => (
                <div key={d.id} className="detalle-item">
                  <span>{d.cantidad}x {d.nombre}</span>
                  <span>Q{(d.precio * d.cantidad).toFixed(2)}</span>
                </div>
              ))}
              <hr />
              <h4>Total: Q{ordenSeleccionada.total.toFixed(2)}</h4>
              <button
                className="btn-pagar"
                onClick={() => marcarComoPagada(ordenSeleccionada.id)}
              >
                💵 Marcar como Pagada
              </button>
            </>
          ) : (
            <p className="mensaje">Selecciona una orden para ver los detalles.</p>
          )}
        </div>
      </div>
    </div>
  );
}
