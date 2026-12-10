import { Router } from "express";
import { registrarController, loginController, yoController } from "../controllers/auth.controller.js";
import { verificarToken } from "../middleware/token.middleware.js";

const router = Router();

router.post("/register", registrarController); 
router.post("/login", loginController);
router.get("/me", verificarToken, yoController); 

export default router;