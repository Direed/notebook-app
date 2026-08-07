import type {IncomingMessage, ServerResponse} from "node:http";
import {fileSystemsService} from "./fileSystems.service.ts";
import {authGuard} from "../utils/guards/authGuard.ts";
import {getUserJWTToken} from "../utils/jwtOperations.ts";

export const fileSystemsController = {
    defaultFileSystem: async (req: IncomingMessage, res: ServerResponse<IncomingMessage>) => {
        authGuard(req, res, () => {
            try {
                req.on('error', (err) => { console.log(err, 'error in defaultFileSystem') })
                req.on('data', () => {});
                req.on('end', async () => {
                    const [token] = req.headers.cookie?.split('; ') || [];

                    if(!token) {
                        throw new Error('No token provided');
                    }

                    const user = getUserJWTToken(token);
                    const userFileSystem = await fileSystemsService.getFileSystem(Number(user.sub));

                    console.log(userFileSystem, 'userFileSystem');

                    if(!userFileSystem) {
                        res.writeHead(400, { 'Content-Type': 'application/json' });
                        res.end(JSON.stringify('User has no default file system'));
                    } else {
                        res.writeHead(200, { 'Content-Type': 'application/json'} );
                        res.end(JSON.stringify(userFileSystem));
                    }
                })
            } catch (error) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(error));
            }
        });
    },
    createFileSystem: async (req: IncomingMessage, res: ServerResponse<IncomingMessage>) => {
        authGuard(req, res, () => {
            try {
                let buffer: Array<Buffer> = []
                req.on('error', (err) => { console.log(err, 'error in createFileSystem') });
                req.on('data', (chunk) => { buffer.push(chunk) });
                req.on('end', async () => {
                    const body = buffer.length ? JSON.parse(Buffer.concat(buffer).toString()) : {};
                    const [token] = req.headers.cookie?.split('; ') || [];

                    if(!token) {
                        throw new Error('No token provided');
                    }

                    const user = getUserJWTToken(token);
                    const usersFileSystem = await fileSystemsService.getFirstFileSystem(Number(user.sub));

                    let createdFileSystem;
                    if(usersFileSystem) {
                        createdFileSystem = await fileSystemsService.createFileSystem(Number(user.sub), body.system_name)
                    } else {
                        createdFileSystem = await fileSystemsService.createFileSystem(Number(user.sub), 'default')
                    }

                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify(createdFileSystem));
                })
            } catch (error) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(error));
            }
        })
    }
}