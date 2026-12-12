import type { Request, Response } from "express";
import * as PricingSettingService from "../BLL/Services/PricingSettingService";
import { ApiResponse } from "../Common/ApiResponse";

export async function GetPricingSettings(_req: Request, res: Response) {

    const settings = await PricingSettingService.GetPricingSettings();

    res.status(200).json(new ApiResponse(settings));
}

export async function UpdatePricingSettings(req: Request, res: Response) {

    const settings = await PricingSettingService.UpdatePricingSettings({
        pricingSettingId: 1,
        currency: req.body?.currency,
        serviceFee: req.body?.serviceFee,
        oneWayFee: req.body?.oneWayFee,
        cancellationNoticeHours: req.body?.cancellationNoticeHours
    });

    res.status(200).json(new ApiResponse(settings));
}