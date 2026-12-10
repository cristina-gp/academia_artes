import type { Request, Response } from "express";
import { registrarService, loginService } from "../services/auth.service.js";

export async function registrarController(req: Request, res: Response) {
  const respuesta = await registrarService(req.body);   
  res.status(respuesta.status).send(respuesta.message); 
}

export async function loginController(req: Request, res: Response) {
  const respuesta = await loginService(req.body);
  res.status(respuesta.status).send(respuesta.message);
}

export function yoController(req: Request, res: Response) {
  res.status(200).send(res.locals.usuario);  
}