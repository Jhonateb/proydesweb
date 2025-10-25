  import { useState } from 'react';
  import apiClient from '../services/api';
  import type { Empleado } from '../types/empleado';

<<<<<<< HEAD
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
=======
// Props: recibe función del componente padre
interface FormularioProps {
  onEmpleadoCreado: (nuevoEmpleado: Empleado) => void;
}

export function FormularioCrearEmpleado({ onEmpleadoCreado }: FormularioProps) {
  // Estados del formulario
  const [nombreCompleto, setNombreCompleto] = useState('');
  const [usuario, setUsuario] = useState('');
  const [rol, setRol] = useState('Mesero');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);

  // Maneja el envío del formulario
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setCargando(true);

    try {
      // Enviar datos al backend
      const response = await apiClient.post<Empleado>('/auth/register', {
        nombreCompleto,
        usuario,
        rol,
        password,
      });

      onEmpleadoCreado(response.data);

      // Limpiar campos
      setNombreCompleto('');
      setUsuario('');
      setRol('Mesero');
      setPassword('');
    } catch (err: any) {
      console.error('Error al crear el empleado:', err);
      const mensajeError =
        err.response?.data?.message || 'Ocurrió un error inesperado.';
      setError(
        Array.isArray(mensajeError) ? mensajeError.join(', ') : mensajeError
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <h3>Añadir Nuevo Empleado</h3>

      <label>
        Nombre Completo:
        <input
          type="text"
          value={nombreCompleto}
          onChange={(e) => setNombreCompleto(e.target.value)}
          required
        />
      </label>

      <label>
        Usuario:
        <input
          type="text"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          required
        />
      </label>

      <label>
        Rol:
        <select value={rol} onChange={(e) => setRol(e.target.value)}>
          <option value="Administrador">Administrador</option>
          <option value="Mesero">Mesero</option>
          <option value="Cocinero">Cocinero</option>
          <option value="Cajero">Cajero</option>
        </select>
      </label>

      <label>
        Contraseña:
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={4}
          required
        />
      </label>

      <button type="submit" disabled={cargando}>
        {cargando ? 'Guardando...' : 'Guardar Empleado'}
      </button>

      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
    </form>
  );
}
>>>>>>> 610af52148c32b6b27b7768bb9c2c92b3b032d19
