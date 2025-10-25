import { useState, useEffect } from 'react';
import apiClient from '../services/api';
import type { Empleado } from '../types/empleado';

interface FormularioEditarProps {
  empleadoAEditar: Empleado;
  onEmpleadoActualizado: (empleadoActualizado: Empleado) => void;
  onCancelar: () => void;
}

export function FormularioEditarEmpleado({ empleadoAEditar, onEmpleadoActualizado, onCancelar }: FormularioEditarProps) {
  const [nombreCompleto, setNombreCompleto] = useState('');
  const [rol, setRol] = useState('');
  const [pin, setPin] = useState(''); // El PIN se puede cambiar, pero no se muestra el antiguo
  const [error, setError] = useState<string | null>(null);

  // Cuando el componente recibe un empleado para editar, llena el formulario
  useEffect(() => {
    setNombreCompleto(empleadoAEditar.nombreCompleto);
    setRol(empleadoAEditar.rol);
  }, [empleadoAEditar]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const datosActualizados = {
        nombreCompleto,
        rol,
        ...(pin && { pin }), // Solo incluye el PIN si el usuario escribió uno nuevo
    };

    try {
      const response = await apiClient.patch<Empleado>(`/empleados/${empleadoAEditar.id}`, datosActualizados);
      onEmpleadoActualizado(response.data);
    } catch (err: any) {
      const mensajeError = err.response?.data?.message || "Ocurrió un error inesperado.";
      setError(Array.isArray(mensajeError) ? mensajeError.join(', ') : mensajeError);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Editando a {empleadoAEditar.nombreCompleto}</h3>
      <div>
        <label>
          Nombre Completo:
          <input type="text" value={nombreCompleto} onChange={(e) => setNombreCompleto(e.target.value)} required />
        </label>
      </div>
      <div>
        <label>
          Rol:
          <select value={rol} onChange={(e) => setRol(e.target.value)}>
            <option value="Mesero">Mesero</option>
            <option value="Cocinero">Cocinero</option>
            <option value="Administrador">Administrador</option>
          </select>
        </label>
      </div>
      <div>
        <label>
          Nuevo PIN (opcional):
          <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} minLength={4} maxLength={6} />
        </label>
      </div>
      <button type="submit" className="btn btn-primary">Guardar Cambios</button>
      <button type="button" onClick={onCancelar} className="btn btn-secondary" style={{ marginLeft: '10px' }}>Cancelar</button>
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
    </form>
  );
}