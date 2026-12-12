import { AppError } from "../../Common/AppError";
import { prisma } from "../../DAL/Database";
import type { RoleDTO } from "../DTOs/RoleDTO";

export async function getAllRoles(): Promise<RoleDTO[]> {
    const roles = await prisma.role.findMany();

    return roles.map(role => ({
        roleId: role.id,
        roleName: role.name
    }));



}

export async function GetRoleById(id: number): Promise<RoleDTO> {

    const role = await prisma.role.findUnique({
        where: { id }
    });

    if (!role) {
        throw new AppError(404, "Role not found");
    }

    return {
        roleId: role.id,
        roleName: role.name
    };
}

export async function AddRole(dto: RoleDTO): Promise<RoleDTO> {

    const role = await prisma.role.create({
        data: {
            name: ValidateRoleName(dto.roleName)
        }
    });

    return {
        roleId: role.id,
        roleName: role.name
    };
}

export async function UpdateRole(dto: RoleDTO): Promise<RoleDTO> {

    const role = await prisma.role.update({
        where: {
            id: dto.roleId
        },
        data: {
            name: ValidateRoleName(dto.roleName)
        }
    });

    return {
        roleId: role.id,
        roleName: role.name
    };
}

export async function DeleteRoleById(id: number): Promise<RoleDTO> {

    const role = await prisma.role.delete({
        where: { id }
    });

    return {
        roleId: role.id,
        roleName: role.name
    };
}

function ValidateRoleName(name: unknown): string {

    if (
        typeof name !== "string" ||
        name.trim().length === 0 ||
        name.trim().length > 50
    ) {
        throw new AppError(400, "Invalid role name");
    }

    return name.trim();
}