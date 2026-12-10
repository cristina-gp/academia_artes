import type { Request, Response, NextFunction } from "express";

export function isAdmin(req: Request, res: Response, next: NextFunction) {
  if (res.locals.usuario?.rol === "ADMIN") {
    next();
    return;
  }
  res.status(403).send("Solo administradores");
}