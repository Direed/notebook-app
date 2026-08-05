import type {IncomingMessage, ServerResponse} from "node:http";
import {checkExpirationJWTToken} from "../jwtOperations.ts";

export const authGuard = (req: IncomingMessage, res: ServerResponse<IncomingMessage>, next: () => any) => {
    const cookie = req.headers.cookie;
    const tokens = cookie?.split('; ');
    const [token] = tokens || [];

    if(token && checkExpirationJWTToken(token)) {
        next()
    } else {
        res.statusCode = 401;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ message: 'Unauthorized' }))
    }
};

