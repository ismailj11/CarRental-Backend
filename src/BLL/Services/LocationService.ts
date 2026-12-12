import { prisma } from "../../DAL/Database";
import type { LocationDto } from "../DTOs/LocationDto";
import { AppError } from "../../Common/AppError";



export async function GetAllLocations(): Promise<LocationDto[]> {

    const locations = await prisma.location.findMany();

    return locations.map(location => ({
        locationId: location.id,
        locationName: location.name,
        city: location.city,
        address: location.address
    }));
}

export async function GetLocationById(id: number): Promise<LocationDto> {

    const location = await prisma.location.findUnique({
        where: { id }
    });

    if (!location) {
        throw new AppError(404, "Location not found");
    }

    return {
        locationId: location.id,
        locationName: location.name,
        city: location.city,
        address: location.address
    };
}


export async function AddLocation(dto: LocationDto): Promise<LocationDto> {

    const location = await prisma.location.create({
        data: {
            name: dto.locationName,
            city: dto.city,
            address: dto.address
        }
    });

    return {
        locationId: location.id,
        locationName: location.name,
        city: location.city,
        address: location.address
    };
}

export async function UpdateLocation(dto: LocationDto): Promise<LocationDto> {

    const location = await prisma.location.update({
        where: { id: dto.locationId },
        data: {
            name: dto.locationName,
            city: dto.city,
            address: dto.address
        }
    });

    return {
        locationId: location.id,
        locationName: location.name,
        city: location.city,
        address: location.address
    };
}

export async function DeleteLocationById(id: number): Promise<LocationDto> {

    const location = await prisma.location.delete({
        where: { id }
    });

    return {
        locationId: location.id,
        locationName: location.name,
        city: location.city,
        address: location.address
    };
}
