import { Link } from "react-router";
import type { Usuario } from "../services/auth.service";

interface Props {
  usuario: Usuario | null;
  onSalir: () => void;
}

export function Navbar({ usuario, onSalir }: Props) {
  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/">
        Academia Artes
      </Link>
      <div className="d-flex gap-3">
        <Link className="nav-link text-white" to="/">
          Inicio
        </Link>
        <Link className="nav-link text-white" to="/cursos">
          Cursos
        </Link>
        {usuario ? (
          <>
            {usuario.rol === "ADMIN" && (
              <Link className="nav-link text-white" to="/admin">
                Panel
              </Link>
            )}
             <Link className="nav-link text-white" to="/mis-cursos">Mis cursos</Link>   
            <span className="text-white">Hola, {usuario.nombre}</span>
            <button className="btn btn-outline-light btn-sm" onClick={onSalir}>
              Salir
            </button>
          </>
        ) : (
          <>
            <Link className="nav-link text-white" to="/registro">
              Registrarse
            </Link>
            <Link className="nav-link text-white" to="/login">
              Entrar
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
