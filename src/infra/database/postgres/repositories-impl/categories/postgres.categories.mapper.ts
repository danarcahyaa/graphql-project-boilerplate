import type {Categories, CategoriesBook} from "../../../../../domain/entities/categories";
import {Prisma} from "@prisma/client";


type PrismaCategoriesBookJoin = Prisma.BookCategoriesGetPayload<{
    include: { categories: true }
}>;

export class PostgresCategoriesMapper {
    static toDomain(raw: any): Categories {
        return {
            id: raw.id,
            name: raw.name,
        }
    }

    static toCategoryBookDomain(raw: PrismaCategoriesBookJoin): CategoriesBook {
        return {
            id: raw.id,
            name: raw.categories.name,
            bookId: raw.bookId
        }
    }
}