import React, { useState } from 'react';
import '../LoginPage.css';
import { useAuth } from '../auth/AuthContext';
// --- 1. IMPORTA EL LOGO DESDE LA CARPETA ASSETS ---
import logoImg from '../assets/logo-delfin.png'; 

const LoginPage = () => {
  const [pin, setPin] = useState('');
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(pin);
  };

  return (
    <div className="login-body">
      <div className="login-container">
        
        {/* --- 2. USA LA VARIABLE IMPORTADA EN EL SRC --- */}
        <img 
          src={logoImg} 
          alt="Logo del Restaurante" 
          className="login-logo" 
        />
        
        <h2>Iniciar Sesión</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="pin">PIN de Acceso</label>
            <input 
              type="password"
              id="pin" 
              name="pin" 
              placeholder="Escribe tu PIN"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
            />
          </div>
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Ingresar
          </button>
        </form>

      </div>
    </div>
  );
};

export default LoginPage;