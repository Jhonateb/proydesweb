import { useState, useEffect } from 'react';
import apiClient from '../services/api';
import type { Mesa } from '../types/mesa';

export function GestionMesas() {
  const [mesas, setMesas] = useState<Mesa[]>([]);
  const [numeroDeMesa, setNumeroDeMesa] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMesas = async () => {
      try {
        const response = await apiClient.get<Mesa[]>('/mesas');
        setMesas(response.data);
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
      <h2>Gestión de Mesas</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="number" 
          value={numeroDeMesa} 
          onChange={(e) => setNumeroDeMesa(e.target.value)}
          placeholder="Número de Mesa"
          required 
        />
        <button type="submit">Añadir Mesa</button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <ul>
        {mesas.map(mesa => (
          <li key={mesa.id}>
            Mesa #{mesa.numeroDeMesa} - <strong>{mesa.estado}</strong>
            <button onClick={() => handleDelete(mesa.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}