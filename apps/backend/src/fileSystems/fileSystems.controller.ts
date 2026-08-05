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
    }
}