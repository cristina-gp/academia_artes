import { useEffect, useState } from "react";
import { Link } from "react-router";
import axios from "axios";

export function Inicio() {
  const [estadoApi, setEstadoApi] = useState("Comprobando la API…");

  useEffect(() => {
    async function comprobar() {
      try {
        const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/salud`);
        setEstadoApi(data.mensaje);
      } catch {
        setEstadoApi("API no disponible");
      }
    }
    comprobar();
  }, []);

  return (
    <section className="text-center py-5">
      <h1 className="display-4">Academia Artes</h1>
      <p className="lead">Cursos de pintura, dibujo y fotografía.</p>
      <Link to="/registro" className="btn btn-primary btn-lg">Crear mi cuenta</Link>
      <p className="text-muted small mt-4">{estadoApi}</p>
    </section>
  );
}