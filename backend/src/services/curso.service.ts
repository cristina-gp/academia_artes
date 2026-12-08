import { buscarCursosModel, buscarCursoModel } from "../models/curso.model.js";

export async function listarCursosService() {
  try {
    const cursos = await buscarCursosModel();
    return { status: 200, message: cursos };
  } catch (error) {
    console.log(error);
    return { status: 500, message: "Error al obtener los cursos" };
  }
}

export async function detalleCursoService(id: number) {
  if (Number.isNaN(id)) return { status: 400, message: "Id no válido" };
  try {
    const curso = await buscarCursoModel(id);
    if (!curso) return { status: 404, message: "Curso no encontrado" };
    return { status: 200, message: curso };
  } catch (error) {
    console.log(error);
    return { status: 500, message: "Error al buscar el curso" };
  }
}