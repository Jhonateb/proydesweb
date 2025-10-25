import { useState } from 'react';
import apiClient from '../services/api';
import type { Empleado } from '../types/empleado';

// Props: recibe función del componente padre
interface FormularioProps {
  onEmpleadoCreado: (nuevoEmpleado: Empleado) => void;
}

export function FormularioCrearEmpleado({ onEmpleadoCreado }: FormularioProps) {
  // Estados del formulario (Versión con usuario/password)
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
      // Enviar datos al backend (Endpoint de registro)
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

  // Usamos el layout del formulario de la rama 610af52...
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

      {/* Se usa la clase 'btn-primary' de la rama HEAD para consistencia */}
      <button type="submit" disabled={cargando} className="btn btn-primary">
        {cargando ? 'Guardando...' : 'Guardar Empleado'}
      </button>

      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
    </form>
  );
}