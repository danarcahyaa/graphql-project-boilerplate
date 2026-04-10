import type {CategoriesRepository} from "../../../../../domain/repositories/categories.repository";
import type {PrismaClient} from "@prisma/client";
import type {Categories, CategoriesBook} from "../../../../../domain/entities/categories";
import {PostgresCategoriesMapper} from "./postgres.categories.mapper";

export default class PostgresCategoriesRepositoryImpl implements  CategoriesRepository{
    private readonly prisma: PrismaClient;
    constructor({prisma}: {prisma: PrismaClient}) {
        this.prisma = prisma;
    }

    async getAllCategories(): Promise<Categories[]> {
        return this.prisma.categories.findMany();
    }

    async getCategoryById(id: string): Promise<Categories | null> {
        return this.prisma.categories.findUnique({
            where: {
                id
            }
        });
    }

    async getCategoriesByBooks(ids: readonly string[]): Promise<CategoriesBook[]> {
        const result =  await  this.prisma.bookCategories.findMany({
            where: {
                bookId: {
                    in: [
                        ...ids,
                    ]
                }
            },
            include: {
                categories: true
            }
        })
        return result.map((category) => {
            return PostgresCategoriesMapper.toCategoryBookDomain(category)
        })
    }
}