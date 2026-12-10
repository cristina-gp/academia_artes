import { Router } from "express";
import { listarCursosController, detalleCursoController, crearCursoController } from "../controllers/curso.controller.js";
import { verificarToken } from "../middleware/token.middleware.js";
import { isAdmin } from "../middleware/admin.middleware.js";

const router = Router();

router.get("/", listarCursosController);
router.get("/:id", detalleCursoController);
router.post("/", verificarToken, isAdmin, crearCursoController);

export default router;