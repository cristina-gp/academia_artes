import { Router } from "express";
import { listarCursosController, detalleCursoController } from "../controllers/curso.controller.js";

const router = Router();

router.get("/", listarCursosController);
router.get("/:id", detalleCursoController);

export default router;