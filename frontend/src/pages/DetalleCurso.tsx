import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { obtenerCurso, NOMBRES_CATEGORIA, type Curso } from "../services/curso.service";

export function DetalleCurso() {
  const { id } = useParams();
  const [curso, setCurso] = useState<Curso | null>(null);
  const [mensaje, setMensaje] = useState("Cargando…");

  useEffect(() => {
    if (!id) return;
    obtenerCurso(id)
      .then((datos) => { setCurso(datos); setMensaje(""); })
      .catch(() => setMensaje("Curso no encontrado."));
  }, [id]);

  if (!curso) return <p>{mensaje}</p>;

  return (
    <section className="col-md-8 mx-auto">
      <span className="badge bg-secondary mb-2">{NOMBRES_CATEGORIA[curso.categoria] ?? curso.categoria}</span>
      <h1>{curso.titulo}</h1>
      <p className="lead">{curso.descripcion}</p>
      <p>{curso.horas} horas · {curso.plazas} plazas</p>
      <Link to="/cursos" className="btn btn-secondary">Volver al catálogo</Link>
    </section>
  );
}