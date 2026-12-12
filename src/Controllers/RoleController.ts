import type { Request, Response } from "express";
import { getAllRoles } from "../BLL/Services/RoleService";
import { ApiResponse } from "../Common/ApiResponse";
import * as RoleService from "../BLL/Services/RoleService";
import { AppError } from "../Common/AppError";
export async function getRoles(req: Request, res: Response) {
    const roles = await getAllRoles();

    res.status(200).json(new ApiResponse(roles));
}

export async function GetRoleById(req: Request, res: Response) {

    const id = ValidateId(req.params.id);

    const role = await RoleService.GetRoleById(id);

    res.status(200).json(new ApiResponse(role));
}

export async function AddRole(req: Request, res: Response) {

    const role = await RoleService.AddRole({
        roleId: 0,
        roleName: req.body?.roleName
    });

    res.status(201).json(new ApiResponse(role));
}

export async function UpdateRole(req: Request, res: Response) {

    const role = await RoleService.UpdateRole({
        roleId: ValidateId(String(req.body?.roleId)),
        roleName: req.body?.roleName
    });

    res.status(200).json(new ApiResponse(role));
}

export async function DeleteRoleById(req: Request, res: Response) {

    const id = ValidateId(req.params.id);

    const role = await RoleService.DeleteRoleById(id);

    res.status(200).json(new ApiResponse(role));
}


function ValidateId(value: unknown): number {

    if (typeof value !== "string" || !/^[1-9]\d*$/.test(value)) {
        throw new AppError(400, "Invalid role ID");
    }

    const id = Number(value);

    if (!Number.isInteger(id) || id > 2147483647) {
        throw new AppError(400, "Invalid role ID");
    }

    return id;
}