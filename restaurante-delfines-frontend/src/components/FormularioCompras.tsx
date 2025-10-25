// En: src/components/FormularioCompras.tsx

import React, { useState } from 'react';
import apiClient from '../services/api';
import type { Insumo } from '../types/insumo';

interface Props {
  insumos: Insumo[]; // Recibe la lista de insumos del componente padre
  onCompraRegistrada: (insumoActualizado: Insumo) => void; // Función para notificar al padre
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

      // Notificamos al componente padre que el stock se actualizó
      onCompraRegistrada(response.data);

      // Limpiamos el formulario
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

  return (
    <form onSubmit={handleSubmit}>
      <h3>Registrar Compra de Insumos</h3>
      <select 
        value={insumoId} 
        onChange={(e) => setInsumoId(e.target.value)}
        required
      >
        <option value="">-- Selecciona un Insumo --</option>
        {insumos.map(insumo => (
          <option key={insumo.id} value={insumo.id}>
            {insumo.nombre} (Stock actual: {insumo.cantidadEnStock} {insumo.unidadDeMedida})
          </option>
        ))}
      </select>

      <input 
        type="number" 
        value={cantidad}
        onChange={(e) => setCantidad(e.target.value)}
        placeholder="Cantidad Comprada"
        min="1"
        required
      />

      <button type="submit" className="btn btn-primary" disabled={cargando}>
        {cargando ? 'Registrando...' : 'Registrar Compra'}
      </button>
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
    </form>
  );
}