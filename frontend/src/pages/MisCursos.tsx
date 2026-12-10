import { useEffect, useState } from "react";
import { Link } from "react-router";
import { obtenerMisCursos } from "../services/inscripcion.service";
import { NOMBRES_CATEGORIA, type Curso } from "../services/curso.service";

export function MisCursos() {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [mensaje, setMensaje] = useState("Cargando…");

  useEffect(() => {
    obtenerMisCursos()
      .then((datos) => {
        setCursos(datos);
        setMensaje(datos.length === 0 ? "Todavía no estás inscrita en ningún curso." : "");
      })
      .catch(() => setMensaje("Inicia sesión para ver tus cursos."));
  }, []);

  return (
    <section>
      <h1 className="mb-4">Mis cursos</h1>
      {mensaje && <p>{mensaje}</p>}
      <div className="row g-3">
        {cursos.map((curso) => (
          <div className="col-md-4" key={curso.id}>
            <div className="card h-100">
              <div className="card-body">
                <span className="badge bg-secondary mb-2">{NOMBRES_CATEGORIA[curso.categoria] ?? curso.categoria}</span>
                <h5 className="card-title">{curso.titulo}</h5>
                <Link to={`/cursos/${curso.id}`} className="btn btn-outline-primary">Ver curso</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}