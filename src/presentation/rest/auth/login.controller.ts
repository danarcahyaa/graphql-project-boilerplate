import type {Request, Response} from "express";
import type {AppContextCradle} from "../../../infra/injector/types";
import type LoginUseCase from "../../../application/usecases/auth/login.usecase";

export default class LoginController {
    private readonly loginUseCase: LoginUseCase
    constructor({loginUseCase}: AppContextCradle) {
        this.loginUseCase = loginUseCase;
    }

    async execute(req: Request, res: Response) {
        const {email, password} = req.body as {
            email: string,
            password: string,
        };

        const result = await this.loginUseCase.execute(email,password)
        res.cookie('refreshToken', result.refreshToken, {
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000,
        })

        return res.status(200).json({
            message: "Logged in  successfully",
            result: {
                user: result.user,
                access_token: result.accessToken,
                refresh_token: result.refreshToken,
            }
        })
    }
}