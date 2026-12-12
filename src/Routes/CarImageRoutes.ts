import { Router } from "express";
import * as CarImageController from "../Controllers/CarImageController";
import { Authenticate, AuthorizeRole } from "../Middlewares/AuthMiddleware";

const router = Router();

// Public

router.get("/GetCarImageById/:id", CarImageController.GetCarImageById);
router.get("/GetImagesByCarId/:carId", CarImageController.GetImagesByCarId);

// Admin only
router.use(Authenticate, AuthorizeRole("Admin"));
router.get("/GetAllCarImages", CarImageController.GetAllCarImages);
router.post("/AddCarImage", CarImageController.AddCarImage);
router.put("/UpdateCarImage", CarImageController.UpdateCarImage);
router.delete("/DeleteCarImageById/:id", CarImageController.DeleteCarImageById);

export default router;