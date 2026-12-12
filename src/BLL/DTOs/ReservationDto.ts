export interface ReservationDto {
    reservationId: number;
    userId: number | null;
    carId: number | null;
    pickupLocationId: number | null;
    returnLocationId: number | null;
    pickupAt: Date | null;
    returnAt: Date | null;
    totalAmount: number | null;
    status: string | null;
}