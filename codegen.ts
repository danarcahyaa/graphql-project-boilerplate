import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  overwrite: true,
  schema: "src/presentation/graphql/**/*.graphql",
  generates: {
    "src/presentation/graphql/generated.types.ts": {
      plugins: ["typescript", "typescript-resolvers"],
      config: {
        contextType: "./context.types#AppContext",
        useIndexSignature: true,
        mappers: {
          Book: "../../domain/entities/book.entity#Book",
          Categories: "../../domain/entities/categories#Categories",
          User: "../../domain/entities/user.entity#User"
        }
      }
    }
  }
};

export default config;
