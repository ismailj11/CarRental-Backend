import { prisma } from "../../DAL/Database";
import type { CategoryDto } from "../DTOs/CategoryDto";
import { AppError } from "../../Common/AppError";

export async function GetAllCategories(): Promise<CategoryDto[]> {

    const categories = await prisma.category.findMany();

    return categories.map(category => ({
        categoryId: category.id,
        categoryName: category.name
    }));
}

export async function GetCategoryById(id: number): Promise<CategoryDto> {

    const category = await prisma.category.findUnique({
        where: { id }
    });

    if (!category) {
        throw new AppError(404, "Category not found");
    }

    return {
        categoryId: category.id,
        categoryName: category.name
    };
}

export async function AddCategory(dto: CategoryDto): Promise<CategoryDto> {

    const category = await prisma.category.create({
        data: {
            name: dto.categoryName
        }
    });

    return {
        categoryId: category.id,
        categoryName: category.name
    };
}

export async function UpdateCategory(dto: CategoryDto): Promise<CategoryDto> {

    const category = await prisma.category.update({
        where: { id: dto.categoryId },
        data: {
            name: dto.categoryName
        }
    });

    return {
        categoryId: category.id,
        categoryName: category.name
    };
}

export async function DeleteCategoryById(id: number): Promise<CategoryDto> {

    const category = await prisma.category.delete({
        where: { id }
    });

    return {
        categoryId: category.id,
        categoryName: category.name
    };
}