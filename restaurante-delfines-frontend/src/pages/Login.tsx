import { useState, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../services/api";
import "./Login.css";

export default function Login() {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    try {
      const response = await apiClient.post("/auth/login", {
        usuario: user,
        password: password,
      });

      // ✅ Guardar todos los datos del usuario en el localStorage
      localStorage.setItem("token", response.data.access_token);
      localStorage.setItem("usuario", response.data.usuario);
      localStorage.setItem("rol", response.data.rol);
      localStorage.setItem("nombre", response.data.nombre);
      localStorage.setItem("empleadoId", response.data.id); // 👈 se agrega este
      

      // ✅ Redirección según el rol del usuario
      switch (response.data.rol) {
        case "Administrador":
          navigate("/admin");
          break;
        case "Mesero":
          navigate("/ordenes");
          break;
        case "Cocinero":
          navigate("/cocina");
          break;
        case "Cajero":
          navigate("/cobros");
          break;
        default:
          navigate("/");
      }
    } catch (err: any) {
      console.error("Error en login:", err);
      setError("Usuario o contraseña incorrectos");
    }
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleSubmit}>
        <h2>Restaurante Delfines</h2>
        <p>Inicio de sesión</p>

        <input
          type="text"
          placeholder="Usuario"
          value={user}
          onChange={(e) => setUser(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Ingresar</button>

        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
    </div>
  );
}
