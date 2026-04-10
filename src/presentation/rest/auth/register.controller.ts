import type CreateUserUseCase from "../../../application/usecases/users/create-user.usecase";
import type {AppContextCradle} from "../../../infra/injector/types";
import type {Request, Response} from "express";
import {diContainer} from "../../../infra/injector";

export default class RegisterController {
    private createUserUseCase: CreateUserUseCase;
    constructor({createUserUseCase}: AppContextCradle) {
        this.createUserUseCase = createUserUseCase;
    }
    async execute(req: Request, res: Response) {
        const {email, name, password} = req.body as {
            email: string,
            name: string,
            password: string,
        };
        const result = await diContainer.resolve('createUserUseCase').execute({
            email: email,
            name: name,
            password: password
        })

        return res.status(200).json({
            message: "User created successfully",
            user: result
        })
    }
}