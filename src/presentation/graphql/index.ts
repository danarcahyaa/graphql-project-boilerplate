import { readFileSync } from 'fs';
import { join } from 'path';

export const typeDefs = [
    readFileSync(join(__dirname, 'book.graphql'),'utf-8' ),
]