import type {UserRepository} from "../../../../../domain/repositories/user.repository";
import type {User, UserBooks, UserWithPassword} from "../../../../../domain/entities/user.entity";
import type {PrismaClient} from "@prisma/client";
import {PostgresUserMapper} from "./postgres.user.mapper";
import type {CreateUser} from "../../../../../domain/dto/users.dto";

export default class PostgresUserRepositoryImpl implements  UserRepository{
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

    async getUsersByBooks(ids: readonly string[]): Promise<UserBooks[]> {
        const users =  await this.prisma.user.findMany({
            include: {
                books: {
                    where: {
                        id: {
                            in: [...ids]
                        }
                    }
                }
            },
            where: {
                books: {
                    some: {
                        id: {
                            in: [
                                ...ids,
                            ]
                        }
                    }
                }
            }
        })

        return  users.flatMap(user => {
            return PostgresUserMapper.toDomainFlatMapUserWithBookId(user);
        })
    }

    async createUser(user: CreateUser): Promise<User> {
         return this.prisma.user.create({
            data: {
                name: user.name,
                email: user.email,
                password: user.password
            },
            select: {
                id: true,
                name: true,
                email: true,
            }
        });

    }

    async findOneByEmail(email: string): Promise<UserWithPassword | null> {
        return this.prisma.user.findFirst({
            where: {
                email: email
            },
            select: {
               id: true, name: true,
               email: true, password: true
            }
        })
    }

}