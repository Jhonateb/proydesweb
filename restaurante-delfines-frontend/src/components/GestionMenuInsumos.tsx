import { useEffect, useState } from 'react';
import apiClient from '../services/api';

export function GestionMenuInsumos() {
  const [menuItems, setMenuItems] = useState<any[]>([]);
  const [insumos, setInsumos] = useState<any[]>([]);
  const [asignaciones, setAsignaciones] = useState<any[]>([]);
  const [form, setForm] = useState({
    menuItemId: '',
    insumoId: '',
    cantidadUtilizada: '',
    unidad: '',
  });
  const [mensaje, setMensaje] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Cargar platillos e insumos
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [menuRes, insumoRes, asignacionesRes] = await Promise.all([
          apiClient.get('/menu'),
          apiClient.get('/inventario'),
          apiClient.get('/menu-insumo'),
        ]);
        setMenuItems(menuRes.data);
        setInsumos(insumoRes.data);
        setAsignaciones(asignacionesRes.data);
      } catch (err) {
        setError('No se pudieron cargar los datos.');
      }
    };
    fetchData();
  }, []);

  // Manejo del formulario
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMensaje(null);
    try {
      await apiClient.post('/menu-insumo', form);
      setMensaje('✅ Insumo asignado correctamente.');
      setForm({ menuItemId: '', insumoId: '', cantidadUtilizada: '', unidad: '' });
      const res = await apiClient.get('/menu-insumo');
      setAsignaciones(res.data);
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Error al asignar el insumo.';
      setError(Array.isArray(msg) ? msg.join(', ') : msg);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('¿Eliminar esta asignación?')) return;
    try {
      await apiClient.delete(`/menu-insumo/${id}`);
      setAsignaciones(asignaciones.filter(a => a.id !== id));
    } catch {
      setError('No se pudo eliminar la asignación.');
    }
  };

  return (
    <div>
      <h2>Asignar Insumos a Platillos</h2>

      {/* --- FORMULARIO --- */}
      <form onSubmit={handleSubmit}>
        <label>Platillo</label>
        <select name="menuItemId" value={form.menuItemId} onChange={handleChange} required>
          <option value="">-- Selecciona Platillo --</option>
          {menuItems.map(p => (
            <option key={p.id} value={p.id}>{p.nombre}</option>
          ))}
        </select>

        <label>Insumo</label>
        <select name="insumoId" value={form.insumoId} onChange={handleChange} required>
          <option value="">-- Selecciona Insumo --</option>
          {insumos.map(i => (
            <option key={i.id} value={i.id}>{i.nombre}</option>
          ))}
        </select>

        <label>Cantidad Utilizada</label>
        <input
          type="number"
          step="0.01"
          name="cantidadUtilizada"
          value={form.cantidadUtilizada}
          onChange={handleChange}
          placeholder="Ejemplo: 0.25"
          required
        />

        <label>Unidad</label>
        <input
          name="unidad"
          value={form.unidad}
          onChange={handleChange}
          placeholder="Ej: Gramos, Libras, Litros"
          required
        />

        <button type="submit">Asignar Insumo</button>
      </form>

      {mensaje && <p style={{ color: 'green' }}>{mensaje}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <hr />

      {/* --- TABLA DE ASIGNACIONES --- */}
      <h3>Relación Platillos / Insumos</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead style={{ backgroundColor: '#1f2937', color: '#fff' }}>
          <tr>
            <th>Platillo</th>
            <th>Insumo</th>
            <th>Cantidad</th>
            <th>Unidad</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {asignaciones.map((a, index) => (
            <tr key={a.id} style={{
              backgroundColor: index % 2 === 0 ? '#374151' : '#4b5563',
              color: '#f9fafb'
            }}>
              <td>{a.menuItem?.nombre}</td>
              <td>{a.insumo?.nombre}</td>
              <td>{a.cantidadUtilizada}</td>
              <td>{a.unidad}</td>
              <td>
                <button
                  onClick={() => handleDelete(a.id)}
                  style={{ background: '#dc2626', color: 'white', border: 'none', padding: '4px 8px', borderRadius: '5px' }}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
