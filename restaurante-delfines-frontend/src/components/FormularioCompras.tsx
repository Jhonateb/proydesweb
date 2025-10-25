import React, { useState } from 'react';
import apiClient from '../services/api';
import type { Insumo } from '../types/insumo';
// 1. Importamos el nuevo CSS
import './forms.css';

interface Props {
  insumos: Insumo[];
  onCompraRegistrada: (insumoActualizado: Insumo) => void;
}

export function FormularioCompras({ insumos, onCompraRegistrada }: Props) {
  const [insumoId, setInsumoId] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!insumoId || !cantidad) {
      setError('Debes seleccionar un insumo y una cantidad.');
      return;
    }
    setError(null);
    setCargando(true);

    try {
      const response = await apiClient.patch<Insumo>('/inventario/agregar-stock', {
        insumoId: insumoId,
        cantidadComprada: Number(cantidad),
      });

      onCompraRegistrada(response.data);
      setInsumoId('');
      setCantidad('');
      alert('Stock actualizado correctamente.');

    } catch (err: any) {
      const mensaje = err.response?.data?.message || 'Ocurrió un error.';
      setError(Array.isArray(mensaje) ? mensaje.join(', ') : mensaje);
    } finally {
      setCargando(false);
    }
  };

  // 2. Aplicamos las nuevas clases CSS
  return (
    <form onSubmit={handleSubmit} className="form-admin">
      <h3 className="form-title">Registrar Compra de Insumos</h3>
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      
      <div className="form-grid">
        <label htmlFor="insumoId">Insumo:</label>
        <select 
          id="insumoId"
          value={insumoId} 
          onChange={(e) => setInsumoId(e.target.value)}
          required
        >
          <option value="">-- Selecciona un Insumo --</option>
          {insumos.map(insumo => (
            <option key={insumo.id} value={insumo.id}>
              {insumo.nombre} (Stock: {insumo.cantidadEnStock} {insumo.unidadDeMedida})
            </option>
          ))}
        </select>

        <label htmlFor="cantidad">Cantidad Comprada:</label>
        <input 
          id="cantidad"
          type="number" 
          value={cantidad}
          onChange={(e) => setCantidad(e.target.value)}
          placeholder="Cantidad Comprada"
          min="0.01"
          step="0.01"
          required
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={cargando}>
          {cargando ? 'Registrando...' : 'Registrar Compra'}
        </button>
      </div>
    </form>
  );
}