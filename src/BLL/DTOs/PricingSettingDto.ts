export interface PricingSettingDto {
    pricingSettingId: number;
    currency: string | null;
    serviceFee: number | null;
    oneWayFee: number | null;
    cancellationNoticeHours: number | null;
}