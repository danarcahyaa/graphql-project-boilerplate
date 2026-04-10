import {Prisma} from "@prisma/client";
import type {UserBooks} from "../../../../../domain/entities/user.entity";

type PrismaUserBookJoin = Prisma.UserGetPayload<{
    include: { books: true }
}>;

export class PostgresUserMapper {
    static toDomain(raw: any): any {
        return {
            id: raw.id,
            name: raw.name,
            email: raw.email,
        }
    }

    static toDomainFlatMapUserWithBookId(raw: PrismaUserBookJoin): UserBooks[] {
        return raw.books.map(book => ({
            id: raw.id,
            name: raw.name,
            email: raw.email,
            bookId: book.id,
        }))
    }
}