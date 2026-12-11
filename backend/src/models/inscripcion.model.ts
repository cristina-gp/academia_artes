import { db } from "../prisma/db.js";

export async function crearInscripcionModel(userId: number, cursoId: number) {
  const inscripcion = await db.orm.public.Inscripcion.create({ userId, cursoId });
  return inscripcion;
}

export async function contarInscritosModel(cursoId: number) {
  const inscripciones = await db.orm.public.Inscripcion.where({ cursoId }).all();
  return inscripciones.length;
}

export async function buscarMisCursosModel(userId: number) {
  const inscripciones = await db.orm.public.Inscripcion.where({ userId }).include("curso").all();
  return inscripciones;
}
