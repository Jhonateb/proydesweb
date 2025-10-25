import { useEffect, useState } from "react";
import apiClient from "../services/api";
import "./CobrosPage.css";

interface DetalleOrden {
  cantidad: number;
  menuItem: { nombre: string; precio: number };
}

interface Orden {
  id: string;
  mesa: { numeroDeMesa: number };
  empleado: { nombreCompleto: string };
  total: number;
  estado: string;
  detalles: DetalleOrden[];
}

export default function CobrosPage() {
  const [ordenes, setOrdenes] = useState<Orden[]>([]);
  const [ordenSeleccionada, setOrdenSeleccionada] = useState<Orden | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cargarOrdenes = async () => {
    try {
      setCargando(true);
      const res = await apiClient.get<Orden[]>("/ordenes/servidas");
      setOrdenes(res.data);
    } catch {
      setError("No se pudieron cargar las órdenes servidas.");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarOrdenes();
  }, []);

  const marcarComoPagada = async (id: string) => {
  try {
    await apiClient.patch(`/ordenes/${id}/estado`, { estado: "Pagada" });

    const confirmar = window.confirm("✅ Orden marcada como pagada.\n\n¿Desea imprimir comprobante?");
    if (confirmar && ordenSeleccionada) {
      generarComprobante(ordenSeleccionada);
    }

    setOrdenSeleccionada(null);
    cargarOrdenes();
  } catch (error) {
    console.error(error);
    alert("❌ Error al marcar como pagada.");
  }
};
const generarComprobante = (orden: any) => {
  const ventana = window.open("", "_blank", "width=400,height=600");

  if (!ventana) return;

  const fechaActual = new Date().toLocaleString();

  const contenido = `
    <html>
    <head>
      <title>Comprobante de Pago</title>
      <style>
        body { font-family: Arial, sans-serif; text-align: center; padding: 20px; color: #222; }
        h1 { color: #0077b6; margin-bottom: 5px; }
        .logo { width: 70px; margin-bottom: 10px; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; }
        th, td { padding: 6px; border-bottom: 1px solid #ddd; font-size: 14px; text-align: left; }
        th { background-color: #f0f0f0; }
        .total { font-weight: bold; font-size: 16px; margin-top: 10px; }
        .footer { margin-top: 20px; font-size: 13px; color: #555; }
      </style>
    </head>
    <body>
      <img class="logo" src="https://cdn-icons-png.flaticon.com/512/616/616510.png" alt="Logo Delfín">
      <h1>Restaurante Los Delfines</h1>
      <p><strong>Dirección:</strong> Huehuetenango, Huehuetenango</p>
      <p><strong>Fecha:</strong> ${fechaActual}</p>

      <h3>Detalle de Orden</h3>
      <p><strong>Mesa:</strong> #${orden.mesa.numeroDeMesa || "N/A"}</p>
      <p><strong>Mesero:</strong> ${orden.empleado?.nombre || "Desconocido"}</p>

      <table>
        <thead>
          <tr>
            <th>Cant.</th>
            <th>Producto</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          ${
            orden.detalles
              ?.map(
                (d: any) => `
                <tr>
                  <td>${d.cantidad}</td>
                  <td>${d.producto?.nombre || "Producto"}</td>
                  <td>Q${(Number(d.producto?.precio) * d.cantidad).toFixed(2)}</td>
                </tr>`
              )
              .join("") || ""
          }
        </tbody>
      </table>

      <p class="total">Total a pagar: <strong>Q${Number(orden.total).toFixed(2)}</strong></p>
      <p class="footer">¡Gracias por su visita! 🐬</p>
      <script>window.print();</script>
    </body>
    </html>
  `;

  ventana.document.write(contenido);
  ventana.document.close();
};



  if (cargando) return <p className="mensaje">Cargando órdenes...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="cobros-container">
      <h2>Órdenes Pendientes de Cobro</h2>

      <div className="cobros-grid">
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
                <p>Mesero: {orden.empleado.nombreCompleto}</p>
                <strong>Total: Q{Number(orden.total).toFixed(2)}</strong>

              </div>
            ))
          )}
        </div>

        <div className="detalle-orden">
          {ordenSeleccionada ? (
            <>
              <h3>Detalles de la Orden</h3>
              <p><strong>Mesa:</strong> #{ordenSeleccionada.mesa.numeroDeMesa}</p>
              <p><strong>Mesero:</strong> {ordenSeleccionada.empleado.nombreCompleto}</p>
              <hr />
              {ordenSeleccionada.detalles.map((d, i) => (
                <div key={i} className="detalle-item">
                  <span>{d.cantidad}x {d.menuItem.nombre}</span>
                  <span>Q{(d.menuItem.precio * d.cantidad).toFixed(2)}</span>
                </div>
              ))}
              <hr />
              <h4>Total: Q{Number(ordenSeleccionada.total).toFixed(2)}</h4>

              <button className="btn-pagar" onClick={() => marcarComoPagada(ordenSeleccionada.id)}>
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

