import "dotenv/config";
import express from "express";
import cors from "cors";
import { db } from "./prisma/db.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());           // de momento abierto; al desplegar lo cerramos a tu web
app.use(express.json());   // para leer el JSON que envía el frontend (req.body)

// 1 · ¿Está vivo el servidor?
app.get("/api/salud", (req, res) => {
  res.json({ ok: true, mensaje: "Academia Artes funcionando" });
});

// 2 · ¿Llega a la base de datos?
app.get("/api/prueba-db", async (req, res) => {
  try {
    const usuarios = await db.orm.public.User.all();
    res.json({ ok: true, usuarios });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, error: "No se pudo conectar con la base de datos" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});