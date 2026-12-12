import { prisma } from "../../DAL/Database";
import type { ReservationDto } from "../DTOs/ReservationDto";
import { AppError } from "../../Common/AppError";
import type { CreateReservationDto } from "../DTOs/CreateReservationDto";


export async function GetAllReservations(): Promise<ReservationDto[]> {

    const reservations = await prisma.reservation.findMany();

    return reservations.map(reservation => ({
        reservationId: reservation.id,
        userId: reservation.user_id,
        carId: reservation.car_id,
        pickupLocationId: reservation.pickup_location_id,
        returnLocationId: reservation.return_location_id,
        pickupAt: reservation.pickup_at,
        returnAt: reservation.return_at,
        totalAmount: reservation.total_amount?.toNumber() ?? null,
        status: reservation.status
    }));
}

export async function GetReservationById(id: number): Promise<ReservationDto> {

    const reservation = await prisma.reservation.findUnique({
        where: { id }
    });

    if (!reservation) {
        throw new AppError(404, "Reservation not found");
    }

    return {
        reservationId: reservation.id,
        userId: reservation.user_id,
        carId: reservation.car_id,
        pickupLocationId: reservation.pickup_location_id,
        returnLocationId: reservation.return_location_id,
        pickupAt: reservation.pickup_at,
        returnAt: reservation.return_at,
        totalAmount: reservation.total_amount?.toNumber() ?? null,
        status: reservation.status
    };
}

export async function GetMyReservations(userId: number): Promise<ReservationDto[]> {

    const reservations = await prisma.reservation.findMany({
        where: {
            user_id: userId
        }
    });

    return reservations.map(reservation => ({
        reservationId: reservation.id,
        userId: reservation.user_id,
        carId: reservation.car_id,
        pickupLocationId: reservation.pickup_location_id,
        returnLocationId: reservation.return_location_id,
        pickupAt: reservation.pickup_at,
        returnAt: reservation.return_at,
        totalAmount: reservation.total_amount?.toNumber() ?? null,
        status: reservation.status
    }));
}

export async function CreateReservation(
    userId: number,
    dto: CreateReservationDto
): Promise<ReservationDto> {

    const pickupAt = new Date(dto.pickupAt);
    const returnAt = new Date(dto.returnAt);

    if (isNaN(pickupAt.getTime()) || isNaN(returnAt.getTime())) {
        throw new AppError(400, "Invalid reservation dates");
    }

    if (pickupAt.getTime() <= Date.now()) {
        throw new AppError(400, "Pickup date must be in the future");
    }

    if (returnAt <= pickupAt) {
        throw new AppError(400, "Return date must be after pickup date");
    }

    return await prisma.$transaction(async tx => {

        const car = await tx.car.findUnique({
            where: { id: dto.carId }
        });

        if (!car) {
            throw new AppError(404, "Car not found");
        }

        if (car.status !== "Available") {
            throw new AppError(409, "Car is unavailable");
        }

        if (car.location_id !== dto.pickupLocationId) {
            throw new AppError(400, "Invalid pickup location");
        }

        const returnLocation = await tx.location.findUnique({
            where: { id: dto.returnLocationId }
        });

        if (!returnLocation) {
            throw new AppError(404, "Return location not found");
        }

        const overlappingReservation = await tx.reservation.findFirst({
            where: {
                car_id: dto.carId,
                OR: [
                    { status: { not: "Cancelled" } },
                    { status: null }
                ],
                pickup_at: { lt: returnAt },
                return_at: { gt: pickupAt }
            }
        });

        if (overlappingReservation) {
            throw new AppError(409, "Car is already reserved for these dates");
        }

        const settings = await tx.pricing_setting.findUnique({
            where: { id: 1 }
        });

        if (
            !settings ||
            settings.service_fee === null ||
            settings.one_way_fee === null ||
            car.price_per_day === null
        ) {
            throw new AppError(500, "Pricing configuration is incomplete");
        }

        if (
            car.price_per_day.lt(0) ||
            settings.service_fee.lt(0) ||
            settings.one_way_fee.lt(0)
        ) {
            throw new AppError(500, "Invalid pricing configuration");
        }

        const rentalDays = Math.ceil(
            (returnAt.getTime() - pickupAt.getTime()) /
            (1000 * 60 * 60 * 24)
        );

        let totalAmount = car.price_per_day
            .times(rentalDays)
            .plus(settings.service_fee);

        if (dto.pickupLocationId !== dto.returnLocationId) {
            totalAmount = totalAmount.plus(settings.one_way_fee);
        }

        const reservation = await tx.reservation.create({
            data: {
                user_id: userId,
                car_id: dto.carId,
                pickup_location_id: dto.pickupLocationId,
                return_location_id: dto.returnLocationId,
                pickup_at: pickupAt,
                return_at: returnAt,
                total_amount: totalAmount,
                status: "Confirmed"
            }
        });

        return {
            reservationId: reservation.id,
            userId: reservation.user_id,
            carId: reservation.car_id,
            pickupLocationId: reservation.pickup_location_id,
            returnLocationId: reservation.return_location_id,
            pickupAt: reservation.pickup_at,
            returnAt: reservation.return_at,
            totalAmount: reservation.total_amount?.toNumber() ?? null,
            status: reservation.status
        };

    }, {
        isolationLevel: "Serializable"
    });
}

export async function CancelReservation(id: number): Promise<ReservationDto> {

    const reservation = await GetReservationById(id);

    if (reservation.status !== "Confirmed") {
        throw new AppError(409, "Reservation cannot be cancelled");
    }

    const settings = await prisma.pricing_setting.findUnique({
        where: { id: 1 }
    });

    if (
        !settings ||
        settings.cancellation_notice_hours === null ||
        settings.cancellation_notice_hours < 0
    ) {
        throw new AppError(500, "Invalid cancellation settings");
    }

    if (!reservation.pickupAt) {
        throw new AppError(409, "Invalid pickup date");
    }

    const now = new Date();

    const cancellationDeadline = new Date(
        reservation.pickupAt.getTime() -
        settings.cancellation_notice_hours * 60 * 60 * 1000
    );

    if (now > cancellationDeadline || now >= reservation.pickupAt) {
        throw new AppError(400, "Cancellation period has expired");
    }

    const result = await prisma.reservation.updateMany({
        where: {
            id,
            status: "Confirmed"
        },
        data: {
            status: "Cancelled"
        }
    });

    if (result.count === 0) {
        throw new AppError(409, "Reservation status has changed");
    }

    return await GetReservationById(id);
}


export async function UpdateReservationStatus(
    id: number,
    status: string
): Promise<ReservationDto> {

    const reservation = await GetReservationById(id);

    const validTransition =
        (reservation.status === "Confirmed" && status === "Active") ||
        (reservation.status === "Confirmed" && status === "Cancelled") ||
        (reservation.status === "Active" && status === "Completed");

    if (!validTransition) {
        throw new AppError(400, "Invalid reservation status transition");
    }

    const result = await prisma.reservation.updateMany({
        where: {
            id,
            status: reservation.status
        },
        data: {
            status
        }
    });

    if (result.count === 0) {
        throw new AppError(409, "Reservation status has changed");
    }

    return await GetReservationById(id);
}

