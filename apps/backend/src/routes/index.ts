import type {IncomingMessage, ServerResponse} from "node:http";
import {authRoutes} from "./auth.route.ts";
import {refreshRoutes} from "./refresh.route.ts";
import {fileSystemsRoutes} from "./fileSystems.route.ts";
import {filesRoute} from "./files.route.ts";

export const METHODS = {
    GET: 'GET',
    POST: 'POST',
    PUT: 'PUT',
    DELETE: 'DELETE',
    PATCH: 'PATCH',
    OPTIONS: 'OPTIONS',
    QUERY: 'QUERY',
} as const;

const METHODS_SET = new Set(Object.values(METHODS));

const routes: Record<string, Record<string, (req: IncomingMessage, res: ServerResponse<IncomingMessage>) => unknown>> = {
    [METHODS.GET]: {

    },
    [METHODS.POST]: {

    },
    [METHODS.PUT]: {

    },
    [METHODS.DELETE]: {

    },
    [METHODS.PATCH]: {

    },
    [METHODS.OPTIONS]: {

    },
    [METHODS.QUERY]: {

    },
};

const allRoutesSections = {
    authRoutes,
    refreshRoutes,
    fileSystemsRoutes,
    filesRoute,
};

const getRoutes = (routesSections: Record<string, any>) => {
    for (const section in routesSections) {
        if(METHODS_SET.has(section as keyof typeof METHODS) && typeof routesSections[section] === "object") {
            routes[section] = {
                ...routes[section],
                ...routesSections[section],
            }
        } else if(typeof routesSections[section] === 'object') {
            getRoutes(routesSections[section]);
        }
    }
}

getRoutes(allRoutesSections);

export {
    routes,
}