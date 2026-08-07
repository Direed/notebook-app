import type {IncomingMessage, ServerResponse} from "node:http";
import {usersService} from "./users.service.ts";

export const usersController = {
    login: (req: IncomingMessage, res: ServerResponse<IncomingMessage>) => {
        const bufferBody: Array<Buffer> = [];
        req.on('error', (err) => { console.log(err, 'error in login') })
        req.on('data', (chunk) => { bufferBody.push(chunk) })
        req.on('end', async () => {
            const body = bufferBody.length
                ? JSON.parse(Buffer.concat(bufferBody).toString())
                : {};
            try {
                const {user, token, refresh_token} = await usersService.getUser(body);
                console.log(user, 'user in controller')
                res.writeHead(200, {
                    "Content-Type": "application/json",
                    "Set-Cookie": [
                        `token=${token}; HttpOnly; Path=/; Max-Age=86400`,
                        `refresh_token=${refresh_token}; HttpOnly; Path=/; Max-Age=2592000`
                    ],
                });
                res.end(JSON.stringify(user));
            } catch (error) {
                console.log(error, 'error')
                res.writeHead(400, { "Content-Type": "application/json"})
                res.end(JSON.stringify(error))
            }

        })
    },
    registration: (req: IncomingMessage, res: ServerResponse<IncomingMessage>) => {
        const bufferBody: Array<Buffer> = [];
        req.on('error', (err) => { console.log(err, 'error in registration') })
        req.on('data', (chunk) => { bufferBody.push(chunk) })
        req.on('end', async () => {
            const body = bufferBody.length
                ? JSON.parse(Buffer.concat(bufferBody).toString())
                : {};
            try {
                const {createdUser, token, refresh_token} = await usersService.createUser(body);
                console.log(createdUser, 'createdUser in controller')
                console.log(token, 'token in controller')
                console.log(refresh_token, 'refresh_token in controller');
                res.writeHead(200, {
                    "Content-Type": "application/json",
                    "Set-Cookie": [
                        `token=${token}; HttpOnly; Path=/; Max-Age=86400`,
                        `refresh_token=${refresh_token}; HttpOnly; Path=/; Max-Age=2592000`
                    ],
                });
                res.end(JSON.stringify(createdUser));
            } catch (error) {
                res.writeHead(400, { "Content-Type": "application/json"});
                res.end(JSON.stringify(error));
            }
        })
    }
}