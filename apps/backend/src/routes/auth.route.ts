import { usersController } from "../users/users.controller.ts";
import type {IncomingMessage, ServerResponse} from "node:http";

export const authRoutes: Record<string, Record<string, (req: IncomingMessage, res: ServerResponse<IncomingMessage>) => unknown>> = {
    POST: {
        '/auth/login': usersController.login,
        '/auth/registration': usersController.registration,
    }
}