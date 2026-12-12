export interface CreateReservationDto {
    carId: number;
    pickupLocationId: number;
    returnLocationId: number;
    pickupAt: string;
    returnAt: string;
}