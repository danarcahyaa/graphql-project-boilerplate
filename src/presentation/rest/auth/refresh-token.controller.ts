import type {Request, Response} from 'express';
import jwt from "jsonwebtoken";
export default class RefreshTokenController {

    async execute(req: Request, res: Response) {
        const refreshToken = req.cookies?.refreshToken;
        if(!refreshToken) return res.status(401).json({
            message: "Unauthorized",
            extensions: {
                code: "UNAUTHORIZED",
                http: {
                    status: 401
                }
            }
        });

        const payload = jwt.verify(refreshToken, 'refresh-token-secret') as {
            id: string,
            name: string,
            email: string,
        }

        const accessToken = jwt.sign({
            id: payload.id,
            name: payload.name,
            email: payload.email
        }, 'access-token-secret', { expiresIn: '1h'})


        return res.status(200).json({
            message: "Token refreshed successfully",
            result: {
                access_token: accessToken,
            }
        })
    }
}