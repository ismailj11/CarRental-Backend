import { Router } from "express";
import * as CarController from "../Controllers/CarController";
import { Authenticate, AuthorizeRole } from "../Middlewares/AuthMiddleware";

const router = Router();

// Public
router.get("/GetAllCars", CarController.GetAllCars);
router.get("/GetCarById/:id", CarController.GetCarById);

// Admin only
router.use(Authenticate, AuthorizeRole("Admin"));

router.post("/AddCar", CarController.AddCar);
router.put("/UpdateCar", CarController.UpdateCar);
router.delete("/DeleteCarById/:id", CarController.DeleteCarById);

export default router;