export interface CarDto {
    carId: number;
    categoryId: number | null;
    locationId: number | null;
    brand: string | null;
    model: string | null;
    plateNumber: string | null;
    pricePerDay: number | null;
    status: string | null;
}