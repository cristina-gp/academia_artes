import { useState, type SubmitEvent } from "react";
import { useNavigate, useOutletContext } from "react-router";
import axios from "axios";
import { login, type Usuario } from "../services/auth.service";

export function Login() {
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();
  const { setUsuario } = useOutletContext<{ setUsuario: (u: Usuario | null) => void }>();

  async function manejarEnvio(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const datos = Object.fromEntries(new FormData(e.currentTarget)) as { email: string; password: string };
    try {
      const usuario = await login(datos);
      setUsuario(usuario);    
      navigate(usuario.rol === "ADMIN" ? "/admin" : "/cursos");       
    } catch (error) {
      setMensaje(axios.isAxiosError(error) ? error.response?.data : "Error de conexión");
    }
  }

  return (
    <form onSubmit={manejarEnvio} className="col-md-5 mx-auto">
      <h1 className="mb-3">Entrar</h1>

      <label htmlFor="email" className="form-label mb-2">Email</label>
      <input type="email" className="form-control mb-3" id="email" name="email" required />

      <label htmlFor="password" className="form-label mb-2">Contraseña</label>
      <input type="password" className="form-control mb-3" id="password" name="password" required />

      <button className="btn btn-primary w-100">Entrar</button>
      {mensaje && <p className="alert alert-danger mt-3">{mensaje}</p>}
    </form>
  );
}