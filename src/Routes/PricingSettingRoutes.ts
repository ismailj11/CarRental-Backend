import { Router } from "express";
import * as PricingSettingController from "../Controllers/PricingSettingController";
import { Authenticate, AuthorizeRole } from "../Middlewares/AuthMiddleware";

const router = Router();

// Public
router.get("/GetPricingSettings", PricingSettingController.GetPricingSettings);

// Admin only
router.use(Authenticate, AuthorizeRole("Admin"));

router.put("/UpdatePricingSettings", PricingSettingController.UpdatePricingSettings);

export default router;