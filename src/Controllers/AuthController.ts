import type { Request, Response } from "express";
import * as AuthService from "../BLL/Services/AuthService";
import { ApiResponse } from "../Common/ApiResponse";

export async function Login(req: Request, res: Response) {

    const result = await AuthService.Login({
        email: req.body?.email,
        password: req.body?.password
    });

    res.status(200).json(new ApiResponse(result));
}