import { useState, useEffect } from 'react';
import apiClient from '../services/api';
import type { Insumo } from '../types/insumo';
import { FormularioCompras } from './FormularioCompras'; // <-- Importamos el nuevo formulario

// Unidades de medida para el formulario
const unidadesDeMedida = ['Unidades', 'Kilogramos', 'Gramos', 'Litros', 'Mililitros'];

export function GestionInventario() {
  const [insumos, setInsumos] = useState<Insumo[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);

  // Estados para el formulario
  const [insumoActual, setInsumoActual] = useState<Partial<Insumo>>({});
  const [modoEdicion, setModoEdicion] = useState(false);

  // Cargar insumos al iniciar el componente
  useEffect(() => {
    const fetchInsumos = async () => {
      setCargando(true);
      try {
        const response = await apiClient.get<Insumo[]>('/inventario');
        setInsumos(response.data);
      } catch (err) {
        setError('No se pudieron cargar los insumos.');
      } finally {
        setCargando(false);
      }
    };
    fetchInsumos();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setInsumoActual({ ...insumoActual, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    try {
      if (modoEdicion && insumoActual.id) {
        // --- Lógica de Actualización ---
        const response = await apiClient.patch<Insumo>(`/inventario/${insumoActual.id}`, insumoActual);
        setInsumos(insumos.map(i => i.id === response.data.id ? response.data : i));
      } else {
        // --- Lógica de Creación ---
        const response = await apiClient.post<Insumo>('/inventario', insumoActual);
        setInsumos([...insumos, response.data]);
      }
      resetFormulario();
    } catch (err: any) {
      const mensaje = err.response?.data?.message || 'Ocurrió un error.';
      setError(Array.isArray(mensaje) ? mensaje.join(', ') : mensaje);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('¿Seguro que quieres eliminar este insumo?')) return;

    try {
      await apiClient.delete(`/inventario/${id}`);
      setInsumos(insumos.filter(i => i.id !== id));
    } catch (err) {
      setError('No se pudo eliminar el insumo.');
    }
  };
  
  const iniciarEdicion = (insumo: Insumo) => {
    setModoEdicion(true);
    setInsumoActual(insumo);
  };
  
  const resetFormulario = () => {
    setModoEdicion(false);
    setInsumoActual({});
  };

  // Función para actualizar la lista cuando se registra una compra
  const handleCompraRegistrada = (insumoActualizado: Insumo) => {
    setInsumos(prevInsumos => 
      prevInsumos.map(insumo => 
        insumo.id === insumoActualizado.id ? insumoActualizado : insumo
      )
    );
  };

  return (
    // --- ESTE DIV ENVUELVE TODO Y CORRIGE EL ERROR ---
    <div>
      <h2>Gestión de Inventario</h2>
      
      {/* --- FORMULARIO DE COMPRAS AÑADIDO --- */}
      <FormularioCompras 
        insumos={insumos} 
        onCompraRegistrada={handleCompraRegistrada} 
      />
      <hr style={{ margin: '40px 0' }} />
      {/* ------------------------------------- */}

      {/* --- Formulario de Creación/Edición --- */}
      <form onSubmit={handleSubmit}>
        <h3>{modoEdicion ? 'Editar Insumo' : 'Añadir Nuevo Insumo'}</h3>
        <input name="nombre" value={insumoActual.nombre || ''} onChange={handleChange} placeholder="Nombre del Insumo" required />
        <input name="cantidadEnStock" type="number" value={insumoActual.cantidadEnStock || ''} onChange={handleChange} placeholder="Cantidad en Stock" required />
        <select name="unidadDeMedida" value={insumoActual.unidadDeMedida || ''} onChange={handleChange} required>
            <option value="">-- Selecciona Unidad --</option>
            {unidadesDeMedida.map(u => <option key={u} value={u}>{u}</option>)}
        </select>
        <input name="stockMinimo" type="number" value={insumoActual.stockMinimo || ''} onChange={handleChange} placeholder="Stock Mínimo" required />
        
        {/* --- BOTONES CON ESTILO --- */}
        <button type="submit" className="btn btn-primary">
          {modoEdicion ? 'Actualizar' : 'Guardar'}
        </button>
        {modoEdicion && 
          <button type="button" className="btn btn-secondary" onClick={resetFormulario} style={{ marginLeft: '10px' }}>
            Cancelar
          </button>
        }
      </form>
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      
      <hr style={{ margin: '40px 0' }} />
      
      {/* --- Lista de Insumos --- */}
      <h3>Lista de Insumos</h3>
      {cargando && <p>Cargando...</p>}
      <table>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Cantidad</th>
            <th>Unidad</th>
            <th>Stock Mínimo</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {insumos.map(insumo => (
            <tr key={insumo.id}>
              <td>{insumo.nombre}</td>
              <td>{insumo.cantidadEnStock}</td>
              <td>{insumo.unidadDeMedida}</td>
              <td>{insumo.stockMinimo}</td>
              <td>
                {/* --- BOTONES CON ESTILO --- */}
                <button onClick={() => iniciarEdicion(insumo)} className="btn btn-secondary">Editar</button>
                <button onClick={() => handleDelete(insumo.id)} className="btn btn-danger" style={{ marginLeft: '5px' }}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div> // --- ESTE ES EL DIV DE CIERRE ---
  );
}