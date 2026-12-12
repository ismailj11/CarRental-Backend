import type { Request, Response } from "express";
import * as UserService from "../BLL/Services/UserService";
import { ApiResponse } from "../Common/ApiResponse";
import { AppError } from "../Common/AppError";

export async function GetAllUsers(_req: Request, res: Response) {

    const users = await UserService.GetAllUsers();

    res.status(200).json(new ApiResponse(users));
}

export async function GetUserById(req: Request, res: Response) {

    const id = ValidateId(req.params.id);

    const user = await UserService.GetUserById(id);

    res.status(200).json(new ApiResponse(user));
}

export async function GetCurrentUser(req: Request, res: Response) {

    const user = await UserService.GetUserById(req.user!.userId);

    res.status(200).json(new ApiResponse(user));
}

export async function AddUser(req: Request, res: Response) {

    const user = await UserService.AddUser({
        userId: 0,
        fullName: req.body?.fullName,
        email: req.body?.email,
        password: req.body?.password,
        roleId: ValidateId(req.body?.roleId)
    });

    res.status(201).json(new ApiResponse(user));
}

export async function Register(req: Request, res: Response) {

    const user = await UserService.Register({
        fullName: req.body?.fullName,
        email: req.body?.email,
        password: req.body?.password
    });

    res.status(201).json(new ApiResponse(user));
}

export async function UpdateUser(req: Request, res: Response) {

    const user = await UserService.UpdateUser({
        userId: ValidateId(req.body?.userId),
        fullName: req.body?.fullName,
        email: req.body?.email,
        roleId: ValidateId(req.body?.roleId)
    });

    res.status(200).json(new ApiResponse(user));
}

export async function DeleteUserById(req: Request, res: Response) {

    const id = ValidateId(req.params.id);

    const user = await UserService.DeleteUserById(id);

    res.status(200).json(new ApiResponse(user));
}

export async function ChangePassword(req: Request, res: Response) {

    await UserService.ChangePassword(req.user!.userId, {
        currentPassword: req.body?.currentPassword,
        newPassword: req.body?.newPassword
    });

    res.status(200).json(new ApiResponse(null));
}

function ValidateId(value: unknown): number {

    if (
        (typeof value !== "string" && typeof value !== "number") ||
        !/^[1-9]\d*$/.test(String(value))
    ) {
        throw new AppError(400, "Invalid ID");
    }

    const id = Number(value);

    if (!Number.isInteger(id) || id > 2147483647) {
        throw new AppError(400, "Invalid ID");
    }

    return id;
}