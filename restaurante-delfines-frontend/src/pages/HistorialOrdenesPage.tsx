import { useEffect, useState } from "react";
import apiClient from "../services/api";
import "./HistorialOrdenesPage.css";

interface DetalleOrden {
  cantidad: number;
  menuItem: { nombre: string; precio: number };
}

interface Orden {
  id: string;
  fechaHora: string;
  mesa: { numeroDeMesa: number };
  empleado: { nombreCompleto: string };
  total: number;
  estado: string;
  detalles: DetalleOrden[];
}

export default function HistorialOrdenesPage() {
  const [ordenes, setOrdenes] = useState<Orden[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cargarOrdenes = async () => {
    try {
      const res = await apiClient.get<Orden[]>("/ordenes/historial");
      setOrdenes(res.data);
    } catch {
      setError("No se pudieron cargar las órdenes.");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarOrdenes();
  }, []);

  if (cargando) return <p className="mensaje">Cargando órdenes...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="historial-container">
      <h2>📋 Historial de Órdenes</h2>
      <table className="tabla-ordenes">
        <thead>
          <tr>
            <th>Mesa</th>
            <th>Mesero</th>
            <th>Fecha / Hora</th>
            <th>Estado</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {ordenes.map((orden) => (
            <tr key={orden.id}>
              <td>#{orden.mesa.numeroDeMesa}</td>
              <td>{orden.empleado.nombreCompleto}</td>
              <td>{new Date(orden.fechaHora).toLocaleString()}</td>
              <td>
                <span
                  className={`estado ${
                    orden.estado === "En proceso"
                      ? "estado-proceso"
                      : orden.estado === "Servida"
                      ? "estado-servida"
                      : orden.estado === "Pagada"
                      ? "estado-pagada"
                      : "estado-cancelada"
                  }`}
                >
                  {orden.estado}
                </span>
              </td>
              <td>Q{orden.total.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
