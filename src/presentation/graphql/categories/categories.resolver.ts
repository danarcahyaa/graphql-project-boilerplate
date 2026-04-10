import type { Resolvers } from "../generated.types";

export const CategoriesResolver: Resolvers  = {
    Query: {
        categories: (_parent, _args, ctx) => {
            return ctx.container.resolve('getAllCategoriesUseCase').execute();
        },
    },

    Categories: {
        books(_parent, _args, ctx) {
            return ctx.loaders.bookLoader.load(_parent.id);
        }
    }

}