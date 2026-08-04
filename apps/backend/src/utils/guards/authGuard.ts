import type {IncomingMessage, ServerResponse} from "node:http";

export const authGuard = (req: IncomingMessage, res: ServerResponse<IncomingMessage>, next: () => any) => {
    const { headers: {cookie} } = req;
    console.log(cookie, 'cookie');

    if(cookie) {

    } else {
        res.statusCode = 401;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ message: 'Unauthorized' }))
    }

    next()
};

