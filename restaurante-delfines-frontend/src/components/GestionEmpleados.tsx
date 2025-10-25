import { useState, useEffect } from 'react';
import apiClient from '../services/api';
import type { Empleado } from '../types/empleado';
import { FormularioCrearEmpleado } from './FormularioCrearEmpleado';
import { FormularioEditarEmpleado } from './FormularioEditarEmpleado';

export function GestionEmpleados() {
  const [empleados, setEmpleados] = useState<Empleado[]>([]);
  const [error, setError] = useState<string | null>(null);
  
  // Estado para saber a quién estamos editando
  const [empleadoAEditar, setEmpleadoAEditar] = useState<Empleado | null>(null);

  useEffect(() => {
    const fetchEmpleados = async () => {
      try {
        setError(null);
        const response = await apiClient.get<Empleado[]>('/empleados');
        setEmpleados(response.data);
      } catch (err) {
        console.error("Error al obtener los empleados:", err);
        setError("No se pudo cargar la lista de empleados. Asegúrate de que el backend esté funcionando.");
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
    // Actualizamos la lista, reemplazando el empleado viejo con el nuevo
    setEmpleados(empleados.map(e => e.id === empleadoActualizado.id ? empleadoActualizado : e));
    // Ocultamos el formulario de edición
    setEmpleadoAEditar(null);
  };

  return (
    <div>
      <h2>Gestión de Empleados</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      {/* Mostramos un formulario u otro dependiendo de si estamos editando o no */}
      {empleadoAEditar ? (
        <FormularioEditarEmpleado 
          empleadoAEditar={empleadoAEditar} 
          onEmpleadoActualizado={handleEmpleadoActualizado} 
          onCancelar={() => setEmpleadoAEditar(null)} 
        />
      ) : (
        <FormularioCrearEmpleado onEmpleadoCreado={handleEmpleadoCreado} />
      )}
      
      <hr />

      <h3>Lista de Empleados</h3>
      <ul>
        {empleados.map((empleado) => (
          <li key={empleado.id}>
            <strong>{empleado.nombreCompleto}</strong> - {empleado.rol}
            <button onClick={() => setEmpleadoAEditar(empleado)} className="btn btn-secondary" style={{ marginLeft: '10px' }}>Editar</button>
            <button onClick={() => handleDelete(empleado.id)} className="btn btn-danger" style={{ marginLeft: '5px' }}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}