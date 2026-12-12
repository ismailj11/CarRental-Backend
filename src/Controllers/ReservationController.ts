import type { Request, Response } from "express";
import * as ReservationService from "../BLL/Services/ReservationService";
import * as RoleService from "../BLL/Services/RoleService";
import { ApiResponse } from "../Common/ApiResponse";
import { AppError } from "../Common/AppError";

export async function GetAllReservations(_req: Request, res: Response) {

    const reservations = await ReservationService.GetAllReservations();

    res.status(200).json(new ApiResponse(reservations));
}

export async function GetReservationById(req: Request, res: Response) {

    const id = ValidateId(req.params.id);

    const reservation = await ReservationService.GetReservationById(id);

    if (reservation.userId !== req.user!.userId) {

        const roleId = req.user!.roleId;

        if (roleId === null) {
            throw new AppError(403, "Access denied");
        }

        const role = await RoleService.GetRoleById(roleId);

        if (role.roleName !== "Admin") {
            throw new AppError(403, "Access denied");
        }
    }

    res.status(200).json(new ApiResponse(reservation));
}

export async function GetMyReservations(req: Request, res: Response) {

    const reservations = await ReservationService.GetMyReservations(
        req.user!.userId
    );

    res.status(200).json(new ApiResponse(reservations));
}

export async function CreateReservation(req: Request, res: Response) {

    const reservation = await ReservationService.CreateReservation(
        req.user!.userId,
        {
            carId: ValidateId(req.body?.carId),
            pickupLocationId: ValidateId(req.body?.pickupLocationId),
            returnLocationId: ValidateId(req.body?.returnLocationId),
            pickupAt: ValidateDate(req.body?.pickupAt),
            returnAt: ValidateDate(req.body?.returnAt)
        }
    );

    res.status(201).json(new ApiResponse(reservation));
}

export async function CancelReservation(req: Request, res: Response) {

    const id = ValidateId(req.params.id);

    const reservation = await ReservationService.GetReservationById(id);

    if (reservation.userId !== req.user!.userId) {
        throw new AppError(403, "Access denied");
    }

    const result = await ReservationService.CancelReservation(id);

    res.status(200).json(new ApiResponse(result));
}

export async function UpdateReservationStatus(req: Request, res: Response) {

    const id = ValidateId(req.body?.reservationId);
    const status = req.body?.status;

    if (typeof status !== "string") {
        throw new AppError(400, "Invalid reservation status");
    }

    const reservation = await ReservationService.UpdateReservationStatus(
        id,
        status
    );

    res.status(200).json(new ApiResponse(reservation));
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

function ValidateDate(value: unknown): string {

    if (
        typeof value !== "string" ||
        !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,3})?(Z|[+-]\d{2}:\d{2})$/.test(value) ||
        isNaN(Date.parse(value))
    ) {
        throw new AppError(400, "Invalid date format");
    }

    return value;
}