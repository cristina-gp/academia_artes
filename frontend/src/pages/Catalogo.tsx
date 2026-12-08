import { useEffect, useState } from "react";
import { Link } from "react-router";
import { obtenerCursos, NOMBRES_CATEGORIA, type Curso } from "../services/curso.service";

export function Catalogo() {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [mensaje, setMensaje] = useState("Cargando cursos…");

  useEffect(() => {
    obtenerCursos()
      .then((datos) => {
        setCursos(datos);
        setMensaje(datos.length === 0 ? "Todavía no hay cursos." : "");
      })
      .catch(() => setMensaje("No se pudieron cargar los cursos."));
  }, []);

  return (
    <section>
      <h1 className="mb-4">Nuestros cursos</h1>
      {mensaje && <p>{mensaje}</p>}

      <div className="row g-3">
        {cursos.map((curso) => (
          <div className="col-md-4" key={curso.id}>
            <div className="card h-100">
              <div className="card-body">
                <span className="badge bg-secondary mb-2">{NOMBRES_CATEGORIA[curso.categoria] ?? curso.categoria}</span>
                <h5 className="card-title">{curso.titulo}</h5>
                <p className="card-text">{curso.horas} horas · {curso.plazas} plazas</p>
                <Link to={`/cursos/${curso.id}`} className="btn btn-outline-primary">Ver curso</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}