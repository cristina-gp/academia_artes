import type { Request, Response } from "express";
import { listarCursosService, detalleCursoService, crearCursoService } from "../services/curso.service.js";

export async function listarCursosController(req: Request, res: Response) {
  const respuesta = await listarCursosService();
  res.status(respuesta.status).send(respuesta.message);
}

export async function detalleCursoController(req: Request, res: Response) {
  const respuesta = await detalleCursoService(Number(req.params.id));
  res.status(respuesta.status).send(respuesta.message);
}

export async function crearCursoController(req: Request, res: Response) {
  const respuesta = await crearCursoService(req.body);
  res.status(respuesta.status).send(respuesta.message);
}