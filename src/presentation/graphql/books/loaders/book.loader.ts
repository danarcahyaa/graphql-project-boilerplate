import DataLoader from "dataloader";
import type GetBooksByCategoriesUseCase from "../../../../application/usecases/books/get-books-by-categories.usecase";
import type {Book} from "../../../../domain/entities/book.entity";

export const bookLoader = (getBookUseCase: GetBooksByCategoriesUseCase) => {
    return new DataLoader(async (ids: readonly string[]) => {
       const books =  await getBookUseCase.execute(ids);
       const bookGroup = new Map<string, Book[]>()

        books.forEach(book => {
           const list = bookGroup.get(book.categoryId) || [];
           list.push(book);
           bookGroup.set(book.categoryId, list);
        })

        return ids.map(id => bookGroup.get(id) || []);
    })
}