import type { Request, Response } from "express";
import * as LocationService from "../BLL/Services/LocationService";
import { ApiResponse } from "../Common/ApiResponse";
import { AppError } from "../Common/AppError";

export async function GetAllLocations(_req: Request, res: Response) {

    const locations = await LocationService.GetAllLocations();

    res.status(200).json(new ApiResponse(locations));
}

export async function GetLocationById(req: Request, res: Response) {

    const id = ValidateId(req.params.id);

    const location = await LocationService.GetLocationById(id);

    res.status(200).json(new ApiResponse(location));
}

export async function AddLocation(req: Request, res: Response) {

    const location = await LocationService.AddLocation({
        locationId: 0,
        locationName: req.body?.locationName,
        city: req.body?.city,
        address: req.body?.address
    });

    res.status(201).json(new ApiResponse(location));
}

export async function UpdateLocation(req: Request, res: Response) {

    const location = await LocationService.UpdateLocation({
        locationId: ValidateId(req.body?.locationId),
        locationName: req.body?.locationName,
        city: req.body?.city,
        address: req.body?.address
    });

    res.status(200).json(new ApiResponse(location));
}

export async function DeleteLocationById(req: Request, res: Response) {

    const id = ValidateId(req.params.id);

    const location = await LocationService.DeleteLocationById(id);

    res.status(200).json(new ApiResponse(location));
}

function ValidateId(value: unknown): number {

    if (
        (typeof value !== "string" && typeof value !== "number") ||
        !/^[1-9]\d*$/.test(String(value))
    ) {
        throw new AppError(400, "Invalid location ID");
    }

    const id = Number(value);

    if (!Number.isInteger(id) || id > 2147483647) {
        throw new AppError(400, "Invalid location ID");
    }

    return id;
}