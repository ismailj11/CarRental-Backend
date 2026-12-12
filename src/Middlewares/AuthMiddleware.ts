import "dotenv/config";
import * as jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";
import { AppError } from "../Common/AppError";
import { GetUserById } from "../BLL/Services/UserService";
import { GetRoleById } from "../BLL/Services/RoleService";

declare global {
    namespace Express {
        interface Request {
            user?: {
                userId: number;
                roleId: number | null;
            };
        }
    }
}

export async function Authenticate(
    req: Request,
    _res: Response,
    next: NextFunction
): Promise<void> {

    const authorization = req.headers.authorization;

    if (!authorization?.startsWith("Bearer ")) {
        throw new AppError(401, "Authentication required");
    }

    const token = authorization.slice(7);
    const secret = process.env.JWT_SECRET;

    if (!secret) {
        throw new AppError(500, "Authentication unavailable");
    }

    let payload: string | jwt.JwtPayload;

    try {
        payload = jwt.verify(token, secret, {
            algorithms: ["HS256"],
            issuer: "CarRental",
            audience: "CarRentalClient"
        });
    } catch {
        throw new AppError(401, "Invalid or expired token");
    }

    if (
        typeof payload === "string" ||
        !payload.sub ||
        typeof payload.exp !== "number"
    ) {
        throw new AppError(401, "Invalid token");
    }

    const userId = Number(payload.sub);

    if (
        !Number.isInteger(userId) ||
        userId <= 0 ||
        userId > 2147483647
    ) {
        throw new AppError(401, "Invalid token");
    }

    try {
        const user = await GetUserById(userId);

        req.user = {
            userId: user.userId,
            roleId: user.roleId
        };
    } catch (err) {
        if (err instanceof AppError && err.statusCode === 404) {
            throw new AppError(401, "Invalid user session");
        }

        throw err;
    }

    next();
}

export function AuthorizeRole(roleName: string) {

    return async function (
        req: Request,
        _res: Response,
        next: NextFunction
    ): Promise<void> {

        if (!req.user) {
            throw new AppError(401, "Authentication required");
        }

        if (req.user.roleId === null) {
            throw new AppError(403, "Access denied");
        }

        const role = await GetRoleById(req.user.roleId);

        if (role.roleName !== roleName) {
            throw new AppError(403, "Access denied");
        }

        next();
    };
}