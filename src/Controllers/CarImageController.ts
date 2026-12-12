import type { Request, Response } from "express";
import * as CarImageService from "../BLL/Services/CarImageService";
import { ApiResponse } from "../Common/ApiResponse";
import { AppError } from "../Common/AppError";

export async function GetAllCarImages(_req: Request, res: Response) {

    const images = await CarImageService.GetAllCarImages();

    res.status(200).json(new ApiResponse(images));
}

export async function GetCarImageById(req: Request, res: Response) {

    const id = ValidateId(req.params.id);

    const image = await CarImageService.GetCarImageById(id);

    res.status(200).json(new ApiResponse(image));
}

export async function GetImagesByCarId(req: Request, res: Response) {

    const carId = ValidateId(req.params.carId);

    const images = await CarImageService.GetImagesByCarId(carId);

    res.status(200).json(new ApiResponse(images));
}

export async function AddCarImage(req: Request, res: Response) {

    const image = await CarImageService.AddCarImage({
        carImageId: 0,
        carId: ValidateId(req.body?.carId),
        imageUrl: req.body?.imageUrl
    });

    res.status(201).json(new ApiResponse(image));
}

export async function UpdateCarImage(req: Request, res: Response) {

    const image = await CarImageService.UpdateCarImage({
        carImageId: ValidateId(req.body?.carImageId),
        carId: ValidateId(req.body?.carId),
        imageUrl: req.body?.imageUrl
    });

    res.status(200).json(new ApiResponse(image));
}

export async function DeleteCarImageById(req: Request, res: Response) {

    const id = ValidateId(req.params.id);

    const image = await CarImageService.DeleteCarImageById(id);

    res.status(200).json(new ApiResponse(image));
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