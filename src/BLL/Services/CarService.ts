import { prisma } from "../../DAL/Database";
import type { CarDto } from "../DTOs/CarDto";
import { AppError } from "../../Common/AppError";

export async function GetAllCars(): Promise<CarDto[]> {

    const cars = await prisma.car.findMany();

    return cars.map(car => ({
        carId: car.id,
        categoryId: car.category_id,
        locationId: car.location_id,
        brand: car.brand,
        model: car.model,
        plateNumber: car.plate,
        pricePerDay: car.price_per_day?.toNumber() ?? null,
        status: car.status
    }));
}

export async function GetCarById(id: number): Promise<CarDto> {

    const car = await prisma.car.findUnique({
        where: { id }
    });

    if (!car) {
        throw new AppError(404, "Car not found");
    }

    return {
        carId: car.id,
        categoryId: car.category_id,
        locationId: car.location_id,
        brand: car.brand,
        model: car.model,
        plateNumber: car.plate,
        pricePerDay: car.price_per_day?.toNumber() ?? null,
        status: car.status
    };
}

export async function AddCar(dto: CarDto): Promise<CarDto> {

    const car = await prisma.car.create({
        data: {
            category_id: dto.categoryId,
            location_id: dto.locationId,
            brand: dto.brand,
            model: dto.model,
            plate: dto.plateNumber,
            price_per_day: dto.pricePerDay,
            status: dto.status
        }
    });

    return {
        carId: car.id,
        categoryId: car.category_id,
        locationId: car.location_id,
        brand: car.brand,
        model: car.model,
        plateNumber: car.plate,
        pricePerDay: car.price_per_day?.toNumber() ?? null,
        status: car.status
    };
}

export async function UpdateCar(dto: CarDto): Promise<CarDto> {

    const car = await prisma.car.update({
        where: { id: dto.carId },
        data: {
            category_id: dto.categoryId,
            location_id: dto.locationId,
            brand: dto.brand,
            model: dto.model,
            plate: dto.plateNumber,
            price_per_day: dto.pricePerDay,
            status: dto.status
        }
    });

    return {
        carId: car.id,
        categoryId: car.category_id,
        locationId: car.location_id,
        brand: car.brand,
        model: car.model,
        plateNumber: car.plate,
        pricePerDay: car.price_per_day?.toNumber() ?? null,
        status: car.status
    };
}

export async function DeleteCarById(id: number): Promise<CarDto> {

    const car = await prisma.car.delete({
        where: { id }
    });

    return {
        carId: car.id,
        categoryId: car.category_id,
        locationId: car.location_id,
        brand: car.brand,
        model: car.model,
        plateNumber: car.plate,
        pricePerDay: car.price_per_day?.toNumber() ?? null,
        status: car.status
    };
}