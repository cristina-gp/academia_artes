import type { Request, Response } from "express";
import { listarCursosService, detalleCursoService } from "../services/curso.service.js";

export async function listarCursosController(req: Request, res: Response) {
  const respuesta = await listarCursosService();
  res.status(respuesta.status).send(respuesta.message);
}

export async function detalleCursoController(req: Request, res: Response) {
  const respuesta = await detalleCursoService(Number(req.params.id));
  res.status(respuesta.status).send(respuesta.message);
}