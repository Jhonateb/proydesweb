import { useState, useEffect } from 'react';
import apiClient from '../services/api';
import type { Mesa } from '../types/mesa';
// 1. Importamos el nuevo CSS
import './forms.css';

export function GestionMesas() {
  const [mesas, setMesas] = useState<Mesa[]>([]);
  const [numeroDeMesa, setNumeroDeMesa] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMesas = async () => {
      try {
        const response = await apiClient.get<Mesa[]>('/mesas');
        // Ordena las mesas al cargarlas
        setMesas(response.data.sort((a, b) => a.numeroDeMesa - b.numeroDeMesa));
      } catch (err) {
        setError('No se pudieron cargar las mesas.');
      }
    };
    fetchMesas();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    try {
      const response = await apiClient.post<Mesa>('/mesas', { numeroDeMesa: Number(numeroDeMesa) });
      setMesas([...mesas, response.data].sort((a, b) => a.numeroDeMesa - b.numeroDeMesa));
      setNumeroDeMesa('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al crear la mesa.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('¿Seguro que quieres eliminar esta mesa?')) return;
    try {
      await apiClient.delete(`/mesas/${id}`);
      setMesas(mesas.filter(m => m.id !== id));
    } catch (err) {
      setError('No se pudo eliminar la mesa.');
    }
  };

  return (
    <div>
      <h2 className="form-title">Gestión de Mesas</h2>

      {/* 2. Aplicamos las nuevas clases CSS */}
      <form onSubmit={handleSubmit} className="form-admin">
        <h3 className="form-title" style={{ fontSize: '1.2rem', borderBottom: 'none' }}>Añadir Nueva Mesa</h3>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        
        <div className="form-grid">
          <label htmlFor="numeroDeMesa">Número de Mesa:</label>
          <input 
            id="numeroDeMesa"
            type="number" 
            value={numeroDeMesa} 
            onChange={(e) => setNumeroDeMesa(e.target.value)}
            placeholder="Ej: 5"
            required 
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">Añadir Mesa</button>
        </div>
      </form>

      {/* 3. Aplicamos la nueva clase de tabla */}
      <table className="admin-table">
        <thead>
          <tr>
            <th>Número de Mesa</th>
            <th>Estado Actual</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {mesas.map(mesa => (
            <tr key={mesa.id}>
              <td>Mesa #{mesa.numeroDeMesa}</td>
              <td><strong>{mesa.estado}</strong></td>
              <td>
                <button onClick={() => handleDelete(mesa.id)} className="btn btn-danger">Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}