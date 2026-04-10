export abstract class DomainError extends Error {
    constructor(public message: string, public code: string, public statusCode: number = 400) {
        super(message);
        this.name = this.constructor.name;
        Error.captureStackTrace(this, this.constructor);
    }
}

export class NotFoundError extends DomainError {
    constructor(message: string = "Resource not found") {
        super(message, "NOT_FOUND", 404);
    }
}

export class UnauthorizedError extends DomainError {
    constructor(message: string = "Unauthorized access") {
        super(message, "UNAUTHORIZED", 401);
    }
}

export class ForbiddenError extends DomainError {
    constructor(message: string = "Forbidden access") {
        super(message, "FORBIDDEN", 403);
    }
}

export class ServerError extends DomainError {
    constructor(message: string = "Internal server error") {
        super(message, "INTERNAL_SERVER_ERROR", 500);
    }
}

export class ValidationError extends DomainError {
    constructor(message: string = "Validation failed") {
        super(message, "BAD_USER_INPUT", 400);
    }
}
