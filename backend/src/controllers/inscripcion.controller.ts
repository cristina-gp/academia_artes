import type { Request, Response } from "express";
import { inscribirseService, misCursosService } from "../services/inscripcion.service.js";

export async function inscribirseController(req: Request, res: Response) {
  const respuesta = await inscribirseService(res.locals.usuario.id, Number(req.params.cursoId));
  res.status(respuesta.status).send(respuesta.message);
}

export async function misCursosController(req: Request, res: Response) {
  const respuesta = await misCursosService(res.locals.usuario.id);
  res.status(respuesta.status).send(respuesta.message);
}
