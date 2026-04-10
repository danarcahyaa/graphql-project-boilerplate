import { join } from 'path';
import { loadFilesSync } from '@graphql-tools/load-files';
import { mergeTypeDefs, mergeResolvers } from '@graphql-tools/merge';

// Resolvers (Manual imports for ESM reliability, but merged automatically)
import { BookResolver } from './books/book.resolver.js';
import { CategoriesResolver } from './categories/categories.resolver.js';
import { UserResolver } from './users/user.resolver.js';
import {makeExecutableSchema} from "@graphql-tools/schema";
import {isEmailDirectiveTransformer} from "./shared/directives/is-email-transformer.directive";
import {authDirectiveTransformer} from "./shared/directives/auth-transformer.directive";

// Load .graphql files (Works fine in ESM as it reads raw text)
const typeDefs = mergeTypeDefs(
    loadFilesSync(join(process.cwd(), 'src/presentation/graphql/**/*.graphql'))
);

// Merge resolvers automatically
const resolvers = mergeResolvers([
    BookResolver,
    CategoriesResolver,
    UserResolver,
]);

const directives = [isEmailDirectiveTransformer, authDirectiveTransformer];
let executableSchema =  makeExecutableSchema({typeDefs, resolvers});
executableSchema = directives.reduce((acc, transformer) => transformer(acc), executableSchema);
export default executableSchema;