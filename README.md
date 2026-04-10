# GraphQL Clean Architecture

A robust and scalable GraphQL API built with **Node.js**, **Express 5**, and **Prisma**, following the principles of **Clean Architecture**. This project demonstrates how to decouple core business logic from external frameworks and tools.

## 🚀 Technologies

- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **API**: [Apollo Server](https://www.apollographql.com/docs/apollo-server/) & [Express 5](https://expressjs.com/)
- **ORM**: [Prisma](https://www.prisma.io/)
- **Database**: [PostgreSQL](https://www.postgresql.org/)
- **DI Container**: [Awilix](https://github.com/jeffijoe/awilix)
- **Validation**: [class-validator](https://github.com/typestack/class-validator)
- **Logging**: [Winston](https://github.com/winstonjs/winston), [Pino](https://github.com/pinojs/pino)
- **Code Generation**: [GraphQL-Codegen](https://the-guild.dev/graphql/codegen)

## 🏗️ Architecture

The project is structured into four main layers, ensuring a high degree of maintainability and testability:

1.  **Domain Layer (`src/domain`)**: Contains the enterprise-wide business rules. It includes entities, repository interfaces, and domain-specific errors.
2.  **Application Layer (`src/application`)**: Orchestrates the flow of data to and from the domain layer. It contains use cases (interactors) and middleware.
3.  **Infrastructure Layer (`src/infra`)**: Implements the repository interfaces defined in the domain layer. It handles data access (Prisma), dependency injection, and logging.
4.  **Presentation Layer (`src/presentation`)**: Responsible for presenting the API to the outside world. It includes GraphQL schemas, resolvers, and REST controllers for authentication.

## 📂 Project Structure

```text
├── prisma/               # Prisma schema and migrations
├── src/
│   ├── application/      # Use cases & middleware
│   ├── domain/           # Entities & repository interfaces
│   ├── infra/            # Database, DI container, loggers
│   ├── presentation/     # GraphQL schemas, resolvers, REST controllers
│   ├── server.ts         # Application entry point
├── codegen.ts            # GraphQL-Codegen configuration
└── package.json          # Dependencies and scripts
```

## 🛠️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [PostgreSQL](https://www.postgresql.org/)

### Installation

1.  **Clone the repository**:

    ```bash
    git clone <repository-url>
    cd graphql-clean-architecture
    ```

2.  **Install dependencies**:

    ```bash
    npm install
    ```

3.  **Set up Environment Variables**:
    Create a `.env` file in the root directory and add the following:

    ```env
    DATABASE_URL="postgresql://username:password@localhost:5432/database_name?schema=public"
    ```

4.  **Database Migration**:

    ```bash
    npx prisma migrate dev
    ```

5.  **Generate GraphQL Types**:
    ```bash
    npm run codegen
    ```

### Running the Project

- **Development Mode**:
  ```bash
  npm run dev
  ```
  The server will be running at `http://localhost:4000/graphql`.

## 🔑 Features

- **Authentication**: Secure Login, Registration, and Token Refresh using JWT.
- **Clean Architecture**: Clear separation of concerns for better scalability.
- **GraphQL Integration**: Flexible querying of Books and Categories.
- **Dependency Injection**: Decoupled components using Awilix.
- **Type Safety**: Fully typed with TypeScript and GraphQL-Codegen.

## 📡 API Endpoints

- **GraphQL API**: `POST /graphql`
- **Authentication (REST)**:
  - `POST /register`: Register a new user.
  - `POST /login`: Authenticate and receive a JWT.
  - `POST /refresh-token`: Refresh the access token.
  - `POST /logout`: Invalidate the current session.

## 📜 Available Scripts

- `npm run dev`: Start the development server using `tsx` and `nodemon`.
- `npm run codegen`: Generate TypeScript types from GraphQL schemas.
- `npx prisma studio`: Open a GUI to explore your database.
