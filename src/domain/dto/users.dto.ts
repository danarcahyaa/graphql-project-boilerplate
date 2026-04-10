import type {BookOutput} from "./book.dto";

export interface UsersOutput {
    id: string;
    name: string;
    email: string;
}

export interface UsersInput {
    id: string;
    name: string;
    email: string;
    password: string;
}

export interface UsersBooksOutput extends UsersOutput {
    books: BookOutput[];
}