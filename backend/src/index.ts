import "dotenv/config";
import express from "express";
import cors from "cors";
import authRouter from "./routers/auth.router.js";   
import cursoRouter from "./routers/curso.router.js";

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

app.use("/api/auth", authRouter);  
app.use("/api/cursos", cursoRouter); 

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});