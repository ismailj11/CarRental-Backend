import { prisma } from "../../DAL/Database";
import type { CarImageDto } from "../DTOs/CarImageDto";
import { AppError } from "../../Common/AppError";

export async function GetAllCarImages(): Promise<CarImageDto[]> {

    const images = await prisma.car_image.findMany();

    return images.map(image => ({
        carImageId: image.id,
        carId: image.car_id,
        imageUrl: image.image_url
    }));
}

export async function GetCarImageById(id: number): Promise<CarImageDto> {

    const image = await prisma.car_image.findUnique({
        where: { id }
    });

    if (!image) {
        throw new AppError(404, "Car image not found");
    }

    return {
        carImageId: image.id,
        carId: image.car_id,
        imageUrl: image.image_url
    };
}

export async function GetImagesByCarId(carId: number): Promise<CarImageDto[]> {

    const images = await prisma.car_image.findMany({
        where: {
            car_id: carId
        }
    });

    return images.map(image => ({
        carImageId: image.id,
        carId: image.car_id,
        imageUrl: image.image_url
    }));
}

export async function AddCarImage(dto: CarImageDto): Promise<CarImageDto> {

    const image = await prisma.car_image.create({
        data: {
            car_id: dto.carId,
            image_url: dto.imageUrl
        }
    });

    return {
        carImageId: image.id,
        carId: image.car_id,
        imageUrl: image.image_url
    };
}

export async function UpdateCarImage(dto: CarImageDto): Promise<CarImageDto> {

    const image = await prisma.car_image.update({
        where: { id: dto.carImageId },
        data: {
            car_id: dto.carId,
            image_url: dto.imageUrl
        }
    });

    return {
        carImageId: image.id,
        carId: image.car_id,
        imageUrl: image.image_url
    };
}

export async function DeleteCarImageById(id: number): Promise<CarImageDto> {

    const image = await prisma.car_image.delete({
        where: { id }
    });

    return {
        carImageId: image.id,
        carId: image.car_id,
        imageUrl: image.image_url
    };
}