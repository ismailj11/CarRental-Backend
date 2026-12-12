import { Router } from "express";
import * as AuthController from "../Controllers/AuthController";

const router = Router();

router.post("/Login", AuthController.Login);

export default router;