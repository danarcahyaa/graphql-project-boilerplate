import type {AppContext} from "./context.types";
import type {ExpressContextFunctionArgument} from "@as-integrations/express5";
import {diContainer} from "../../infra/injector";
import type {AppContextCradle} from "../../infra/injector/types";
import {loadersFactory} from "./loaders.factory";
import jwt from "jsonwebtoken";
import type {User} from "../../domain/entities/user.entity";


export async function buildContext({req, res}: ExpressContextFunctionArgument): Promise<AppContext> {
    const scope = diContainer.createScope<AppContextCradle>();
    const loaders = loadersFactory(scope);
    const accessToken = req.headers.authorization?.split(' ')[1] || null;
    const refreshToken = req.cookies?.refreshToken || null;
    let user: User | null = null;

    if (refreshToken && accessToken) {
        try {
            const decoded = jwt.verify(accessToken, 'access-token-secret') as {
                id: string;
                name: string;
                email: string;
            };

            const result = await diContainer.resolve('postgresUserRepositoryImpl').getUserById(decoded.id);
            if (result) {
                user = {
                    id: result.id,
                    name: result.name,
                    email: result.email,
                };
            }
        } catch (error) {
            diContainer.resolve('logger').error("Error verifying access token:", error);
        }
    }
    return {
        user: user,
        container: scope,
        loaders,
    };
}