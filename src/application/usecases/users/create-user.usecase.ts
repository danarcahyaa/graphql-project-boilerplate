import type {Cradle} from "../../../infra/injector/types";
import type {UserInput, UsersOutput} from "../../../domain/dto/users.dto";
import type {UserRepository} from "../../../domain/repositories/user.repository";
import type {Logger} from "winston";
import bcrypt from "bcrypt"

export default class CreateUserUseCase {
    private userRepository: UserRepository;
    private logger: Logger;

    constructor({postgresUserRepositoryImpl: userRepository, logger}: Cradle) {
        this.userRepository = userRepository;
        this.logger = logger;
    }

    async execute(userInput: UserInput): Promise<UsersOutput> {
        this.logger.info("Executing CreateUserUseCase");
        return this.userRepository.createUser({
            name: userInput.name,
            email: userInput.email,
            password: bcrypt.hashSync(userInput.password, 10),
        });
    }
}