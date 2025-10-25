import { useState, useEffect } from 'react';
import apiClient from '../services/api';
import type { Insumo } from '../types/insumo';
import { FormularioCompras } from './FormularioCompras'; 
// 1. Importamos el nuevo CSS
import './forms.css'; 

const unidadesDeMedida = [
  'Unidades', 'Kilogramos', 'Gramos', 'Libras', 'Litros', 'Mililitros',
];

export function GestionInventario() {
  const [insumos, setInsumos] = useState<Insumo[]>([]);
  const [filtro, setFiltro] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);
  const [insumoActual, setInsumoActual] = useState<Partial<Insumo>>({});
  const [modoEdicion, setModoEdicion] = useState(false);

  useEffect(() => {
    fetchInsumos();
  }, []);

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setInsumoActual({ ...insumoActual, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    try {
      if (modoEdicion && insumoActual.id) {
        const response = await apiClient.patch<Insumo>(`/inventario/${insumoActual.id}`, insumoActual);
        // Reemplaza el ítem actualizado en la lista
        setInsumos(insumos.map(i => (i.id === response.data.id ? response.data : i)));
      } else {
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

  const handleCompraRegistrada = (insumoActualizado: Insumo) => {
    setInsumos(prevInsumos =>
      prevInsumos.map(insumo =>
        insumo.id === insumoActualizado.id ? insumoActualizado : insumo
      )
    );
  };

  // Lógica de filtro y orden
  const insumosFiltrados = insumos.filter(i =>
    i.nombre.toLowerCase().includes(filtro.toLowerCase())
  );
  const insumosOrdenados = [...insumosFiltrados].sort((a, b) => {
    const catA = a.categoria?.toLowerCase() || 'zzzz';
    const catB = b.categoria?.toLowerCase() || 'zzzz';
    if (catA < catB) return -1;
    if (catA > catB) return 1;
    return a.nombre.localeCompare(b.nombre);
  });
  const totalInsumos = insumosOrdenados.length;

  return (
    <div>
      <h2 className="form-title">Gestión de Inventario</h2>
      
      {/* Formulario de Compras */}
      <FormularioCompras
        insumos={insumos}
        onCompraRegistrada={handleCompraRegistrada}
      />

      {/* Formulario de Creación/Edición */}
      <form onSubmit={handleSubmit} className="form-admin">
        <h3 className="form-title">
          {modoEdicion ? '✏️ Editar Insumo' : '➕ Añadir Nuevo Insumo'}
        </h3>
        {error && <p style={{ color: 'red' }}>Error: {error}</p>}
        
        {/* Usamos un grid más denso para este formulario */}
        <div className="form-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
          
          {/* Columna 1 */}
          <div>
            <label htmlFor="nombre">Nombre Insumo:</label>
            <input id="nombre" name="nombre" value={insumoActual.nombre || ''} onChange={handleChange} placeholder="Ej: Tomate" required />
          </div>
          <div>
            <label htmlFor="categoria">Categoría:</label>
            <select id="categoria" name="categoria" value={insumoActual.categoria || ''} onChange={handleChange} required>
              <option value="">-- Selecciona --</option>
              <option value="Frutas">Frutas</option>
              <option value="Verduras">Verduras</option>
              <option value="Carnes">Carnes</option>
              <option value="Lácteos">Lácteos</option>
              <option value="Granos y Harinas">Granos y Harinas</option>
              <option value="Bebidas">Bebidas</option>
              <option value="Condimentos">Condimentos</option>
              <option value="Limpieza">Limpieza</option>
              <option value="Otros">Otros</option>
            </select>
          </div>
          <div>
            <label htmlFor="cantidadEnStock">Cant. en Stock:</label>
            <input id="cantidadEnStock" name="cantidadEnStock" type="number" step="0.01" value={insumoActual.cantidadEnStock || ''} onChange={handleChange} placeholder="Ej: 10.5" required />
          </div>
          <div>
            <label htmlFor="unidadDeMedida">Unidad de Medida:</label>
            <select id="unidadDeMedida" name="unidadDeMedida" value={insumoActual.unidadDeMedida || ''} onChange={handleChange} required>
              <option value="">-- Selecciona --</option>
              {unidadesDeMedida.map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>

          {/* Columna 2 */}
          <div>
            <label htmlFor="stockMinimo">Stock Mínimo:</label>
            <input id="stockMinimo" name="stockMinimo" type="number" step="0.01" value={insumoActual.stockMinimo || ''} onChange={handleChange} placeholder="Ej: 5" required />
          </div>
          <div>
            <label htmlFor="costoUnitario">Costo Unitario (Q):</label>
            <input id="costoUnitario" name="costoUnitario" type="number" step="0.01" value={insumoActual.costoUnitario || ''} onChange={handleChange} placeholder="Ej: 3.25" />
          </div>
          <div>
            <label htmlFor="fechaVencimiento">Vencimiento (Opcional):</label>
            <input id="fechaVencimiento" name="fechaVencimiento" type="date" value={insumoActual.fechaVencimiento || ''} onChange={handleChange} />
          </div>
          <div>
            <label htmlFor="lote">Lote (Opcional):</label>
            <input id="lote" name="lote" value={insumoActual.lote || ''} onChange={handleChange} placeholder="Ej: L2025-01" />
          </div>
        </div>

        <div className="form-actions">
          {modoEdicion && (
            <button type="button" className="btn btn-secondary" onClick={resetFormulario}>
              Cancelar
            </button>
          )}
          <button type="submit" className="btn btn-primary" disabled={cargando}>
            {modoEdicion ? 'Actualizar' : 'Guardar Insumo'}
          </button>
        </div>
      </form>

      {/* Buscador y Lista de Insumos */}
      <h3 className="form-title" style={{ marginTop: '2rem', borderTop: '1px solid #1f2833', paddingTop: '1rem' }}>Lista de Insumos</h3>
      <input
        type="text"
        placeholder="🔍 Buscar insumo por nombre..."
        value={filtro}
        onChange={e => setFiltro(e.target.value)}
        style={{
          width: '100%',
          padding: '10px 12px',
          backgroundColor: '#1f2833',
          color: '#f9fafb',
          border: '1px solid #45a29e',
          borderRadius: '6px',
          boxSizing: 'border-box',
          fontSize: '0.95rem',
          marginBottom: '1rem'
        }}
      />
      {cargando && <p>Cargando...</p>}
      <table className="admin-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Categoría</th>
            <th>Stock</th>
            <th>Unidad</th>
            <th>Stock Mín.</th>
            <th>Costo (Q)</th>
            <th>Vencimiento</th>
            <th>Lote</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {insumosOrdenados.map(insumo => (
            <tr key={insumo.id} className={Number(insumo.cantidadEnStock) <= Number(insumo.stockMinimo) ? 'stock-bajo' : ''}>
              <td>{insumo.nombre}</td>
              <td>{insumo.categoria || '-'}</td>
              <td>{insumo.cantidadEnStock}</td>
              <td>{insumo.unidadDeMedida}</td>
              <td>{insumo.stockMinimo}</td>
              <td>{insumo.costoUnitario?.toFixed(2) || '-'}</td>
              <td>{insumo.fechaVencimiento || '-'}</td>
              <td>{insumo.lote || '-'}</td>
              <td>
                <button onClick={() => iniciarEdicion(insumo)} className="btn btn-secondary">Editar</button>
                <button onClick={() => handleDelete(insumo.id)} className="btn btn-danger">Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={9} style={{ textAlign: 'right' }}>
              <strong>Total de insumos: {totalInsumos}</strong>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}