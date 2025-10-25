import { useState } from 'react';
import apiClient from '../services/api';
import type { Empleado } from '../types/empleado';
// 1. Importamos el nuevo CSS
import './forms.css';

interface FormularioProps {
  onEmpleadoCreado: (nuevoEmpleado: Empleado) => void;
}

export function FormularioCrearEmpleado({ onEmpleadoCreado }: FormularioProps) {
  const [nombreCompleto, setNombreCompleto] = useState('');
  const [usuario, setUsuario] = useState('');
  const [rol, setRol] = useState('Mesero');
  const [password, setPassword] = useState('');
  const [pin, setPin] = useState(''); // Añadido PIN
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setCargando(true);

    try {
      const response = await apiClient.post<Empleado>('/auth/register', {
        nombreCompleto,
        usuario,
        rol,
        password,
        pin // Asegúrate que tu DTO en NestJS acepte 'pin'
      });

      onEmpleadoCreado(response.data);
      setNombreCompleto('');
      setUsuario('');
      setRol('Mesero');
      setPassword('');
      setPin(''); // Limpiar PIN
    } catch (err: any) {
      console.error('Error al crear el empleado:', err);
      const mensajeError = err.response?.data?.message || 'Ocurrió un error inesperado.';
      setError(Array.isArray(mensajeError) ? mensajeError.join(', ') : mensajeError);
    } finally {
      setCargando(false);
    }
  };

  // 2. Aplicamos las nuevas clases CSS
  return (
    <form onSubmit={handleSubmit} className="form-admin">
      <h3 className="form-title">Añadir Nuevo Empleado</h3>
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      
      <div className="form-grid">
        <label htmlFor="nombreCompleto">Nombre Completo:</label>
        <input
          id="nombreCompleto"
          type="text"
          value={nombreCompleto}
          onChange={(e) => setNombreCompleto(e.target.value)}
          required
        />

        <label htmlFor="usuario">Usuario:</label>
        <input
          id="usuario"
          type="text"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          required
        />

        <label htmlFor="rol">Rol:</label>
        <select id="rol" value={rol} onChange={(e) => setRol(e.target.value)}>
          <option value="Administrador">Administrador</option>
          <option value="Mesero">Mesero</option>
          <option value="Cocinero">Cocinero</option>
          <option value="Cajero">Cajero</option>
        </select>

        <label htmlFor="password">Contraseña:</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={4}
          required
        />

        <label htmlFor="pin">PIN (4 dígitos):</label>
        <input
          id="pin"
          type="password"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          minLength={4}
          maxLength={4}
          required
        />
      </div>

      <div className="form-actions">
        <button type="submit" disabled={cargando} className="btn btn-primary">
          {cargando ? 'Guardando...' : 'Guardar Empleado'}
        </button>
      </div>
    </form>
  );
}