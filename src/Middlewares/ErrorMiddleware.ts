import type { Request, Response, NextFunction } from "express";
import { STATUS_CODES } from "node:http";
import { Prisma } from "../DAL/Prisma/client";
import { AppError } from "../Common/AppError";
import { ApiResponse } from "../Common/ApiResponse";

export function errorHandler(
    err: unknown,
    req: Request,
    res: Response,
    next: NextFunction
): void {

    if (res.headersSent) {
        next(err);
        return;
    }

    let statusCode = 500;
    let message = "Internal server error";
    let errors: string[] = [];

    if (err instanceof AppError) {
        statusCode = err.statusCode;
        message = err.message;
        errors = err.errors;
    }

    else if (err instanceof Prisma.PrismaClientKnownRequestError) {
        switch (err.code) {

            case "P2002":
                statusCode = 409;
                message = "Record already exists";
                break;

            case "P2003":
            case "P2014":
                statusCode = 409;
                message = "Relationship constraint violation";
                break;

            case "P2025":
                statusCode = 404;
                message = "Record not found";
                break;

            case "P2034":
                statusCode = 409;
                message = "Transaction conflict";
                break;

            case "P1001":
            case "P1002":
            case "P1017":
            case "P2024":
                statusCode = 503;
                message = "Database unavailable";
                break;
        }
    }

    else if (err instanceof Prisma.PrismaClientInitializationError) {
        statusCode = 503;
        message = "Database unavailable";
    }

    else if (err instanceof Error && "type" in err) {
        switch (err.type) {

            case "entity.parse.failed":
                statusCode = 400;
                message = "Invalid JSON";
                break;

            case "entity.too.large":
                statusCode = 413;
                message = "Request too large";
                break;

            case "encoding.unsupported":
            case "charset.unsupported":
                statusCode = 415;
                message = "Unsupported request format";
                break;
        }
    }

    if (statusCode >= 500) {
        console.error(err);
    }

    const response = new ApiResponse<null>();

    response.success = false;
    response.errorMessage = message;
    response.reasonPhrase = STATUS_CODES[statusCode] ?? "Error";
    response.errors = errors;

    res.status(statusCode).json(response);
}