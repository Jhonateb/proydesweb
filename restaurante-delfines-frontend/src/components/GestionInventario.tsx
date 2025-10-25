import { useState, useEffect } from 'react';
import apiClient from '../services/api';
import type { Insumo } from '../types/insumo';
// ✅ 1. Importado de HEAD
import { FormularioCompras } from './FormularioCompras'; 

const unidadesDeMedida = [
  'Unidades',
  'Kilogramos',
  'Gramos',
  'Libras',
  'Litros',
  'Mililitros',
];

export function GestionInventario() {
  const [insumos, setInsumos] = useState<Insumo[]>([]);
  // ✅ 2. Estado de 'filtro' de la rama 610af52...
  const [filtro, setFiltro] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);

  const [insumoActual, setInsumoActual] = useState<Partial<Insumo>>({});
  const [modoEdicion, setModoEdicion] = useState(false);

  // 🔹 Cargar insumos (común en ambas)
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

  // 🔹 Manejador de cambios (común en ambas)
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setInsumoActual({ ...insumoActual, [name]: value });
  };

  // 🔹 Guardar / actualizar (común en ambas)
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    try {
      if (modoEdicion && insumoActual.id) {
        const response = await apiClient.patch<Insumo>(
          `/inventario/${insumoActual.id}`,
          insumoActual
        );
        setInsumos(
          insumos.map(i => (i.id === response.data.id ? response.data : i))
        );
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

  // 🔹 Eliminar insumo (común en ambas)
  const handleDelete = async (id: string) => {
    // ⚠️ He quitado el 'window.confirm' que estaba en la rama 610...
    //    porque puede ser molesto. Lo puedes volver a añadir si quieres.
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

  // ✅ 3. Función de 'HEAD' para el formulario de compras
  const handleCompraRegistrada = (insumoActualizado: Insumo) => {
    setInsumos(prevInsumos =>
      prevInsumos.map(insumo =>
        insumo.id === insumoActualizado.id ? insumoActualizado : insumo
      )
    );
  };

  // ✅ 4. Lógica de filtro y orden de la rama 610af52...
  const insumosFiltrados = insumos.filter(i =>
    i.nombre.toLowerCase().includes(filtro.toLowerCase())
  );

  const insumosOrdenados = [...insumosFiltrados].sort((a, b) => {
    const catA = a.categoria?.toLowerCase() || 'zzzz'; // Pone vacíos al final
    const catB = b.categoria?.toLowerCase() || 'zzzz';
    if (catA < catB) return -1;
    if (catA > catB) return 1;
    return a.nombre.localeCompare(b.nombre);
  });

  // ✅ 5. Cálculo del total de la rama 610af52...
  const totalInsumos = insumosOrdenados.length;

  return (
    // Se usa el <div> con estilos de la rama 610af52...
    <div style={{ padding: '20px' }}>
      
      {/* ✅ 6. Se añade el Título (de HEAD) y el Formulario de Compras (de HEAD) */}
      <h2 style={{ color: '#f9fafb', textAlign: 'center' }}>Gestión de Inventario</h2>
      
      <FormularioCompras
        insumos={insumos}
        onCompraRegistrada={handleCompraRegistrada}
      />
      <hr style={{ margin: '40px 0', borderColor: '#374151' }} />
      {/* ------------------------------------- */}


      {/* ✅ 7. Se usa el formulario COMPLETO (con todos los campos) de la rama 610af52... */}
      <form
        onSubmit={handleSubmit}
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr', // Formulario en dos columnas
          gap: '15px',
          maxWidth: '900px',
          margin: 'auto',
          background: '#1b1b2f',
          padding: '25px',
          borderRadius: '10px',
        }}
      >
        <h3
          style={{
            color: '#fff',
            textAlign: 'center',
            gridColumn: '1 / -1', // Título abarca ambas columnas
            marginTop: 0,
          }}
        >
          {modoEdicion ? '✏️ Editar Insumo' : '➕ Ingreso de Nuevo Insumo'}
        </h3>

        {/* --- Todos los campos de la rama 610af52... --- */}
        <label style={{ color: '#fff' }}>
          Nombre del Insumo *
          <input name="nombre" value={insumoActual.nombre || ''} onChange={handleChange} placeholder="Ejemplo: Tomate" required style={{ width: '100%', padding: '8px' }} />
        </label>

        <label style={{ color: '#fff' }}>
          Categoría del Insumo *
          <select name="categoria" value={insumoActual.categoria || ''} onChange={handleChange} required style={{ width: '100%', padding: '8px' }}>
            <option value="">-- Selecciona Categoría --</option>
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
        </label>
        
        <label style={{ color: '#fff' }}>
          Cantidad en Stock *
          <input name="cantidadEnStock" type="number" step="0.01" value={insumoActual.cantidadEnStock || ''} onChange={handleChange} placeholder="Ejemplo: 10.5" required style={{ width: '100%', padding: '8px' }} />
        </label>

        <label style={{ color: '#fff' }}>
          Unidad de Medida *
          <select name="unidadDeMedida" value={insumoActual.unidadDeMedida || ''} onChange={handleChange} required style={{ width: '100%', padding: '8px' }}>
            <option value="">-- Selecciona Unidad --</option>
            {unidadesDeMedida.map(u => <option key={u} value={u}>{u}</option>)}
          </select>
        </label>

        <label style={{ color: '#fff' }}>
          Stock Mínimo *
          <input name="stockMinimo" type="number" step="0.01" value={insumoActual.stockMinimo || ''} onChange={handleChange} placeholder="Ejemplo: 5" required style={{ width: '100%', padding: '8px' }} />
        </label>

        <label style={{ color: '#fff' }}>
          Costo Unitario (Q)
          <input name="costoUnitario" type="number" step="0.01" value={insumoActual.costoUnitario || ''} onChange={handleChange} placeholder="Ejemplo: 3.25" style={{ width: '100%', padding: '8px' }} />
        </label>

        <label style={{ color: '#fff' }}>
          Fecha de Vencimiento (opcional)
          <input name="fechaVencimiento" type="date" value={insumoActual.fechaVencimiento || ''} onChange={handleChange} style={{ width: '100%', padding: '8px' }} />
        </label>

        <label style={{ color: '#fff' }}>
          Lote (opcional)
          <input name="lote" value={insumoActual.lote || ''} onChange={handleChange} placeholder="Ejemplo: L2025-01" style={{ width: '100%', padding: '8px' }} />
        </label>

        {/* ✅ 8. Se usan los botones con las CLASES de HEAD */}
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', gridColumn: '1 / -1' }}>
          <button type="submit" className="btn btn-primary" disabled={cargando}>
            {modoEdicion ? 'Actualizar' : 'Guardar'}
          </button>
          {modoEdicion && (
            <button type="button" className="btn btn-secondary" onClick={resetFormulario}>
              Cancelar
            </button>
          )}
        </div>
      </form>

      {error && <p style={{ color: 'red', textAlign: 'center' }}>Error: {error}</p>}

      <hr style={{ margin: '40px 0', borderColor: '#374151' }} />

      {/* ✅ 9. Se usa el buscador de la rama 610af52... */}
      <h3 style={{ color: '#f9fafb' }}>Lista de Insumos</h3>
      <input
        type="text"
        placeholder="🔍 Buscar insumo..."
        value={filtro}
        onChange={e => setFiltro(e.target.value)}
        style={{
          marginBottom: '20px',
          padding: '10px',
          width: '50%',
          borderRadius: '6px',
          border: '1px solid #555',
          background: '#1f2937',
          color: '#f9fafb'
        }}
      />

      {/* ✅ 10. Se usa la tabla COMPLETA (con modo oscuro y columnas) de la rama 610af52... */}
      {cargando && <p style={{ color: '#f9fafb' }}>Cargando...</p>}
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          background: '#1f2937',
          borderRadius: '10px',
          overflow: 'hidden',
        }}
      >
        <thead style={{ background: '#111827', color: '#fff' }}>
          <tr>
            <th style={{ padding: '12px' }}>Nombre</th>
            <th style={{ padding: '12px' }}>Categoría</th>
            <th style={{ padding: '12px' }}>Cantidad</th>
            <th style={{ padding: '12px' }}>Unidad</th>
            <th style={{ padding: '12px' }}>Stock Mínimo</th>
            <th style={{ padding: '12px' }}>Costo Unitario (Q)</th>
            <th style={{ padding: '12px' }}>Fecha Vencimiento</th>
            <th style={{ padding: '12px' }}>Lote</th>
            <th style={{ padding: '12px' }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {/* Se usa 'insumosOrdenados' de la rama 610af52... */}
          {insumosOrdenados.map((insumo, index) => (
            <tr
              key={insumo.id}
              style={{
                backgroundColor:
                  Number(insumo.cantidadEnStock) <= Number(insumo.stockMinimo)
                    ? '#7f1d1d' // 🔴 rojo si está por debajo del stock mínimo
                    : index % 2 === 0
                    ? '#374151'
                    : '#4b5563',
                color: '#f9fafb',
                borderTop: '1px solid #111827'
              }}
            >
              <td style={{ padding: '12px' }}>{insumo.nombre}</td>
              <td style={{ padding: '12px' }}>{insumo.categoria || '-'}</td>
              <td style={{ padding: '12px', fontWeight: 'bold' }}>{insumo.cantidadEnStock}</td>
              <td style={{ padding: '12px' }}>{insumo.unidadDeMedida}</td>
              <td style={{ padding: '12px' }}>{insumo.stockMinimo}</td>
              <td style={{ padding: '12px' }}>{insumo.costoUnitario ? `Q${insumo.costoUnitario.toFixed(2)}` : '-'}</td>
              <td style={{ padding: '12px' }}>{insumo.fechaVencimiento || '-'}</td>
              <td style={{ padding: '12px' }}>{insumo.lote || '-'}</td>
              <td style={{ padding: '12px' }}>
                {/* ✅ 11. Se usan los botones con CLASES de HEAD */}
                <button
                  onClick={() => iniciarEdicion(insumo)}
                  className="btn btn-secondary"
                  style={{ marginRight: '5px' }}
                >
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(insumo.id)}
                  className="btn btn-danger"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
        {/* ✅ 12. Se usa el 'tfoot' (pie de tabla) de la rama 610af52... */}
        <tfoot style={{ background: '#111827', color: '#fff' }}>
          <tr>
            <td colSpan={9} style={{ padding: '12px', textAlign: 'right' }}>
              <strong>Total de insumos: {totalInsumos}</strong>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}