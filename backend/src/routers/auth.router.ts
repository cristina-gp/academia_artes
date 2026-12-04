import { Router } from "express";
import { registrarController } from "../controllers/auth.controller.js";

const router = Router();

router.post("/register", registrarController);  

export default router;