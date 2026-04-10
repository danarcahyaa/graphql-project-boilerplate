export interface User {
    id: string;
    name: string;
    email: string;

}

export interface UserBooks extends User {
    bookId: string
}

export interface UserWithPassword extends User {
    password: string;
}