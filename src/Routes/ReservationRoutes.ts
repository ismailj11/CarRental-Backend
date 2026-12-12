import { Router } from "express";
import * as ReservationController from "../Controllers/ReservationController";
import { Authenticate, AuthorizeRole } from "../Middlewares/AuthMiddleware";

const router = Router();

router.use(Authenticate);

// Authenticated users
router.get("/GetReservationById/:id", ReservationController.GetReservationById);
router.get("/GetMyReservations", ReservationController.GetMyReservations);
router.post("/CreateReservation", ReservationController.CreateReservation);
router.put("/CancelReservation/:id", ReservationController.CancelReservation);

// Admin only
router.use(AuthorizeRole("Admin"));

router.get("/GetAllReservations", ReservationController.GetAllReservations);
router.put("/UpdateReservationStatus", ReservationController.UpdateReservationStatus);

export default router;