import {ApolloServer} from "@apollo/server";
import {DomainError} from "./domain/errors/domain.errors";
import express from "express";
import {expressMiddleware} from "@as-integrations/express5";
import {buildContext} from "./presentation/graphql/context";
import type {AppContext} from "./presentation/graphql/context.types";
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import morgan from 'morgan';
import type { Logger } from "winston";
import { diContainer } from "./infra/injector";
import executableSchema from "./presentation/graphql/index"
import {setHttpPlugin} from "./presentation/graphql/plugins";
import cookieParser from "cookie-parser";
import {authMiddleware} from "./application/middleware/auth.middleware";

const logger = diContainer.resolve<Logger>('logger');
const server = new ApolloServer<AppContext>({
    schema: executableSchema,
    plugins: [
        setHttpPlugin
    ],
    formatError: (formattedError, error: any) => {
        if (error.originalError instanceof DomainError) {
            return {
                message: error.originalError.message,
                extensions: {
                    code: error.originalError.code,
                    http: {
                        status: error.originalError.statusCode
                    }
                }
            };
        }


        logger.error(formattedError.message);
        logger.error(JSON.stringify(formattedError.extensions));
        logger.error(JSON.stringify(formattedError.path));
        logger.error(JSON.stringify(formattedError.locations));
        return formattedError;
    }
});
const app = express();

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

await server.start();
app.use(cors());
app.use(cookieParser())
app.use(express.json());
app.use(morgan('dev'))

app.post('/refresh-token', (req, res) => {
    return diContainer.resolve('refreshTokenController').execute(req, res);
})

app.post('/register', async (req, res) => {
    return diContainer.resolve('registerController').execute(req, res);
})

app.post('/logout', authMiddleware, (req, res) => {
   return diContainer.resolve('logoutController').execute(req, res);
})

app.post('/login', (req, res) => {
    return diContainer.resolve('loginController').execute(req, res);
})

app.use('/graphql', expressMiddleware(server, {
    context: buildContext
}))


const PORT = 4000;
app.listen(PORT, () => {
    console.log(`🚀 Server ready at http://localhost:${PORT}/graphql`);
});