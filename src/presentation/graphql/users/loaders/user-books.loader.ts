import type GetBooksByAuthorUseCase from "../../../../application/usecases/books/get-books-by-author.usecase";
import DataLoader from "dataloader";
import type {Book} from "@prisma/client";

export const userBooksLoader = (getBooksByAuthorUseCase: GetBooksByAuthorUseCase) => {
    return new DataLoader(async (ids: readonly string[]) =>  {
        const books = await getBooksByAuthorUseCase.execute(ids);
        const bookGroup = new Map<string, Book[]>()
        books.forEach(book => {
           const list = bookGroup.get(book.authorId) || [];
           list.push(book);
           bookGroup.set(book.authorId, list);
        });

        return ids.map(id => bookGroup.get(id) || [])
    })
}