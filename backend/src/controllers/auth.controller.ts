import type { Request, Response } from "express";
import { registrarService } from "../services/auth.service.js";

export async function registrarController(req: Request, res: Response) {
  const respuesta = await registrarService(req.body);   
  res.status(respuesta.status).send(respuesta.message); 
}