import type {Cradle} from "../../../infra/injector/types";
import type {UserRepository} from "../../../domain/repositories/user.repository";
import type {Logger} from "winston";

export default class GetAuthorByBooksUseCase {
    private userRepository: UserRepository;
    private logger: Logger;

    constructor({postgresUserRepositoryImpl: userRepository, logger}: Cradle) {
        this.userRepository = userRepository;
        this.logger = logger;
    }

    async execute(ids: readonly string[]) {
        this.logger.info(`Fetching authors for following book IDs: ${ids.join(', ')}`);
        return await this.userRepository.getUsersByBooks(ids);
    }
}