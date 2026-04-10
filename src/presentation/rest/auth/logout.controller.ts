import type { Request, Response} from 'express';
export default class LogoutController {
    async execute(req: Request, res: Response) {
        res.clearCookie('refreshToken');
        res.status(200).json({
            message: "Logged out successfully"
        })
    }
}