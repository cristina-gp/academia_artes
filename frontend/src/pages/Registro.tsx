import { useState, type SubmitEvent } from "react";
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
      <h1 className="mb-3">Crear cuenta</h1>
      <label htmlFor="nombre" className="form-label mb-2">
        Nombre y apellidos
      </label>
      <input
        type="text"
        className="form-control"
        id="nombre"
        placeholder="Nombre y apellidos"
        required
      />
      <label htmlFor="email" className="form-label mb-2">
        Email address
      </label>
      <input
        type="email"
        className="form-control"
        id="email"
        placeholder="nombre@eejemplo.com"
        required
      />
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
    </form>
  );
}
