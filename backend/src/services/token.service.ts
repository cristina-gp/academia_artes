import jwt from "jsonwebtoken";
import "dotenv/config";

export interface DatosToken {
  id: number;
  nombre: string;
  email: string;
  rol: string;
}

const secreto = process.env.JWT_SECRET as string;

export function crearToken(datos: DatosToken) {
  return jwt.sign(datos, secreto, { expiresIn: "2h" });
}

export function validarToken(token: string) {
  return jwt.verify(token, secreto) as DatosToken;
}