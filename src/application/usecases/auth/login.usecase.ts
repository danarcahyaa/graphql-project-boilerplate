import type {UserRepository} from "../../../domain/repositories/user.repository";
import type {Cradle} from "../../../infra/injector/types";
import type {Logger} from "winston";
import {UnauthorizedError} from "../../../domain/errors/domain.errors";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export default class LoginUseCase {
    private userRepository: UserRepository;
    private logger: Logger;

    constructor({postgresUserRepositoryImpl: userRepository, logger}: Cradle) {
        this.userRepository = userRepository;
        this.logger = logger;
    }

    async execute(email: string, password: string){
        this.logger.info(`Executing LoginUseCase for email: ${email}`);
        const user = await this.userRepository.findOneByEmail(email);
        if (!user || !bcrypt.compareSync(password, user.password)) {
            throw new UnauthorizedError("Invalid email or password");
        }

        const accessToken = jwt.sign({
            id: user.id,
            name: user.name,
            email: user.email
        }, 'access-token-secret', { expiresIn: '1h'})

        const refreshToken = jwt.sign({
            id: user.id,
            name: user.name,
            email: user.email
        }, 'refresh-token-secret', { expiresIn: '7d'})
        return {
            accessToken,
            refreshToken,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            }
        }
    }
}