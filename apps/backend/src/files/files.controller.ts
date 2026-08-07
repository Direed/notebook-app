import type {IncomingMessage, ServerResponse} from "node:http";
import {authGuard} from "../utils/guards/authGuard.ts";
import {filesService} from "./files.service.ts";

export const filesController = {
    getAllFilesForFileSystem: async (req: IncomingMessage, res: ServerResponse<IncomingMessage>) => {
        authGuard(req, res, async () => {
            let buffer: Array<Buffer> = [];
            try {
                req.on('error', (err) => { console.log(err, 'error in createFileForFileSystem') });
                req.on('data', () => {});
                req.on('end', async () => {
                    const system_id = Number(req?.url?.split('system_id=')[1]);
                    console.log(system_id, 'system_id')
                    if(!system_id) {
                        res.writeHead(400, { 'Content-Type': "application/json" });
                        res.end('No system_id provided');
                        return;
                    }

                    const files = await filesService.getFiles(system_id);

                    res.writeHead(200, { "Content-Type": "application/json" });
                    res.end(JSON.stringify(files));
                })
            } catch (error) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(error));
            }
        })
    },
    createFileForFileSystem: async (req: IncomingMessage, res: ServerResponse<IncomingMessage>) => {
        authGuard(req, res, async () => {
            let buffer: Array<Buffer> = []
            try {
                req.on('error', (err) => { console.log(err, 'error in createFileForFileSystem') });
                req.on('data', (chunk) => { buffer.push(chunk) });
                req.on('end', async () => {
                    const body = buffer.length ? JSON.parse(Buffer.concat(buffer).toString()): {};

                    if(!body?.system_id || !body?.file_name || !body?.type) {
                        res.writeHead(400, { 'Content-Type': "application/json" });
                        res.end('No system_id or system_name or type provided');
                        return;
                    }

                    const newFile = await filesService.createFile(body.system_id, body.file_name, body.type, body?.parent_id);

                    res.writeHead(200, {'Content-Type': 'application/json'});
                    res.end(JSON.stringify(newFile));
                })
            } catch (error) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(error));
            }
        })
    },
    updateFileInFileSystem: async (req: IncomingMessage, res: ServerResponse<IncomingMessage>) => {
        authGuard(req, res, async () => {
            try {

            } catch (error) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(error));
            }
        })
    },
    deleteFileFromFileSystem: async (req: IncomingMessage, res: ServerResponse<IncomingMessage>) => {
        authGuard(req, res, async () => {
            try {

            } catch (error) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(error));
            }
        })
    },
}