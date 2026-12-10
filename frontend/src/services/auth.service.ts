import { api } from "./service";

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  rol: string;
}

export async function registrar(datos: { nombre: string; email: string; password: string }) {
  const { data } = await api.post("/auth/register", datos);
  return data;   
}
export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  rol: string;
}

export async function login(datos: { email: string; password: string }) {
  const { data } = await api.post<{ token: string; usuario: Usuario }>("/auth/login", datos);
  localStorage.setItem("token", data.token);                       
  localStorage.setItem("usuario", JSON.stringify(data.usuario));   
  return data.usuario;
}

export function cerrarSesion() {
  localStorage.removeItem("token");
  localStorage.removeItem("usuario");
}

export function leerUsuario(): Usuario | null {
  const guardado = localStorage.getItem("usuario");
  return guardado ? JSON.parse(guardado) : null;
}