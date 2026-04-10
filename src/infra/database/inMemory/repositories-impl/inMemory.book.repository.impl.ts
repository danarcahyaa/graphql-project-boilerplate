import type {BookRepository} from "../../../domain/repositories/book.repository";
import type {Book} from "../../../domain/entities/book.entity";

export class InMemoryBookRepositoryImpl implements BookRepository{
    private books: Book[] = [
        {
            id: "sjkndsjndi32o9i9",
            title: "Dunia Sophia",
            body: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
            coverUrl: "https://picsum.photos/200/300",
            authorId: "sdjinfu8u3",
            totalPage: 100,
        },
        {
            id: "woihduihcbaiu2",
            title: "Madilog",
            body: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
            coverUrl: "https://picsum.photos/200/300",
            authorId: "knodkiu3inc",
            totalPage: 300,
        },
        {
            id: "ncjkju82hsk",
            title: "Sapiens",
            body: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
            coverUrl: "https://picsum.photos/200/300",
            authorId: "akmkncie2",
            totalPage: 455,
        },
        {
            id: "xmcnj3uiuwdbn",
            title: "Aksi Massa",
            body: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
            coverUrl: "https://picsum.photos/200/300",
            authorId: "m2i39cjnk",
            totalPage: 120,
        },
    ];

    getAllBooks(): Promise<Book[]> {
        return Promise.resolve(this.books);
    }

    getBookById(id: string): Promise<Book | null> {
        const book = this.books.find(book => book.id === id);
        if(book) return Promise.resolve(book);
        return Promise.resolve(null);
    }

    getBatchBooks(ids: string[]): Promise<Book[]> {
        return Promise.resolve(this.books.filter(book => ids.includes(book.id)));
    }

}