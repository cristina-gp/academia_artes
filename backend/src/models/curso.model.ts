import { db } from "../prisma/db.js";

export async function buscarCursosModel() {
  const cursos = await db.orm.public.Curso.all();
  return cursos;
}

export async function buscarCursoModel(id: number) {
  const curso = await db.orm.public.Curso.where({ id }).first();
  return curso;
}

export async function crearCursoModel(datos: {
  titulo: string;
  descripcion: string;
  horas: number;
  plazas: number;
  categoria: "PINTURA" | "DIBUJO" | "FOTOGRAFIA" ;
}) {
  const creado = await db.orm.public.Curso.create(datos);
  return creado;
}