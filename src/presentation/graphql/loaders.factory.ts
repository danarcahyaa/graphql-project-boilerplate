import {bookLoader} from "./books/loaders/book.loader";
import {categoriesLoader} from "./categories/categories.loader";
import type {AppContextCradle} from "../../infra/injector/types";
import type {AwilixContainer} from "awilix";
import {bookAuthorLoader} from "./books/loaders/book-author.loader";
import {userBooksLoader} from "./users/loaders/user-books.loader";

export function loadersFactory(scope: AwilixContainer<AppContextCradle>) {
    return {
        bookLoader: bookLoader(scope.resolve('getBooksByCategoriesUseCase')),
        categoriesLoader: categoriesLoader(scope.resolve('getCategoriesBooksUseCase')),
        bookAuthorLoader: bookAuthorLoader(scope.resolve('getAuthorByBooksUseCase')),
        userBooksLoaders: userBooksLoader(scope.resolve('getBooksByAuthorUseCase'))
    }
}