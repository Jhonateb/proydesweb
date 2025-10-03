import { useState, useEffect } from 'react';
import apiClient from '../services/api';
import type { MenuItem } from '../types/menuItem';

export function GestionMenu() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [itemActual, setItemActual] = useState<Partial<MenuItem>>({ tipo: 'Comida' });
  const [modoEdicion, setModoEdicion] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiClient.get<MenuItem[]>('/menu')
      .then(response => setMenuItems(response.data))
      .catch(() => setError('No se pudo cargar el menú.'));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setItemActual({ ...itemActual, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      if (modoEdicion && itemActual.id) {
        const response = await apiClient.patch<MenuItem>(`/menu/${itemActual.id}`, itemActual);
        setMenuItems(menuItems.map(item => item.id === response.data.id ? response.data : item));
      } else {
        const response = await apiClient.post<MenuItem>('/menu', itemActual);
        setMenuItems([...menuItems, response.data]);
      }
      resetFormulario();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al guardar el item.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('¿Seguro que quieres eliminar este item del menú?')) return;
    await apiClient.delete(`/menu/${id}`);
    setMenuItems(menuItems.filter(item => item.id !== id));
  };

  const iniciarEdicion = (item: MenuItem) => {
    setModoEdicion(true);
    setItemActual(item);
  };

  const resetFormulario = () => {
    setModoEdicion(false);
    setItemActual({ tipo: 'Comida' });
  };

  return (
    <div>
      <h2>Gestión de Menú</h2>
      <form onSubmit={handleSubmit}>
        <h3>{modoEdicion ? 'Editar Item' : 'Añadir Item al Menú'}</h3>
        <input name="nombre" value={itemActual.nombre || ''} onChange={handleChange} placeholder="Nombre del platillo/bebida" required />
        <input name="precio" type="number" step="0.01" value={itemActual.precio || ''} onChange={handleChange} placeholder="Precio" required />
        <select name="tipo" value={itemActual.tipo || 'Comida'} onChange={handleChange}>
          <option value="Comida">Comida</option>
          <option value="Bebida">Bebida</option>
        </select>
        <button type="submit">{modoEdicion ? 'Actualizar' : 'Guardar'}</button>
        {modoEdicion && <button type="button" onClick={resetFormulario}>Cancelar</button>}
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <hr />

      <h3>Lista del Menú</h3>
      <table>
        <thead>
          <tr><th>Nombre</th><th>Precio</th><th>Tipo</th><th>Acciones</th></tr>
        </thead>
        <tbody>
          {menuItems.map(item => (
            <tr key={item.id}>
              <td>{item.nombre}</td>
              <td>Q{item.precio}</td>
              <td>{item.tipo}</td>
              <td>
                <button onClick={() => iniciarEdicion(item)}>Editar</button>
                <button onClick={() => handleDelete(item.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}