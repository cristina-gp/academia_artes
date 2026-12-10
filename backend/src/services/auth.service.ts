import bcrypt from "bcrypt";

import { crearUsuarioModel, buscarUsuarioModel } from "../models/user.model.js";
import { crearToken } from "./token.service.js";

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

export async function loginService(datos: any) {
  const { email, password } = datos ?? {};
  if (!email || !password) {
    return { status: 400, message: "Faltan el email o la contraseña" };
  }

  try {
    const usuario = await buscarUsuarioModel(email);
    if (!usuario) {
      return { status: 401, message: "Email o contraseña incorrectos" };
    }

    const coincide = await bcrypt.compare(password, usuario.password);
    if (!coincide) {
      return { status: 401, message: "Email o contraseña incorrectos" };
    }

    const datosToken = { id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol };
    const token = crearToken(datosToken);

    return { status: 200, message: { token, usuario: datosToken } };
  } catch (error) {
    console.log(error);
    return { status: 500, message: "Error en el servidor" };
  }
}