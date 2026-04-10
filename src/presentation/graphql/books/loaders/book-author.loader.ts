import DataLoader from "dataloader";
import type {User} from "../../../../domain/entities/user.entity";
import type GetAuthorByBooksUseCase from "../../../../application/usecases/users/get-author-by-books.usecase";

export const bookAuthorLoader = (getAuthorByBooks: GetAuthorByBooksUseCase) => {
    return new DataLoader(async (ids: readonly string[]) => {
        const authors = await getAuthorByBooks.execute(ids);
        const authorGroup = new Map<string, User>();
        authors.forEach(author => {
            authorGroup.set(author.bookId, author);
        })

         return ids.map(id => authorGroup.get(id) || null);
    })
}