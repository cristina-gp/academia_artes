import { Navigate, useOutletContext } from "react-router";
import type { Usuario } from "../services/auth.service";

export function Admin() {
  const { usuario } = useOutletContext<{ usuario: Usuario | null }>();

  if (usuario?.rol !== "ADMIN") return <Navigate to="/" />;

  return (
    <section>
      <h1 className="mb-3">Panel de administración</h1>
      <p>Hola, {usuario.nombre}. Desde aquí podrás crear cursos nuevos.</p>
    </section>
  );
}