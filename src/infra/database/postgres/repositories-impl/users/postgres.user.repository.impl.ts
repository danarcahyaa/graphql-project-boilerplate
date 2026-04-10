import type {UserRepository} from "../../../../../domain/repositories/user.repository";
import type {User} from "../../../../../domain/entities/user.entity";
import type {PrismaClient} from "@prisma/client";

export class UserRepositoryImpl implements  UserRepository{
    private readonly prisma: PrismaClient;
    constructor({prisma}: {prisma: PrismaClient}) {
        this.prisma = prisma;
    }
    async getUserById(id: string): Promise<User | null> {
        return this.prisma.user.findUnique({
            where: {
                id: id
            }
        })
    }

    async getUsersByIds(ids: readonly string[]): Promise<User[]> {
        return this.prisma.user.findMany({
            where: {
                id: {
                    in: [
                        ...ids,
                    ]
                }
            }
        })

    }

    async getUsersByBooks(ids: readonly string[]): Promise<User[]> {
        return this.prisma.user.findMany({
            include: {
                books: true
            },
            where: {
                books: {
                    some
                }
            }
        })
    }

}