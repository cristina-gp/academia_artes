import "dotenv/config";
import express from "express";
import cors from "cors";
import { db } from "./prisma/db.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(
  cors({
    origin: [process.env.FRONT_URL ?? "", "http://localhost:5173"],
  })
);     
     
app.use(express.json());   


app.get("/api/salud", (req, res) => {
  res.json({ ok: true, mensaje: "Academia Artes funcionando" });
});

app.get("/api/prueba-db", async (req, res) => {
  try {
    const usuarios = await db.orm.public.User.all();
    res.json({ ok: true, usuarios });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, error: "No se pudo conectar a la base de datos" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});