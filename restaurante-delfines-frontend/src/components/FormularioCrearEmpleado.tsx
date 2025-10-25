  import { useState } from 'react';
  import apiClient from '../services/api';
  import type { Empleado } from '../types/empleado';

  // Definimos qué props espera este componente
  interface FormularioProps {
    onEmpleadoCreado: (nuevoEmpleado: Empleado) => void;
  }

  export function FormularioCrearEmpleado({ onEmpleadoCreado }: FormularioProps) {
    // Estados para cada campo del formulario
    const [nombreCompleto, setNombreCompleto] = useState('');
    const [rol, setRol] = useState('Mesero'); // Valor por defecto
    const [pin, setPin] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [cargando, setCargando] = useState(false);

    // Función que se ejecuta al enviar el formulario
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault(); // Evita que la página se recargue
      setError(null);
      setCargando(true);

      try {
        const response = await apiClient.post<Empleado>('/empleados', {
          nombreCompleto,
          rol,
          pin,
        });
        
        // Llamamos a la función del componente padre para actualizar la lista
        onEmpleadoCreado(response.data);
        
        // Limpiamos el formulario
        setNombreCompleto('');
        setRol('Mesero');
        setPin('');

      } catch (err: any) {
        console.error("Error al crear el empleado:", err);
        // Extraemos el mensaje de error del backend si está disponible
        const mensajeError = err.response?.data?.message || "Ocurrió un error inesperado.";
        setError(Array.isArray(mensajeError) ? mensajeError.join(', ') : mensajeError);
      } finally {
        setCargando(false);
      }
    };

    return (
      <form onSubmit={handleSubmit}>
        <h3>Añadir Nuevo Empleado</h3>
        <div>
          <label>
            Nombre Completo:
            <input
              type="text"
              value={nombreCompleto}
              onChange={(e) => setNombreCompleto(e.target.value)}
              required
            />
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
            PIN (4-6 dígitos):
            <input
              type="password" // Para ocultar el PIN
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              minLength={4}
              maxLength={6}
              required
            />
          </label>
        </div>
        <button type="submit" disabled={cargando} className="btn btn-primary">
        {cargando ? 'Guardando...' : 'Guardar Empleado'}
        </button>
        {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      </form>
    );
  }