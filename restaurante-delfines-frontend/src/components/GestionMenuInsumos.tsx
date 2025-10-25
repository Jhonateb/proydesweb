import { useEffect, useState } from 'react';
import apiClient from '../services/api';
// 1. Importamos el nuevo CSS
import './forms.css';

export function GestionMenuInsumos() {
  const [menuItems, setMenuItems] = useState<any[]>([]);
  const [insumos, setInsumos] = useState<any[]>([]);
  const [asignaciones, setAsignaciones] = useState<any[]>([]);
  const [form, setForm] = useState({
    menuItemId: '',
    insumoId: '',
    cantidadUtilizada: '',
  });
  const [mensaje, setMensaje] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMensaje(null);
    try {
      await apiClient.post('/menu-insumo', {
        ...form,
        cantidadUtilizada: Number(form.cantidadUtilizada) // Asegura que sea número
      });
      setMensaje('✅ Insumo asignado correctamente.');
      setForm({ menuItemId: '', insumoId: '', cantidadUtilizada: '' });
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
      <h2 className="form-title">Asignar Insumos a Platillos</h2>

      {/* 2. Aplicamos las nuevas clases CSS */}
      <form onSubmit={handleSubmit} className="form-admin">
        <h3 className="form-title" style={{ fontSize: '1.2rem', borderBottom: 'none' }}>Nueva Asignación</h3>
        {mensaje && <p style={{ color: 'green' }}>{mensaje}</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}

        <div className="form-grid">
          <label htmlFor="menuItemId">Platillo:</label>
          <select id="menuItemId" name="menuItemId" value={form.menuItemId} onChange={handleChange} required>
            <option value="">-- Selecciona Platillo --</option>
            {menuItems.map(p => (
              <option key={p.id} value={p.id}>{p.nombre}</option>
            ))}
          </select>

          <label htmlFor="insumoId">Insumo:</label>
          <select id="insumoId" name="insumoId" value={form.insumoId} onChange={handleChange} required>
            <option value="">-- Selecciona Insumo --</option>
            {insumos.map(i => (
              <option key={i.id} value={i.id}>{i.nombre} ({i.unidadDeMedida})</option>
            ))}
          </select>

          <label htmlFor="cantidadUtilizada">Cantidad (en {insumos.find(i => i.id === form.insumoId)?.unidadDeMedida || 'Unidad'}):</label>
          <input
            id="cantidadUtilizada"
            type="number"
            step="0.01"
            name="cantidadUtilizada"
            value={form.cantidadUtilizada}
            onChange={handleChange}
            placeholder="Ej: 0.25"
            required
          />
        </div>
        
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">Asignar Insumo</button>
        </div>
      </form>

      {/* 3. Aplicamos la nueva clase de tabla */}
      <table className="admin-table">
        <thead>
          <tr>
            <th>Platillo</th>
            <th>Insumo</th>
            <th>Cantidad Utilizada</th>
            <th>Unidad</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {asignaciones.map((a) => (
            <tr key={a.id}>
              <td>{a.menuItem?.nombre || 'N/A'}</td>
              <td>{a.insumo?.nombre || 'N/A'}</td>
              <td>{a.cantidadUtilizada}</td>
              <td>{a.insumo?.unidadDeMedida || 'N/A'}</td>
              <td>
                <button
                  onClick={() => handleDelete(a.id)}
                  className="btn btn-danger"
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