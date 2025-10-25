import { useState, useEffect, useMemo } from 'react';
import apiClient from '../services/api';
import type { Mesa } from '../types/mesa';
import type { Empleado } from '../types/empleado';
import type { MenuItem } from '../types/menuItem';
import type { DetalleOrdenParaCrear } from '../types/orden';

export function TomaDeOrdenes() {
  // Estados para cargar los datos necesarios
  const [mesas, setMesas] = useState<Mesa[]>([]);
  const [empleados, setEmpleados] = useState<Empleado[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  
  // Estados para la orden actual
  const [mesaSeleccionada, setMesaSeleccionada] = useState<string>('');
  const [empleadoSeleccionado, setEmpleadoSeleccionado] = useState<string>('');
  const [detallesOrden, setDetallesOrden] = useState<DetalleOrdenParaCrear[]>([]);
  
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(true);

  // Cargar todos los datos necesarios al iniciar
  useEffect(() => {
    const cargarDatosIniciales = async () => {
      try {
        const [resMesas, resEmpleados, resMenu] = await Promise.all([
          apiClient.get<Mesa[]>('/mesas'),
          apiClient.get<Empleado[]>('/empleados'),
          apiClient.get<MenuItem[]>('/menu'),
        ]);
        setMesas(resMesas.data.filter(m => m.estado === 'Libre')); // Solo mostramos mesas libres
        setEmpleados(resEmpleados.data);
        setMenuItems(resMenu.data);
      } catch (err) {
        setError('No se pudieron cargar los datos para tomar la orden.');
      } finally {
        setCargando(false);
      }
    };
    cargarDatosIniciales();
  }, []);

  const agregarAlCarrito = (item: MenuItem) => {
    setDetallesOrden(prev => {
      const itemExistente = prev.find(d => d.menuItemId === item.id);
      if (itemExistente) {
        return prev.map(d => d.menuItemId === item.id ? { ...d, cantidad: d.cantidad + 1 } : d);
      }
      return [...prev, { menuItemId: item.id, cantidad: 1, nombre: item.nombre, precio: item.precio }];
    });
  };
  
  // Calculamos el total de la orden
  const totalOrden = useMemo(() => {
    return detallesOrden.reduce((total, item) => total + (item.precio * item.cantidad), 0);
  }, [detallesOrden]);

  const handleSubmitOrden = async () => {
    if (!mesaSeleccionada || !empleadoSeleccionado || detallesOrden.length === 0) {
      setError('Debes seleccionar una mesa, un empleado y añadir al menos un producto.');
      return;
    }
    setError(null);

    const ordenParaEnviar = {
      mesaId: mesaSeleccionada,
      empleadoId: empleadoSeleccionado,
      detalles: detallesOrden.map(({menuItemId, cantidad}) => ({menuItemId, cantidad})),
    };

    try {
      await apiClient.post('/ordenes', ordenParaEnviar);
      alert('¡Orden creada con éxito!');
      // Limpiar todo para la siguiente orden
      setMesaSeleccionada('');
      setEmpleadoSeleccionado('');
      setDetallesOrden([]);
      // Actualizar la lista de mesas para que la que se usó ahora aparezca ocupada (o desaparezca de la lista)
      setMesas(mesas.filter(m => m.id !== mesaSeleccionada));
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al crear la orden.');
    }
  };

  if (cargando) return <p>Cargando datos...</p>;

  return (
    <div>
      <h2>Toma de Órdenes</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      {/* SECCIÓN 1: SELECCIONAR MESA Y EMPLEADO */}
      <div>
        <select value={mesaSeleccionada} onChange={e => setMesaSeleccionada(e.target.value)} required>
          <option value="">-- Seleccionar Mesa Libre --</option>
          {mesas.map(m => <option key={m.id} value={m.id}>Mesa #{m.numeroDeMesa}</option>)}
        </select>
        <select value={empleadoSeleccionado} onChange={e => setEmpleadoSeleccionado(e.target.value)} required>
          <option value="">-- Seleccionar Mesero --</option>
          {empleados.filter(e => e.rol === 'Mesero').map(e => <option key={e.id} value={e.id}>{e.nombreCompleto}</option>)}
        </select>
      </div>

      <hr />

      <div style={{ display: 'flex', gap: '20px' }}>
        {/* SECCIÓN 2: MENÚ PARA AÑADIR PRODUCTOS */}
        <div style={{ flex: 1 }}>
          <h3>Menú</h3>
          {menuItems.map(item => (
            <div key={item.id}>
              {item.nombre} (Q{item.precio})
              <button onClick={() => agregarAlCarrito(item)} className="btn btn-add">+</button>
            </div>
          ))}
        </div>

        {/* SECCIÓN 3: ORDEN ACTUAL (CARRITO) */}
        <div style={{ flex: 1 }}>
          <h3>Orden Actual</h3>
          {detallesOrden.map(item => (
            <div key={item.menuItemId}>
              {item.cantidad}x {item.nombre} - Q{(item.cantidad * item.precio).toFixed(2)}
            </div>
          ))}
          <hr />
          <strong>Total: Q{totalOrden.toFixed(2)}</strong>
          <br />
          <button onClick={handleSubmitOrden} className="btn btn-primary">Crear Orden</button>
        </div>
      </div>
    </div>
  );
}