import { useState, useEffect } from "react";
import apiClient from "../services/api";
import type { MenuItem } from "../types/menuItem";
import "./modal.css";

export function GestionMenu() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [itemActual, setItemActual] = useState<Partial<MenuItem>>({
    tipo: "Comida",
    categoria: "Desayuno",
  });
  const [modoEdicion, setModoEdicion] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Cargar menú desde la base de datos
  useEffect(() => {
    cargarMenu();
  }, []);

  const cargarMenu = async () => {
    try {
      const res = await apiClient.get<MenuItem[]>("/menu");
      // Ordenamos: primero por categoría (Desayuno → Cena → Bebida), luego por nombre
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

  // Manejar cambios en los inputs
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setItemActual({ ...itemActual, [e.target.name]: e.target.value });
  };

  // Guardar o actualizar un platillo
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
      cargarMenu(); // Actualiza el orden al instante
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al guardar el platillo.");
    }
  };

  // Eliminar platillo
  const handleDelete = async (id: string) => {
    if (!window.confirm("¿Eliminar este platillo del menú?")) return;
    await apiClient.delete(`/menu/${id}`);
    setMenuItems(menuItems.filter((m) => m.id !== id));
  };

  // Iniciar edición
  const iniciarEdicion = (item: MenuItem) => {
    setModoEdicion(true);
    setItemActual(item);
  };

  // Resetear formulario
  const resetFormulario = () => {
    setModoEdicion(false);
    setItemActual({ tipo: "Comida", categoria: "Desayuno" });
  };

  return (
    <div>
      <h2>Gestión de Menú 🍽️</h2>

      <form onSubmit={handleSubmit}>
        <h3>{modoEdicion ? "Editar Platillo" : "Nuevo Platillo"}</h3>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "10px" }}>
          <input
            name="nombre"
            value={itemActual.nombre || ""}
            onChange={handleChange}
            placeholder="Nombre del platillo o bebida"
            required
            style={{ flex: 2 }}
          />
          <input
            name="precio"
            type="number"
            step="0.01"
            value={itemActual.precio || ""}
            onChange={handleChange}
            placeholder="Precio (Q)"
            required
            style={{ flex: 1 }}
          />
          <select
            name="tipo"
            value={itemActual.tipo || "Comida"}
            onChange={handleChange}
            style={{ flex: 1 }}
          >
            <option value="Comida">Comida</option>
            <option value="Bebida">Bebida</option>
          </select>
          <select
            name="categoria"
            value={(itemActual as any).categoria || "Desayuno"}
            onChange={handleChange}
            style={{ flex: 1 }}
          >
            <option value="Desayuno">Desayuno</option>
            <option value="Almuerzo">Almuerzo</option>
            <option value="Cena">Cena</option>
            <option value="Refacción">Refacción</option>
            <option value="Bebida">Bebida</option>
          </select>
        </div>

        <div style={{ marginTop: "10px" }}>
          <button type="submit" className="btn-add">
            {modoEdicion ? "Actualizar" : "Guardar"}
          </button>
          {modoEdicion && (
            <button type="button" className="btn-close" onClick={resetFormulario}>
              Cancelar
            </button>
          )}
        </div>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <hr />

      <h3>Lista del Menú</h3>

      <table className="menu-table">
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
              <td>Q{item.precio}</td>
              <td>{item.tipo}</td>
              <td>{(item as any).categoria || "-"}</td>
              <td>
                <button className="btn-view" onClick={() => iniciarEdicion(item)}>
                  Editar
                </button>
                <button className="btn-delete" onClick={() => handleDelete(item.id)}>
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
