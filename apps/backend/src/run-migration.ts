import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import pg from "pg";
import path from "path";
import dotenv from "dotenv";

dotenv.config({ path: path.resolve(process.cwd(), '../../.env') });

async function main() {
    console.log("🔄 Подключение к Docker PostgreSQL (127.0.0.1:5432)...");

    const pool = new pg.Pool({
        connectionString: process.env.DATABASE_URL
    });
    const db = drizzle(pool);

    try {
        console.log("⏳ Считывание SQL-файлов и применение миграций...");

        // Указываем точный абсолютный путь к папке с вашими .sql файлами
        await migrate(db, {
            migrationsFolder: path.resolve(process.cwd(), "./drizzle")
        });

        console.log("✅ УСПЕХ: Все таблицы успешно созданы в Docker!");
    } catch (error) {
        console.error("❌ Ошибка при выполнении миграции:", error);
    } finally {
        // Явно закрываем пул, чтобы Node.js корректно завершил процесс
        await pool.end();
        process.exit(0);
    }
}

main();