import { prisma } from "../../DAL/Database";
import type { PricingSettingDto } from "../DTOs/PricingSettingDto";
import { AppError } from "../../Common/AppError";

export async function GetPricingSettings(): Promise<PricingSettingDto> {

    const settings = await prisma.pricing_setting.findUnique({
        where: { id: 1 }
    });

    if (!settings) {
        throw new AppError(404, "Pricing settings not found");
    }

    return {
        pricingSettingId: settings.id,
        currency: settings.currency,
        serviceFee: settings.service_fee?.toNumber() ?? null,
        oneWayFee: settings.one_way_fee?.toNumber() ?? null,
        cancellationNoticeHours: settings.cancellation_notice_hours
    };
}

export async function UpdatePricingSettings(dto: PricingSettingDto): Promise<PricingSettingDto> {

    const settings = await prisma.pricing_setting.update({
        where: { id: 1 },
        data: {
            currency: dto.currency,
            service_fee: dto.serviceFee,
            one_way_fee: dto.oneWayFee,
            cancellation_notice_hours: dto.cancellationNoticeHours
        }
    });

    return {
        pricingSettingId: settings.id,
        currency: settings.currency,
        serviceFee: settings.service_fee?.toNumber() ?? null,
        oneWayFee: settings.one_way_fee?.toNumber() ?? null,
        cancellationNoticeHours: settings.cancellation_notice_hours
    };
}