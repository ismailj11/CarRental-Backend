import { Router } from "express";
import * as UserController from "../Controllers/UserController";
import { Authenticate, AuthorizeRole } from "../Middlewares/AuthMiddleware";

const router = Router();

// Public
router.post("/Register", UserController.Register);

// Any authenticated user
router.get("/GetCurrentUser", Authenticate, UserController.GetCurrentUser);
router.put("/ChangePassword", Authenticate, UserController.ChangePassword);

// Admin only
router.get("/GetAllUsers", Authenticate, AuthorizeRole("Admin"), UserController.GetAllUsers);
router.get("/GetUserById/:id", Authenticate, AuthorizeRole("Admin"), UserController.GetUserById);
router.post("/AddUser", Authenticate, AuthorizeRole("Admin"), UserController.AddUser);
router.put("/UpdateUser", Authenticate, AuthorizeRole("Admin"), UserController.UpdateUser);
router.delete("/DeleteUserById/:id", Authenticate, AuthorizeRole("Admin"), UserController.DeleteUserById);

export default router;


