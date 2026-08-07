import type {IncomingMessage, ServerResponse} from "node:http";
import {filesController} from "../files/files.controller.ts";

export const filesRoute: Record<string, Record<string, (req: IncomingMessage, res: ServerResponse<IncomingMessage>) => void>> = {
    GET: {
        '/files': filesController.getAllFilesForFileSystem,
    },
    POST: {
        '/file': filesController.createFileForFileSystem,
    },
    PUT: {
        '/file': filesController.updateFileInFileSystem,
    },
    DELETE: {
        '/file': filesController.deleteFileFromFileSystem,
    }
}