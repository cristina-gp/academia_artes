import type { Request, Response, NextFunction } from "express";
import { validarToken } from "../services/token.service.js";

export function verificarToken(req: Request, res: Response, next: NextFunction) {
  const cabecera = req.headers.authorization;   

  if (!cabecera || !cabecera.startsWith("Bearer ")) {
    res.status(401).send("Falta el token");
    return;
  }

  try {
    const token = cabecera.replace("Bearer ", "");
    res.locals.usuario = validarToken(token);   
    next();                                    
  } catch {
    res.status(401).send("Token no válido o caducado");
  }
}