import { useState, useEffect } from "react";
import apiClient from "../services/api";
import type { MenuItem } from "../types/menuItem";
// 1. Importamos el nuevo CSS
import "./forms.css";

export function GestionMenu() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [itemActual, setItemActual] = useState<Partial<MenuItem>>({
    tipo: "Comida",
    categoria: "Desayuno",
  });
  const [modoEdicion, setModoEdicion] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    cargarMenu();
  }, []);

  const cargarMenu = async () => {
    try {
      const res = await apiClient.get<MenuItem[]>("/menu");
      const ordenCategorias = ["Desayuno", "Almuerzo", "Cena", "Refacción", "Bebida"];
      const ordenado = res.data.sort((a, b) => {
        const catA = ordenCategorias.indexOf((a as any).categoria || "");
        const catB = ordenCategorias.indexOf((b as any).categoria || "");
        if (catA === catB) return a.nombre.localeCompare(b.nombre);
        return catA - catB;
      });
      setMenuItems(ordenado);
    } catch {
      setError("No se pudo cargar el menú.");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setItemActual({ ...itemActual, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      if (modoEdicion && itemActual.id) {
        const res = await apiClient.patch<MenuItem>(`/menu/${itemActual.id}`, itemActual);
        setMenuItems((prev) =>
          prev.map((m) => (m.id === res.data.id ? res.data : m))
        );
      } else {
        const res = await apiClient.post<MenuItem>("/menu", itemActual);
        setMenuItems([...menuItems, res.data]);
      }
      resetFormulario();
      cargarMenu(); 
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al guardar el platillo.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("¿Eliminar este platillo del menú?")) return;
    await apiClient.delete(`/menu/${id}`);
    setMenuItems(menuItems.filter((m) => m.id !== id));
  };

  const iniciarEdicion = (item: MenuItem) => {
    setModoEdicion(true);
    setItemActual(item);
  };

  const resetFormulario = () => {
    setModoEdicion(false);
    setItemActual({ tipo: "Comida", categoria: "Desayuno" });
  };

  return (
    <div>
      <h2 className="form-title">Gestión de Menú 🍽️</h2>

      {/* 2. Aplicamos las nuevas clases CSS */}
      <form onSubmit={handleSubmit} className="form-admin">
        <h3 className="form-title" style={{ fontSize: '1.2rem', borderBottom: 'none' }}>
          {modoEdicion ? "Editar Platillo" : "Nuevo Platillo"}
        </h3>
        {error && <p style={{ color: "red" }}>{error}</p>}
        
        {/* Usamos un grid que se adapta */}
        <div className="form-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
          {/* No usamos <label> explícitos, pero los inputs están estilizados */}
          <input
            name="nombre"
            value={itemActual.nombre || ""}
            onChange={handleChange}
            placeholder="Nombre del platillo"
            required
          />
          <input
            name="precio"
            type="number"
            step="0.01"
            value={itemActual.precio || ""}
            onChange={handleChange}
            placeholder="Precio (Q)"
            required
          />
          <select
            name="tipo"
            value={itemActual.tipo || "Comida"}
            onChange={handleChange}
          >
            <option value="Comida">Comida</option>
            <option value="Bebida">Bebida</option>
          </select>
          <select
            name="categoria"
            value={(itemActual as any).categoria || "Desayuno"}
            onChange={handleChange}
          >
            <option value="Desayuno">Desayuno</option>
            <option value="Almuerzo">Almuerzo</option>
            <option value="Cena">Cena</option>
            <option value="Refacción">Refacción</option>
            <option value="Bebida">Bebida</option>
          </select>
        </div>

        <div className="form-actions">
          {modoEdicion && (
            <button type="button" className="btn btn-secondary" onClick={resetFormulario}>
              Cancelar
            </button>
          )}
          <button type="submit" className="btn btn-primary">
            {modoEdicion ? "Actualizar" : "Guardar"}
          </button>
        </div>
      </form>

      {/* 3. Aplicamos la nueva clase de tabla */}
      <table className="admin-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Tipo</th>
            <th>Categoría</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {menuItems.map((item) => (
            <tr key={item.id}>
              <td>{item.nombre}</td>
              <td>Q{item.precio.toFixed(2)}</td>
              <td>{item.tipo}</td>
              <td>{(item as any).categoria || "-"}</td>
              <td>
                <button className="btn btn-secondary" onClick={() => iniciarEdicion(item)}>
                  Editar
                </button>
                <button className="btn btn-danger" onClick={() => handleDelete(item.id)}>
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