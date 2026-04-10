import type { Resolvers } from "../generated.types";

export const UserResolver: Resolvers = {
    Query: {
        user: (_parent, {id}, ctx) => {
            return ctx.container.resolve('getDetailUserUseCase').execute(id);
        }
    },
    User: {
        books(_parent, _args, ctx) {
            return ctx.loaders.userBooksLoaders.load(_parent.id);
        }
    }
}