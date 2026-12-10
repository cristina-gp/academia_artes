import { useState, type SubmitEvent } from "react";
import { Link } from "react-router";
import axios from "axios";
import { registrar } from "../services/auth.service";

export function Registro() {
  const [mensaje, setMensaje] = useState("");

  async function manejarEnvio(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const datos = Object.fromEntries(new FormData(e.currentTarget)) as {
      nombre: string;
      email: string;
      password: string;
    };
    console.log(datos);

    try {
      setMensaje(await registrar(datos));
    } catch (error) {
      setMensaje(
        axios.isAxiosError(error) ? error.response?.data : "Error de conexión",
      );
    }
  }

  return (
    <form onSubmit={manejarEnvio} className="col-md-5 mx-auto">
      <h1 className="mb-3">Registrarse</h1>
      <label htmlFor="nombre" className="form-label mb-2">
        Nombre y apellidos
      </label>
      <input
        name="nombre"
        type="text"
        className="form-control"
        id="nombre"
        placeholder="Nombre y apellidos"
        required
      />
      <label htmlFor="email" className="form-label mb-2">
        Correo electrónico
      </label>
      <input
        name="email"
        type="email"
        className="form-control"
        id="email"
        placeholder="nombre@ejemplo.com"
        required
      />
      <label htmlFor="password" className="form-label mb-2">
        Contraseña
      </label>
      <input
        name="password"
        type="password"
        className="form-control mb-2"
        placeholder="Contraseña (mín. 8)"
        minLength={8}
        required
      />
      <button className="btn btn-primary w-100">Crear cuenta</button>
      {mensaje && <p className="alert alert-info mt-3">{mensaje}</p>}
      {mensaje === "Usuario registrado" && (
        <Link to="/login" className="btn btn-success w-100 mt-2">
          Entrar ahora
        </Link>
      )}
    </form>
  );
}
