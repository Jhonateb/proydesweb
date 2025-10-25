import { useState, useEffect } from 'react';
import apiClient from '../services/api';
import type { Empleado } from '../types/empleado';
import { FormularioCrearEmpleado } from './FormularioCrearEmpleado';
import { FormularioEditarEmpleado } from './FormularioEditarEmpleado';
// 1. Importamos el nuevo CSS de formularios
import './forms.css'; 

export function GestionEmpleados() {
  const [empleados, setEmpleados] = useState<Empleado[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [empleadoAEditar, setEmpleadoAEditar] = useState<Empleado | null>(null);

  useEffect(() => {
    const fetchEmpleados = async () => {
      try {
        setError(null);
        const response = await apiClient.get<Empleado[]>('/empleados');
        setEmpleados(response.data);
      } catch (err) {
        console.error("Error al obtener los empleados:", err);
        setError("No se pudo cargar la lista de empleados.");
      }
    };
    fetchEmpleados();
  }, []);

  const handleEmpleadoCreado = (nuevoEmpleado: Empleado) => {
    setEmpleados([...empleados, nuevoEmpleado]);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("¿Estás seguro de que quieres eliminar a este empleado?")) {
      return;
    }
    try {
      await apiClient.delete(`/empleados/${id}`);
      setEmpleados(empleados.filter((empleado) => empleado.id !== id));
    } catch (err) {
      console.error("Error al eliminar el empleado:", err);
      setError("No se pudo eliminar el empleado.");
    }
  };
  
  const handleEmpleadoActualizado = (empleadoActualizado: Empleado) => {
    setEmpleados(empleados.map(e => e.id === empleadoActualizado.id ? empleadoActualizado : e));
    setEmpleadoAEditar(null);
  };

  return (
    <div>
      {/* 2. Ahora el título está fuera, y los formularios están dentro del .form-admin */}
      <h2 className="form-title">Gestión de Empleados</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      {empleadoAEditar ? (
        <FormularioEditarEmpleado 
          empleadoAEditar={empleadoAEditar} 
          onEmpleadoActualizado={handleEmpleadoActualizado} 
          onCancelar={() => setEmpleadoAEditar(null)} 
        />
      ) : (
        <FormularioCrearEmpleado onEmpleadoCreado={handleEmpleadoCreado} />
      )}
      
      {/* 3. Usamos la nueva clase .admin-table */}
      <table className="admin-table">
        <thead>
          <tr>
            <th>Nombre Completo</th>
            <th>Usuario</th>
            <th>Rol</th>
            <th>PIN</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {empleados.map((empleado) => (
            <tr key={empleado.id}>
              <td>{empleado.nombreCompleto}</td>
              <td>{(empleado as any).usuario || 'N/A'}</td>
              <td>{empleado.rol}</td>
              <td>{empleado.pin}</td>
              <td>
                <button onClick={() => setEmpleadoAEditar(empleado)} className="btn btn-secondary">Editar</button>
                <button onClick={() => handleDelete(empleado.id)} className="btn btn-danger">Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}