import type {IncomingMessage, ServerResponse} from "node:http";
import {channel} from "node:diagnostics_channel";

export const refreshController = {
    refresh: (req: IncomingMessage, res: ServerResponse<IncomingMessage>) => {
        console.log('refresh test')
        try {
            let buffer = [];
            console.log('refresh test 2')
            req.on('error', (err) => { console.log(err, 'error in refresh') })
            req.on('data', () => { console.log('data in refresh') });
            req.on('end', () => {
                console.log(req.headers, 'req.headers');
                const tokens = req.headers.cookie?.split('; ');

                console.log(tokens, 'tokens in refresh');
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end('');


            })


        } catch (error) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(error));
        }
    }
}