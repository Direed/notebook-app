import type {IncomingMessage, ServerResponse} from "node:http";
import {fileSystemsController} from "../fileSystems/fileSystems.controller.ts";

export const fileSystemsRoutes: Record<string, Record<string, (req: IncomingMessage, res: ServerResponse<IncomingMessage>) => void>> = {
    GET: {
        '/file-system': fileSystemsController.defaultFileSystem,
    },
    POST: {
        '/file-system': fileSystemsController.createFileSystem,
    }
};