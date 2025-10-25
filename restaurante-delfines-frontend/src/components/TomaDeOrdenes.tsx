import { useState, useEffect, useMemo } from "react";
import apiClient from "../services/api";
import type { Mesa } from "../types/mesa";
import type { MenuItem } from "../types/menuItem";
import type { DetalleOrdenParaCrear } from "../types/orden";
import "./TomaDeOrdenes.css";

export function TomaDeOrdenes() {
  const [mesas, setMesas] = useState<Mesa[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [mesaSeleccionada, setMesaSeleccionada] = useState<string>("");
  const [empleadoSeleccionado, setEmpleadoSeleccionado] = useState<string>("");
  const [detallesOrden, setDetallesOrden] = useState<DetalleOrdenParaCrear[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarDatosIniciales = async () => {
      try {
        const [resMesas, resMenu] = await Promise.all([
          apiClient.get<Mesa[]>("/mesas"),
          apiClient.get<MenuItem[]>("/menu"),
        ]);
        setMesas(resMesas.data.filter((m) => m.estado === "Libre"));
        setMenuItems(resMenu.data);
      } catch {
        setError("No se pudieron cargar los datos para tomar la orden.");
      } finally {
        setCargando(false);
      }
    };

    cargarDatosIniciales();

    // ✅ Autoselecciona el mesero desde el localStorage
    const rol = localStorage.getItem("rol");
    const idEmpleado = localStorage.getItem("empleadoId");

    if (rol === "Mesero" && idEmpleado) {
      setEmpleadoSeleccionado(idEmpleado);
    }
  }, []);

  const agregarAlCarrito = (item: MenuItem) => {
    setDetallesOrden((prev) => {
      const itemExistente = prev.find((d) => d.menuItemId === item.id);
      if (itemExistente) {
        return prev.map((d) =>
          d.menuItemId === item.id
            ? { ...d, cantidad: d.cantidad + 1 }
            : d
        );
      }
      return [
        ...prev,
        { menuItemId: item.id, cantidad: 1, nombre: item.nombre, precio: item.precio },
      ];
    });
  };

  const totalOrden = useMemo(
    () => detallesOrden.reduce((t, i) => t + i.precio * i.cantidad, 0),
    [detallesOrden]
  );

  const handleSubmitOrden = async () => {
    if (!mesaSeleccionada || detallesOrden.length === 0) {
  setError('Debes seleccionar una mesa y añadir al menos un producto.');
  return;
}

// Si el empleado no está cargado aún, intenta obtenerlo desde localStorage
let empleadoId = empleadoSeleccionado;
if (!empleadoId) {
  empleadoId = localStorage.getItem('empleadoId') || '';
}
if (!empleadoId) {
  setError('No se pudo identificar al mesero de la sesión.');
  return;
}


    const ordenParaEnviar = {
  mesaId: mesaSeleccionada,
  empleadoId: empleadoId, // 👈 ahora seguro tiene valor
  detalles: detallesOrden.map(({ menuItemId, cantidad }) => ({ menuItemId, cantidad })),
};


    try {
      await apiClient.post("/ordenes", ordenParaEnviar);
      alert("¡Orden creada con éxito!");
      setMesaSeleccionada("");
      setDetallesOrden([]);
      setMesas((prev) => prev.filter((m) => m.id !== mesaSeleccionada));
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al crear la orden.");
    }
  };

  if (cargando) return <p>Cargando datos...</p>;

  return (
    <div className="toma-container">
      <div className="toma-header">
        <h2>Toma de Órdenes</h2>
        <p>Selecciona una mesa y agrega los productos del menú</p>
      </div>

      {error && <p className="error-msg">{error}</p>}

      <div className="selector-container">
        <select
          value={mesaSeleccionada}
          onChange={(e) => setMesaSeleccionada(e.target.value)}
          required
        >
          <option value="">-- Seleccionar Mesa Libre --</option>
          {mesas.map((m) => (
            <option key={m.id} value={m.id}>
              Mesa #{m.numeroDeMesa}
            </option>
          ))}
        </select>

        <input
          type="text"
          value={localStorage.getItem("nombre") || "Mesero no identificado"}
          disabled
          className="input-disabled"
        />
      </div>

      <div className="toma-seccion">
        <div className="card">
          <h3>Menú</h3>
<<<<<<< HEAD
          {menuItems.map(item => (
            <div key={item.id}>
              {item.nombre} (Q{item.precio})
              <button onClick={() => agregarAlCarrito(item)} className="btn btn-add">+</button>
=======
          {menuItems.map((item) => (
            <div key={item.id} className="menu-item">
              <span>{item.nombre}</span>
              <span className="price">Q{item.precio}</span>
              <button onClick={() => agregarAlCarrito(item)}>Agregar</button>
>>>>>>> 610af52148c32b6b27b7768bb9c2c92b3b032d19
            </div>
          ))}
        </div>

        <div className="card orden-actual">
          <h3>Orden Actual</h3>
          {detallesOrden.length === 0 ? (
            <p>No hay productos agregados.</p>
          ) : (
            detallesOrden.map((item) => (
              <div key={item.menuItemId}>
                {item.cantidad}x {item.nombre} - Q{(item.cantidad * item.precio).toFixed(2)}
              </div>
            ))
          )}
          <hr />
          <strong>Total: Q{totalOrden.toFixed(2)}</strong>
          <br />
<<<<<<< HEAD
          <button onClick={handleSubmitOrden} className="btn btn-primary">Crear Orden</button>
=======
          <button className="btn-crear" onClick={handleSubmitOrden}>
            Crear Orden
          </button>
>>>>>>> 610af52148c32b6b27b7768bb9c2c92b3b032d19
        </div>
      </div>
    </div>
  );
}
