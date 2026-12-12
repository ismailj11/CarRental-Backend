import { Router } from "express";
import * as RoleController from "../Controllers/RoleController";
import { Authenticate, AuthorizeRole } from "../Middlewares/AuthMiddleware";

const router = Router();

router.use(Authenticate, AuthorizeRole("Admin"));

router.get("/GetAllRoles", RoleController.getRoles);
router.get("/GetRoleById/:id", RoleController.GetRoleById);
router.post("/AddRole", RoleController.AddRole);
router.put("/UpdateRole", RoleController.UpdateRole);
router.delete("/DeleteRoleById/:id", RoleController.DeleteRoleById);


export default router;