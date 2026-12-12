import { prisma } from "../../DAL/Database";
import type { UserDto } from "../DTOs/User/UserDTO";
import type { UserResponseDto } from "../DTOs/User/UserResponseDto";
import type { ChangePasswordDto } from "../DTOs/User/ChangePasswordDto";
import { HashPassword, VerifyPassword } from "../Utils/PasswordUtils";
import { AppError } from "../../Common/AppError";
import type { RegisterDto } from "../DTOs/User/RegisterDto";


export async function GetAllUsers(): Promise<UserResponseDto[]> {

    const users = await prisma.user.findMany({
        omit: { password_hash: true }
    });

    return users.map(user => ({
        userId: user.id,
        fullName: user.full_name,
        email: user.email,
        roleId: user.role_id
    }));
}

export async function GetUserById(id: number): Promise<UserResponseDto> {

    const user = await prisma.user.findUnique({
        where: { id },
        omit: { password_hash: true }
    });

    if (!user) {
        throw new AppError(404, "User not found");
    }

    return {
        userId: user.id,
        fullName: user.full_name,
        email: user.email,
        roleId: user.role_id
    };
}

export async function AddUser(dto: UserDto): Promise<UserResponseDto> {

    if (!dto.password) {
        throw new AppError(400, "Password is required");
    }

    const email = dto.email.trim().toLowerCase();

    const existingUser = await prisma.user.findUnique({
        where: { email }
    });

    if (existingUser) {
        throw new AppError(409, "Email already exists");
    }

    const passwordHash = await HashPassword(dto.password);

    const user = await prisma.user.create({
        data: {
            full_name: dto.fullName,
            email,
            password_hash: passwordHash,
            role_id: dto.roleId
        },
        omit: { password_hash: true }
    });

    return {
        userId: user.id,
        fullName: user.full_name,
        email: user.email,
        roleId: user.role_id
    };
}

export async function Register(dto: RegisterDto): Promise<UserResponseDto> {

    const role = await prisma.role.findFirst({
        where: { name: "Customer" }
    });

    if (!role) {
        throw new AppError(500, "Registration unavailable");
    }

    return await AddUser({
        userId: 0,
        fullName: dto.fullName,
        email: dto.email,
        password: dto.password,
        roleId: role.id
    });
}

export async function UpdateUser(dto: UserDto): Promise<UserResponseDto> {

    const email = dto.email.trim().toLowerCase();

    const existingUser = await prisma.user.findUnique({
        where: { email }
    });

    if (existingUser && existingUser.id !== dto.userId) {
        throw new AppError(409, "Email already exists");
    }

    const user = await prisma.user.update({
        where: { id: dto.userId },
        data: {
            full_name: dto.fullName,
            email,
            role_id: dto.roleId
        },
        omit: { password_hash: true }
    });

    return {
        userId: user.id,
        fullName: user.full_name,
        email: user.email,
        roleId: user.role_id
    };
}

export async function DeleteUserById(id: number): Promise<UserResponseDto> {

    const user = await prisma.user.delete({
        where: { id },
        omit: { password_hash: true }
    });

    return {
        userId: user.id,
        fullName: user.full_name,
        email: user.email,
        roleId: user.role_id
    };
}

export async function ChangePassword(
    userId: number,
    dto: ChangePasswordDto
): Promise<void> {

    const user = await prisma.user.findUnique({
        where: { id: userId }
    });

    if (!user) {
        throw new AppError(404, "User not found");
    }

    if (
        !user.password_hash ||
        !await VerifyPassword(dto.currentPassword, user.password_hash)
    ) {
        throw new AppError(400, "Incorrect current password");
    }

    const passwordHash = await HashPassword(dto.newPassword);

    const result = await prisma.user.updateMany({
        where: {
            id: userId,
            password_hash: user.password_hash
        },
        data: {
            password_hash: passwordHash
        }
    });

    if (result.count === 0) {
        throw new AppError(409, "Password was already changed");
    }

}