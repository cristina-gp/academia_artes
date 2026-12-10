import { buscarCursosModel, buscarCursoModel, crearCursoModel } from "../models/curso.model.js";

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

export async function crearCursoService(datos: any) {
  const { titulo, descripcion, horas, plazas, categoria } = datos ?? {};
  if (!titulo || !descripcion || !horas || !plazas || !categoria) {
    return { status: 400, message: "Faltan datos del curso" };
  }
  try {
    const curso = await crearCursoModel({
      titulo, descripcion, categoria,
      horas: Number(horas),      
      plazas: Number(plazas),
    });
    return { status: 201, message: curso };
  } catch (error: any) {
    console.log(error);
    if (error.sqlState === "23514" || error.code === "23514") {
      return { status: 400, message: "Categoría no válida" };
    }
    return { status: 500, message: "Error al crear el curso" };
  }
}