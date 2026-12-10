import { useEffect, useState } from "react";
import { Link, useOutletContext, useParams } from "react-router";
import axios from "axios";
import { obtenerCurso, NOMBRES_CATEGORIA, type Curso } from "../services/curso.service";
import { inscribirme } from "../services/inscripcion.service";
import type { Usuario } from "../services/auth.service";

export function DetalleCurso() {
  const { id } = useParams();
  const { usuario } = useOutletContext<{ usuario: Usuario | null }>();
  const [curso, setCurso] = useState<Curso | null>(null);
  const [mensaje, setMensaje] = useState("Cargando…");
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    if (!id) return;
    obtenerCurso(id)
      .then((datos) => { setCurso(datos); setMensaje(""); })
      .catch(() => setMensaje("Curso no encontrado."));
  }, [id]);

  async function manejarInscripcion() {
    if (!curso) return;
    try {
      setAviso(await inscribirme(curso.id));
    } catch (error) {
      setAviso(axios.isAxiosError(error) ? String(error.response?.data) : "Error de conexión");
    }
  }

  if (!curso) return <p>{mensaje}</p>;

  return (
    <section className="col-md-8 mx-auto">
      <span className="badge bg-secondary mb-2">{NOMBRES_CATEGORIA[curso.categoria] ?? curso.categoria}</span>
      <h1>{curso.titulo}</h1>
      <p className="lead">{curso.descripcion}</p>
      <p>{curso.horas} horas · {curso.plazas} plazas</p>

      {usuario ? (
        <button className="btn btn-primary me-2" onClick={manejarInscripcion}>Inscribirme</button>
      ) : (
        <Link to="/login" className="btn btn-primary me-2">Entra para inscribirte</Link>
      )}
      <Link to="/cursos" className="btn btn-secondary">Volver al catálogo</Link>

      {aviso && <p className="alert alert-info mt-3">{aviso}</p>}
    </section>
  );
}