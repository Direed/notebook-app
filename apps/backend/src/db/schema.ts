import { pgTable, integer, varchar, date, timestamp } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    first_name: varchar({ length: 50 }).notNull(),
    middle_name: varchar({ length: 50 }),
    last_name: varchar({ length: 50 }).notNull(),
    date_of_birth: date().notNull(),
    email: varchar({ length: 255 }).notNull().unique(),
    phone_number: varchar({ length: 20}).unique(),
    password: varchar({ length: 255 }).notNull(),
    created_at: date().notNull().defaultNow(),
})

export const refreshTokensTable = pgTable("refresh_tokens", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    user_id: integer().notNull().references(() => usersTable.id),
    token: varchar({ length: 255 }).notNull().unique(),
    expires_at: timestamp().notNull(),
    created_at: date().notNull().defaultNow(),
})