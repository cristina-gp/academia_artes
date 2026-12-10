import { api } from "./service";
import type { Curso } from "./curso.service";

export async function inscribirme(cursoId: number) {
  const { data } = await api.post(`/inscripciones/${cursoId}`);
  return data;  
}

export async function obtenerMisCursos() {
  const { data } = await api.get<Curso[]>("/inscripciones/mias");
  return data;
}