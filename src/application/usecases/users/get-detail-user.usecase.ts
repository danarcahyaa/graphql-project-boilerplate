import type {UserRepository} from "../../../domain/repositories/user.repository";
import type {Cradle} from "../../../infra/injector/types";
import {NotFoundError} from "../../../domain/errors/domain.errors";
import type {Logger} from "winston";

export default class GetDetailUserUseCase {
    private userRepository: UserRepository;
    private logger: Logger;

    constructor({postgresUserRepositoryImpl: userRepository, logger}: Cradle) {
        this.userRepository = userRepository;
        this.logger = logger;
    }

    async execute(id: string) {
        this.logger.info(`Fetching details for user ID: ${id}`);
        
        const user = await this.userRepository.getUserById(id);
        
        if(!user) {
            this.logger.warn(`User with ID "${id}" not found`);
            throw new NotFoundError("User not found");
        }

        return user;
    }
}