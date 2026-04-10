import type { Resolvers } from "../generated.types";

export const BookResolver: Resolvers  = {
    Query: {
        books: (_parent, _args, ctx) => {
            return ctx.container.resolve('getAllBookUseCase').execute();
        },
        book: (_parent, {id}, ctx) => {
            return ctx.container.resolve('getDetailBookUseCase').execute({id});
        },
    },
    Book: {
        categories(_parent, _args, ctx) {
            return ctx.loaders.categoriesLoader.load(_parent.id);
        },
        author: async (_parent, _args, ctx) => {
            const author = await ctx.loaders.bookAuthorLoader.load(_parent.id);
            if (!author) throw new Error(`Author not found for book ${_parent.id}`);
            return author;
        }
    }
}