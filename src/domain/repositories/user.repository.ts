import type {User, UserBooks, UserWithPassword} from "../entities/user.entity";
import type {CreateUser} from "../dto/users.dto";

export interface UserRepository {
    getUserById(id: string): Promise<User | null>;

    getUsersByIds(ids: readonly string[]): Promise<User[]>;

    getUsersByBooks(ids: readonly string[]): Promise<UserBooks[]>;

    createUser(user: CreateUser): Promise<User>;

    findOneByEmail(email: string): Promise<UserWithPassword | null>;
}