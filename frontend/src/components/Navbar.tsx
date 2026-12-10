import { Link } from "react-router";

export function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/">Academia Artes</Link>
      <div className="d-flex gap-3">
        <Link className="nav-link text-white" to="/">Inicio</Link>
        <Link className="nav-link text-white" to="/cursos">Cursos</Link>
        <Link className="nav-link text-white" to="/registro">Registrarse</Link>
      </div>
    </nav>
  );
}