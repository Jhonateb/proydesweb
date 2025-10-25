<<<<<<< HEAD
import { useState, useEffect } from 'react';
import apiClient from '../services/api';
import type { Insumo } from '../types/insumo';
import { FormularioCompras } from './FormularioCompras'; // <-- Importamos el nuevo formulario
=======
  import { useState, useEffect } from 'react';
  import apiClient from '../services/api';
  import type { Insumo } from '../types/insumo';
>>>>>>> 610af52148c32b6b27b7768bb9c2c92b3b032d19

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
    const [filtro, setFiltro] = useState(''); // 🔍 filtro de búsqueda
    const [error, setError] = useState<string | null>(null);
    const [cargando, setCargando] = useState(false);

    const [insumoActual, setInsumoActual] = useState<Partial<Insumo>>({});
    const [modoEdicion, setModoEdicion] = useState(false);

    // 🔹 Cargar insumos desde el backend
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

    // 🔹 Manejador de cambios
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setInsumoActual({ ...insumoActual, [name]: value });
    };

    // 🔹 Guardar / actualizar
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setError(null);

      try {
        if (modoEdicion && insumoActual.id) {
          const response = await apiClient.patch<Insumo>(
            `/inventario/${insumoActual.id}`,
            insumoActual
          );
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

    // 🔹 Eliminar insumo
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

<<<<<<< HEAD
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
=======
    // 🔍 Filtrar resultados por nombre
    const insumosFiltrados = insumos.filter(i =>
  i.nombre.toLowerCase().includes(filtro.toLowerCase())
);  
    
    const insumosOrdenados = [...insumosFiltrados].sort((a, b) => {
    const catA = a.categoria?.toLowerCase() || '';
    const catB = b.categoria?.toLowerCase() || '';
    if (catA < catB) return -1;
    if (catA > catB) return 1;
    return a.nombre.localeCompare(b.nombre);
  });


    // 📊 Calcular total de insumos
    const totalInsumos = insumos.length;

    return (
      <div style={{ padding: '20px' }}>
        

        {/* --- Formulario de creación / edición --- */}
        <form
          onSubmit={handleSubmit}
          style={{
            display: 'grid',
            gap: '12px',
            maxWidth: '700px',
            margin: 'auto',
            background: '#1b1b2f',
            padding: '20px',
            borderRadius: '10px',
          }}
        >
          <h3 style={{ color: '#fff', textAlign: 'center' }}>
            {modoEdicion ? '✏️ Editar Insumo' : '➕ Ingreso de Nuevo Insumo'}
          </h3>

          <label style={{ color: '#fff' }}>
            Nombre del Insumo *
            <input
              name="nombre"
              value={insumoActual.nombre || ''}
              onChange={handleChange}
              placeholder="Ejemplo: Tomate"
              required
              style={{ width: '100%', padding: '5px' }}
            />
          </label>

          <label style={{ color: '#fff' }}>
            Cantidad en Stock *
            <input
              name="cantidadEnStock"
              type="number"
              step="0.01"
              value={insumoActual.cantidadEnStock || ''}
              onChange={handleChange}
              placeholder="Ejemplo: 10.5"
              required
              style={{ width: '100%', padding: '5px' }}
            />
          </label>

          <label style={{ color: '#fff' }}>
            Unidad de Medida *
            <select
              name="unidadDeMedida"
              value={insumoActual.unidadDeMedida || ''}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '5px' }}
            >
              <option value="">-- Selecciona Unidad --</option>
              {unidadesDeMedida.map(u => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </label>
          

          <label style={{ color: '#fff', display: 'block' }}>
  Categoría del Insumo *
  <select
    name="categoria"
    value={insumoActual.categoria || ""}
    onChange={handleChange}
    required
    style={{
      width: '100%',
      padding: '5px',
      marginTop: '5px',
      borderRadius: '5px',
      backgroundColor: '#1f2937',
      color: '#fff',
      border: '1px solid #374151',
    }}
  >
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
            Stock Mínimo *
            <input
              name="stockMinimo"
              type="number"
              step="0.01"
              value={insumoActual.stockMinimo || ''}
              onChange={handleChange}
              placeholder="Ejemplo: 5"
              required
              style={{ width: '100%', padding: '5px' }}
            />
          </label>

          <label style={{ color: '#fff' }}>
            Costo Unitario (Q)
            <input
              name="costoUnitario"
              type="number"
              step="0.01"
              value={insumoActual.costoUnitario || ''}
              onChange={handleChange}
              placeholder="Ejemplo: 3.25"
              style={{ width: '100%', padding: '5px' }}
            />
          </label>

          <label style={{ color: '#fff' }}>
            Fecha de Vencimiento (opcional)
            <input
              name="fechaVencimiento"
              type="date"
              value={insumoActual.fechaVencimiento || ''}
              onChange={handleChange}
              style={{ width: '100%', padding: '5px' }}
            />
          </label>

          <label style={{ color: '#fff' }}>
            Lote (opcional)
            <input
              name="lote"
              value={insumoActual.lote || ''}
              onChange={handleChange}
              placeholder="Ejemplo: L2025-01"
              style={{ width: '100%', padding: '5px' }}
            />
          </label>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            <button
              type="submit"
              style={{
                background: '#007bff',
                color: 'white',
                padding: '8px 16px',
                borderRadius: '5px',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              {modoEdicion ? 'Actualizar' : 'Guardar'}
            </button>
            {modoEdicion && (
              <button
                type="button"
                onClick={resetFormulario}
                style={{
                  background: '#6c757d',
                  color: 'white',
                  padding: '8px 16px',
                  borderRadius: '5px',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Cancelar
              </button>
            )}
          </div>
        </form>

        {error && <p style={{ color: 'red' }}>Error: {error}</p>}

        <hr />

        {/* --- BUSCADOR --- */}
        <input
          type="text"
          placeholder="🔍 Buscar insumo..."
          value={filtro}
          onChange={e => setFiltro(e.target.value)}
          style={{
            marginTop: '15px',
            marginBottom: '10px',
            padding: '8px',
            width: '50%',
            borderRadius: '6px',
            border: '1px solid #555',
          }}
        />

        {/* --- Tabla de Insumos --- */}
        <h3>Lista de Insumos</h3>
        {cargando && <p>Cargando...</p>}

        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            marginTop: '10px',
            background: '#1f2937',
            borderRadius: '10px',
            overflow: 'hidden',
          }}
        >
          <thead style={{ background: '#111827', color: '#fff' }}>
  <tr>
    <th style={{ padding: '10px' }}>Nombre</th>
    <th style={{ padding: '10px' }}>Categoría</th> 
    <th style={{ padding: '10px' }}>Cantidad</th>
    <th style={{ padding: '10px' }}>Unidad</th>
    <th style={{ padding: '10px' }}>Stock Mínimo</th>
    <th style={{ padding: '10px' }}>Costo Unitario (Q)</th>
    <th style={{ padding: '10px' }}>Fecha Vencimiento</th>
    <th style={{ padding: '10px' }}>Lote</th>
    <th style={{ padding: '10px' }}>Acciones</th>
  </tr>
</thead>


          <tbody>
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
                }}
              >
                <td style={{ padding: '10px' }}>{insumo.nombre}</td>
                <td style={{ padding: '10px' }}>{insumo.categoria || '-'}</td>
                <td style={{ padding: '10px' }}>{insumo.cantidadEnStock}</td>
                <td style={{ padding: '10px' }}>{insumo.unidadDeMedida}</td>
                <td style={{ padding: '10px' }}>{insumo.stockMinimo}</td>
                <td style={{ padding: '10px' }}>{insumo.costoUnitario || 0}</td>
                <td style={{ padding: '10px' }}>{insumo.fechaVencimiento || '-'}</td>
                <td style={{ padding: '10px' }}>{insumo.lote || '-'}</td>
                <td style={{ padding: '10px' }}>
                  <button
                    onClick={() => iniciarEdicion(insumo)}
                    style={{
                      background: '#2563eb',
                      color: 'white',
                      border: 'none',
                      padding: '4px 10px',
                      borderRadius: '5px',
                      marginRight: '5px',
                      cursor: 'pointer',
                    }}
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(insumo.id)}
                    style={{
                      background: '#dc2626',
                      color: 'white',
                      border: 'none',
                      padding: '4px 10px',
                      borderRadius: '5px',
                      cursor: 'pointer',
                    }}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

          {/* 📊 Total */}
          <tfoot style={{ background: '#111827', color: '#fff' }}>
            <tr>
              <td colSpan={9} style={{ padding: '10px', textAlign: 'right' }}>
                <strong>Total de insumos: {totalInsumos}</strong>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    );
  }

>>>>>>> 610af52148c32b6b27b7768bb9c2c92b3b032d19
