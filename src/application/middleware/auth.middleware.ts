import type {Request, Response, NextFunction} from "express";
import jwt, {type JwtPayload, type VerifyErrors} from "jsonwebtoken";
import {diContainer} from "../../infra/injector";
export function authMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const publicPaths = ['/register', '/login'];

    if (publicPaths.includes(req.path)) {
        return next();
    }

    const refreshToken = req.cookies?.refreshToken;
    if (!refreshToken) {
        diContainer.resolve('logger').error("Refresh token not found in cookies");
        return res.status(401).json({
            message: "Unauthorized",
            extensions: {
                code: "UNAUTHORIZED",
                http: {
                    status: 401
                }
            }
        });
    }

    jwt.verify(refreshToken, 'refresh-token-secret', (err: VerifyErrors | null, decoded: string | JwtPayload | undefined) => {
        if (err) {
            diContainer.resolve('logger').error("Error verifying refresh token:", err);
            return  res.status(401).json({
                message: "Unauthorized",
                extensions: {
                    code: "UNAUTHORIZED",
                    http: {
                        status: 401
                    }
                }
            });
        }

    });

    const authorization = req.headers.authorization
    if(!authorization) return res.status(401).json({
        message: "Unauthorized",
        extensions: {
            code: "UNAUTHORIZED",
            http: {
                status: 401
            }
        }
    })

    const accessToken = authorization.split(' ')[1];
    if(!accessToken) return res.status(401).json({
        message: "Unauthorized",
        extensions: {
            code: "UNAUTHORIZED",
            http: {
                status: 401
            }
        }
    })

    jwt.verify(accessToken, 'access-token-secret', (err: VerifyErrors | null, decoded: string | JwtPayload | undefined) => {
        if (err) {
            diContainer.resolve('logger').error("Error verifying refresh token:", err);
            return  res.status(401).json({
                message: "Unauthorized",
                extensions: {
                    code: "UNAUTHORIZED",
                    http: {
                        status: 401
                    }
                }
            });
        }
    });

    next();
}