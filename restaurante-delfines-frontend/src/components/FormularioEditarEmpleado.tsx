import { useState, useEffect } from 'react';
import apiClient from '../services/api';
import type { Empleado } from '../types/empleado';
// 1. Importamos el nuevo CSS
import './forms.css';

interface FormularioEditarProps {
  empleadoAEditar: Empleado;
  onEmpleadoActualizado: (empleadoActualizado: Empleado) => void;
  onCancelar: () => void;
}

export function FormularioEditarEmpleado({ empleadoAEditar, onEmpleadoActualizado, onCancelar }: FormularioEditarProps) {
  const [nombreCompleto, setNombreCompleto] = useState('');
  const [usuario, setUsuario] = useState(''); // Añadido
  const [rol, setRol] = useState('');
  const [pin, setPin] = useState(''); 
  const [password, setPassword] = useState(''); // Contraseña nueva (opcional)
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setNombreCompleto(empleadoAEditar.nombreCompleto);
    setUsuario((empleadoAEditar as any).usuario || ''); // Añadido
    setRol(empleadoAEditar.rol);
    setPin(empleadoAEditar.pin);
    setPassword(''); // Resetea el campo de contraseña
  }, [empleadoAEditar]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const datosActualizados: any = {
        nombreCompleto,
        rol,
        pin,
    };
    
    if (password) {
      datosActualizados.password = password; // Solo incluye la contraseña si se escribió una nueva
    }

    try {
      const response = await apiClient.patch<Empleado>(`/empleados/${empleadoAEditar.id}`, datosActualizados);
      onEmpleadoActualizado(response.data);
    } catch (err: any) {
      const mensajeError = err.response?.data?.message || "Ocurrió un error inesperado.";
      setError(Array.isArray(mensajeError) ? mensajeError.join(', ') : mensajeError);
    }
  };

  // 2. Aplicamos las nuevas clases CSS
  return (
    <form onSubmit={handleSubmit} className="form-admin">
      <h3 className="form-title">Editando a {empleadoAEditar.nombreCompleto}</h3>
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      
      <div className="form-grid">
        <label htmlFor="editNombre">Nombre Completo:</label>
        <input id="editNombre" type="text" value={nombreCompleto} onChange={(e) => setNombreCompleto(e.target.value)} required />
        
        <label htmlFor="editUsuario">Usuario:</label>
        <input id="editUsuario" type="text" value={usuario} disabled readOnly title="El nombre de usuario no se puede cambiar." />

        <label htmlFor="editRol">Rol:</label>
        <select id="editRol" value={rol} onChange={(e) => setRol(e.target.value)}>
          <option value="Mesero">Mesero</option>
          <option value="Cocinero">Cocinero</option>
          <option value="Administrador">Administrador</option>
          <option value="Cajero">Cajero</option>
        </select>
        
        <label htmlFor="editPin">PIN (4 dígitos):</label>
        <input id="editPin" type="password" value={pin} onChange={(e) => setPin(e.target.value)} minLength={4} maxLength={4} required />

        <label htmlFor="editPassword">Nueva Contraseña:</label>
        <input id="editPassword" type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={4} placeholder="Dejar en blanco para no cambiar" />
      </div>

      <div className="form-actions">
        <button type="button" onClick={onCancelar} className="btn btn-secondary">Cancelar</button>
        <button type="submit" className="btn btn-primary">Guardar Cambios</button>
      </div>
    </form>
  );
}