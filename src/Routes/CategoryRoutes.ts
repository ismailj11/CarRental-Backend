import { Router } from "express";
import * as CategoryController from "../Controllers/CategoryController";
import { Authenticate, AuthorizeRole } from "../Middlewares/AuthMiddleware";

const router = Router();

// Public
router.get("/GetAllCategories", CategoryController.GetAllCategories);
router.get("/GetCategoryById/:id", CategoryController.GetCategoryById);

// Admin only
router.use(Authenticate, AuthorizeRole("Admin"));

router.post("/AddCategory", CategoryController.AddCategory);
router.put("/UpdateCategory", CategoryController.UpdateCategory);
router.delete("/DeleteCategoryById/:id", CategoryController.DeleteCategoryById);

export default router;