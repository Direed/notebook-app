import { defineConfig } from "drizzle-kit";
import dotenv from "dotenv";
import path from 'node:path';


dotenv.config({ path: path.resolve(__dirname, '../../.env') });

export default defineConfig({
    out: './drizzle',
    schema: './src/db/schema.ts',
    dialect: "postgresql",
    dbCredentials: {
        url: process.env.DATABASE_URL!,
    },
    migrations: {
        table: "__drizzle_migrations",
        schema: "drizzle"
    }
})