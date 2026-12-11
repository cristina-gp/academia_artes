import { buscarCursoModel } from "../models/curso.model.js";
import { crearInscripcionModel, contarInscritosModel, buscarMisCursosModel } from "../models/inscripcion.model.js";

export async function inscribirseService(userId: number, cursoId: number) {
  if (Number.isNaN(cursoId)) return { status: 400, message: "Id no válido" };
  try {
    const curso = await buscarCursoModel(cursoId);
    if (!curso) return { status: 404, message: "Curso no encontrado" };

    const inscritos = await contarInscritosModel(cursoId);
    if (inscritos >= curso.plazas) return { status: 409, message: "El curso está completo" };

    await crearInscripcionModel(userId, cursoId);
    return { status: 201, message: "Inscripción realizada" };
  } catch (error: any) {
    console.log(error);
    if (error.sqlState === "23505" || error.code === "23505") {
      return { status: 409, message: "Ya estás inscrita en este curso" };
    }
    return { status: 500, message: "Error al inscribirse" };
  }
}

export async function misCursosService(userId: number) {
  try {
    const inscripciones = await buscarMisCursosModel(userId);
    const cursos = inscripciones.map((inscripcion) => inscripcion.curso);
    return { status: 200, message: cursos };
  } catch (error) {
    console.log(error);
    return { status: 500, message: "Error al obtener tus cursos" };
  }
}
