import { useState, type SubmitEvent } from "react";
import { Navigate, useOutletContext } from "react-router";
import axios from "axios";
import type { Usuario } from "../services/auth.service";
import { crearCurso, NOMBRES_CATEGORIA } from "../services/curso.service";

export function Admin() {
  const { usuario } = useOutletContext<{ usuario: Usuario | null }>();
  const [mensaje, setMensaje] = useState("");

  if (usuario?.rol !== "ADMIN") return <Navigate to="/" />;

  async function manejarEnvio(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formulario = e.currentTarget;
    const datos = Object.fromEntries(new FormData(formulario)) as Record<string, string>;

    try {
      const curso = await crearCurso(datos);
      setMensaje(`Curso "${curso.titulo}" creado`);
      formulario.reset();
    } catch (error) {
      setMensaje(axios.isAxiosError(error) ? error.response?.data : "Error de conexión");
    }
  }

  return (
    <section className="col-md-6 mx-auto">
      <h1 className="mb-3">Panel de administración</h1>
      <p>Hola, {usuario.nombre}. Crea un curso nuevo:</p>

      <form onSubmit={manejarEnvio}>
        <label htmlFor="titulo" className="form-label">Título</label>
        <input id="titulo" name="titulo" className="form-control mb-2" required />

        <label htmlFor="descripcion" className="form-label">Descripción</label>
        <textarea id="descripcion" name="descripcion" className="form-control mb-2" required />

        <label htmlFor="horas" className="form-label">Horas</label>
        <input id="horas" name="horas" type="number" min="1" className="form-control mb-2" required />

        <label htmlFor="plazas" className="form-label">Plazas</label>
        <input id="plazas" name="plazas" type="number" min="1" className="form-control mb-2" required />

        <label htmlFor="categoria" className="form-label">Categoría</label>
        <select id="categoria" name="categoria" className="form-select mb-3">
          {Object.entries(NOMBRES_CATEGORIA).map(([valor, nombre]) => (
            <option key={valor} value={valor}>{nombre}</option>
          ))}
        </select>

        <button className="btn btn-primary">Crear curso</button>
      </form>

      {mensaje && <p className="alert alert-info mt-3">{mensaje}</p>}
    </section>
  );
}
