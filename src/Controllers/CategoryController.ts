import type { Request, Response } from "express";
import * as CategoryService from "../BLL/Services/CategoryService";
import { ApiResponse } from "../Common/ApiResponse";
import { AppError } from "../Common/AppError";

export async function GetAllCategories(_req: Request, res: Response) {

    const categories = await CategoryService.GetAllCategories();

    res.status(200).json(new ApiResponse(categories));
}

export async function GetCategoryById(req: Request, res: Response) {

    const id = ValidateId(req.params.id);

    const category = await CategoryService.GetCategoryById(id);

    res.status(200).json(new ApiResponse(category));
}

export async function AddCategory(req: Request, res: Response) {

    const category = await CategoryService.AddCategory({
        categoryId: 0,
        categoryName: req.body?.categoryName
    });

    res.status(201).json(new ApiResponse(category));
}

export async function UpdateCategory(req: Request, res: Response) {

    const category = await CategoryService.UpdateCategory({
        categoryId: ValidateId(req.body?.categoryId),
        categoryName: req.body?.categoryName
    });

    res.status(200).json(new ApiResponse(category));
}

export async function DeleteCategoryById(req: Request, res: Response) {

    const id = ValidateId(req.params.id);

    const category = await CategoryService.DeleteCategoryById(id);

    res.status(200).json(new ApiResponse(category));
}

function ValidateId(value: unknown): number {

    if (
        (typeof value !== "string" && typeof value !== "number") ||
        !/^[1-9]\d*$/.test(String(value))
    ) {
        throw new AppError(400, "Invalid category ID");
    }

    const id = Number(value);

    if (!Number.isInteger(id) || id > 2147483647) {
        throw new AppError(400, "Invalid category ID");
    }

    return id;
}