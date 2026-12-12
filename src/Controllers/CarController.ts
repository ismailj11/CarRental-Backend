import type { Request, Response } from "express";
import * as CarService from "../BLL/Services/CarService";
import { ApiResponse } from "../Common/ApiResponse";
import { AppError } from "../Common/AppError";

export async function GetAllCars(_req: Request, res: Response) {

    const cars = await CarService.GetAllCars();

    res.status(200).json(new ApiResponse(cars));
}

export async function GetCarById(req: Request, res: Response) {

    const id = ValidateId(req.params.id);

    const car = await CarService.GetCarById(id);

    res.status(200).json(new ApiResponse(car));
}

export async function AddCar(req: Request, res: Response) {

    const car = await CarService.AddCar({
        carId: 0,
        categoryId: ValidateId(req.body?.categoryId),
        locationId: ValidateId(req.body?.locationId),
        brand: req.body?.brand,
        model: req.body?.model,
        plateNumber: req.body?.plateNumber,
        pricePerDay: req.body?.pricePerDay,
        status: req.body?.status
    });

    res.status(201).json(new ApiResponse(car));
}

export async function UpdateCar(req: Request, res: Response) {

    const car = await CarService.UpdateCar({
        carId: ValidateId(req.body?.carId),
        categoryId: ValidateId(req.body?.categoryId),
        locationId: ValidateId(req.body?.locationId),
        brand: req.body?.brand,
        model: req.body?.model,
        plateNumber: req.body?.plateNumber,
        pricePerDay: req.body?.pricePerDay,
        status: req.body?.status
    });

    res.status(200).json(new ApiResponse(car));
}

export async function DeleteCarById(req: Request, res: Response) {

    const id = ValidateId(req.params.id);

    const car = await CarService.DeleteCarById(id);

    res.status(200).json(new ApiResponse(car));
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