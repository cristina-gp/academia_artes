import { db } from "../prisma/db.js";

interface NuevoUsuario {
  nombre: string;
  email: string;
  password: string;
}

export async function crearUsuarioModel(nuevoUsuario: NuevoUsuario) {
  const nuevoUser = await db.orm.public.User.create(nuevoUsuario);
  return nuevoUser;
}

export async function buscarUsuarioModel(email: string) {
  const usuario = await db.orm.public.User.where({ email }).first();
  return usuario;
}
