import type GetAllBookUseCase from "../../application/usecases/books/get-all-book.usecase";
import type GetBooksByCategoriesUseCase from "../../application/usecases/books/get-books-by-categories.usecase";
import type GetDetailBookUseCase from "../../application/usecases/books/get-detail-book.usecase";
import type GetAllCategoriesUseCase from "../../application/usecases/categories/get-all-categories.usecase";
import type GetDetailCategoryUseCase from "../../application/usecases/categories/get-detail-category.usecase";
import type GetCategoriesBooksUseCase from "../../application/usecases/categories/get-categories-books.usecase";
import type InMemoryBookRepositoryImpl from "../database/inMemory/repositories-impl/inMemory.book.repository.impl";
import type InMemoryCategoriesRepositoryImpl
    from "../database/inMemory/repositories-impl/inMemory.categories.repository.impl";
import type PostgresBookRepositoryImpl from "../database/postgres/repositories-impl/books/postgres.book.repository.impl";
import GetAuthorByBooksUseCase from "../../application/usecases/users/get-author-by-books.usecase";
import type PostgresUserRepositoryImpl
    from "../database/postgres/repositories-impl/users/postgres.user.repository.impl";
import type GetBooksByAuthorUseCase from "../../application/usecases/books/get-books-by-author.usecase";
import type GetDetailUserUseCase from "../../application/usecases/users/get-detail-user.usecase";
import type {Logger} from "winston";
import type {PrismaClient} from "@prisma/client";
import type CreateUserUseCase from "../../application/usecases/users/create-user.usecase";
import type LoginController from "../../presentation/rest/auth/login.controller";
import type LoginUseCase from "../../application/usecases/auth/login.usecase";
import type LogoutController from "../../presentation/rest/auth/logout.controller";
import type RegisterController from "../../presentation/rest/auth/register.controller";
import type RefreshTokenController from "../../presentation/rest/auth/refresh-token.controller";

export interface AppContextCradle {
    getAllBookUseCase: GetAllBookUseCase,
    getBooksByCategoriesUseCase: GetBooksByCategoriesUseCase,
    getDetailBookUseCase: GetDetailBookUseCase,
    getAllCategoriesUseCase: GetAllCategoriesUseCase,
    getCategoriesBooksUseCase: GetCategoriesBooksUseCase,
    getDetailCategoryUseCase: GetDetailCategoryUseCase,
    getAuthorByBooksUseCase: GetAuthorByBooksUseCase,
    getBooksByAuthorUseCase: GetBooksByAuthorUseCase,
    getDetailUserUseCase: GetDetailUserUseCase,
    createUserUseCase: CreateUserUseCase,
    loginUseCase: LoginUseCase,
    registerController: RegisterController
    loginController: LoginController,
    logoutController: LogoutController,
    refreshTokenController: RefreshTokenController
}

export interface Cradle extends AppContextCradle{
    inMemoryBookRepositoryImpl: InMemoryBookRepositoryImpl,
    inMemoryCategoriesRepositoryImpl: InMemoryCategoriesRepositoryImpl,
    postgresBookRepositoryImpl: PostgresBookRepositoryImpl,
    postgresCategoriesRepositoryImpl: InMemoryCategoriesRepositoryImpl,
    postgresUserRepositoryImpl: PostgresUserRepositoryImpl,
    logger: Logger,
    prisma: PrismaClient
}
