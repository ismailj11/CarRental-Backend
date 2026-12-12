import { Router } from "express";
import roleRoutes from "./RoleRoutes";
import userRoutes  from "./UserRoutes";
import authRoutes from "./AuthRoutes";
import locationRoutes from "./LocationRoutes";
import categoryRoutes from "./CategoryRoutes";
import carRoutes from "./CarRoutes";
import carImageRoutes from "./CarImageRoutes";
import pricingSettingRoutes from "./PricingSettingRoutes";
import reservationRoutes from "./ReservationRoutes";



const router = Router();

router.use("/roles", roleRoutes);
router.use("/users", userRoutes);
router.use("/auth", authRoutes);
router.use("/locations", locationRoutes);
router.use("/categories", categoryRoutes);
router.use("/cars", carRoutes);
router.use("/carimages", carImageRoutes);
router.use("/pricingsettings", pricingSettingRoutes);
router.use("/reservations", reservationRoutes);


export default router;