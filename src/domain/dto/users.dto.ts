export interface UsersOutput {
    id: string;
    name: string;
    email: string;
}
export interface UserInput {
    name: string;
    email: string;
    password: string;
}
export interface CreateUser {
    name: string;
    email: string;
    password: string;
}