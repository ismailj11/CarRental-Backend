import { Router } from "express";
import * as LocationController from "../Controllers/LocationController";
import { Authenticate, AuthorizeRole } from "../Middlewares/AuthMiddleware";

const router = Router();

// Public
router.get("/GetAllLocations", LocationController.GetAllLocations);
router.get("/GetLocationById/:id", LocationController.GetLocationById);

// Admin only
router.use(Authenticate, AuthorizeRole("Admin"));

router.post("/AddLocation", LocationController.AddLocation);
router.put("/UpdateLocation", LocationController.UpdateLocation);
router.delete("/DeleteLocationById/:id", LocationController.DeleteLocationById);

export default router;