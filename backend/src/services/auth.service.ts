import bcrypt from "bcrypt";

import { crearUsuarioModel } from "../models/user.model.js";

export async function registrarService(datos: any) {
  const { nombre, email, password } = datos ?? {};

  if (!nombre || !email || !password) {
    return { status: 400, message: "Faltan datos: nombre, email o contraseña" };
  }

    if (String(password).length < 8) {
      return {
        status: 400,
        message: "La contraseña debe contener al menos 8 caracteres",
      };
    }

    try {
      const saltRounds = 10;
      const hash = await bcrypt.hash(password, saltRounds);

      await crearUsuarioModel({ nombre, email, password: hash });

      return { status: 201, message: "Usuario registrado" };
    } catch (error: any) {
      console.log(error);
      if (error.sqlState === "23505" || error.code === "23505") {
        return { status: 409, message: "Ese email ya está registrado" };
      }
      return { status: 400, message: "Error al crear el usuario" };
    }
  }

