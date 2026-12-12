import "dotenv/config";
import * as jwt from "jsonwebtoken";
import { prisma } from "../../DAL/Database";
import type { LoginDto } from "../DTOs/User/LoginDto";
import type { LoginResponseDto } from "../DTOs/User/LoginResponseDto";
import { VerifyPassword } from "../Utils/PasswordUtils";
import { AppError } from "../../Common/AppError";

export async function Login(dto: LoginDto): Promise<LoginResponseDto> {

    if (
        typeof dto.email !== "string" ||
        typeof dto.password !== "string" ||
        !dto.email.trim() ||
        !dto.password
    ) {
        throw new AppError(400, "Email and password are required");
    }

    const user = await prisma.user.findUnique({
        where: {
            email: dto.email.trim().toLowerCase()
        }
    });

    if (!user || !user.password_hash) {
        throw new AppError(401, "Invalid email or password");
    }

    const validPassword = await VerifyPassword(
        dto.password,
        user.password_hash
    );

    if (!validPassword) {
        throw new AppError(401, "Invalid email or password");
    }

    return {
        token: GenerateToken(user.id),
        fullName: user.full_name ?? "",
        message: `Welcome ${user.full_name ?? "back"}!`
    };
}

function GenerateToken(userId: number): string {

    const secret = process.env.JWT_SECRET;

    if (!secret) {
        throw new AppError(500, "Authentication unavailable");
    }

    return jwt.sign(
        {
            sub: userId.toString()
        },
        secret,
        {
            algorithm: "HS256",
            expiresIn: "30m",
            issuer: "CarRental",
            audience: "CarRentalClient"
        }
    );
}