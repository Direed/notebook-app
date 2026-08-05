import type {IncomingMessage, ServerResponse} from "node:http";
import {refreshController} from "../refresh/refresh.controller.ts";

export const refreshRoutes: Record<string, Record<string, (req: IncomingMessage, res: ServerResponse<IncomingMessage>) => void>> = {
    POST: {
        '/refresh': refreshController.refresh
    }
}