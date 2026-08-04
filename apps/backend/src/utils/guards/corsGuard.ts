import type {IncomingMessage, ServerResponse} from "node:http";

const ALLOWED_ORIGINS = ["http://localhost:3000", "http://localhost:5173"];

export const corsGuard = (req: IncomingMessage, res: ServerResponse<IncomingMessage>, next: () => any) => {
    const { headers } = req;
    const origin = headers.origin;

    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    if(origin && (ALLOWED_ORIGINS.includes(origin) || ALLOWED_ORIGINS.includes('*'))) {
        res.setHeader('Access-Control-Allow-Origin', origin);
        next();
    } else {
        res.end();
    };
}
