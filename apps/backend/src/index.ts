import dotenv from "dotenv";
import http from 'node:http';
import path from "node:path";
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from "pg";
import { corsGuard } from "./utils/guards/corsGuard.ts";
import { routes } from "./routes/index.ts";
import * as schema from './db/schema.ts';

dotenv.config({ path: path.resolve(process.cwd(), '../../.env') });

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
})

export const db = drizzle({
    client: pool,
    schema
});

const server = http.createServer((req, res) => {
    const { method, url, headers } = req;
    corsGuard(req, res, () => {
        if(method === 'OPTIONS') {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'OK' }));
            return;
        }

        const urlWithoutParams = url?.split('?')[0];

        if(method && urlWithoutParams && routes[method]?.[urlWithoutParams]) {
            // const urlWithoutParams: string = url.split('?')?.[0];

            routes[method][urlWithoutParams](req, res);
        } else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Not Found' }));
        }
    })
})

server.listen(3000, 'localhost', () => console.log('Server is running on http://localhost:3000'));
