import { api } from "./service";

export async function registrar(datos: { nombre: string; email: string; password: string }) {
  const { data } = await api.post("/auth/register", datos);
  return data;   
}