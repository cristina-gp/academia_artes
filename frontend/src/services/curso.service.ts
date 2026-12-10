import { api } from "./service";

export interface Curso {
  id: number;
  titulo: string;
  descripcion: string;
  horas: number;
  plazas: number;
  categoria: string;
  imagenUrl: string | null;
}

export async function obtenerCursos() {
  const { data } = await api.get<Curso[]>("/cursos");
  return data;
}

export async function obtenerCurso(id: string) {
  const { data } = await api.get<Curso>(`/cursos/${id}`);
  return data;
}

export async function crearCurso(datos: Record<string, string>) {
  const { data } = await api.post("/cursos", datos);
  return data;
}

export const NOMBRES_CATEGORIA: Record<string, string> = {
  PINTURA: "Pintura",
  DIBUJO: "Dibujo",
  FOTOGRAFIA: "Fotografía",
  };