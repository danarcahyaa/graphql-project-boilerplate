import type {Cradle} from "../../../infra/injector/types";
import type {UserRepository} from "../../../domain/repositories/user.repository";

export default  class GetAuthorsByBooksUseCase {
    private userRepository: UserRepository;
    constructor({postgresUserRepositoryImpl}: Cradle) {
        this.userRepository = postgresUserRepositoryImpl;
    }

    async execute(ids: readonly string[]) {
        return await this.userRepository.getUsersByBooks(ids);
    }


}