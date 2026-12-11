import { Router } from "express";
import { inscribirseController, misCursosController } from "../controllers/inscripcion.controller.js";
import { verificarToken } from "../middleware/token.middleware.js";

const router = Router();

router.use(verificarToken);
router.get("/mias", misCursosController);
router.post("/:cursoId", inscribirseController);

export default router;
