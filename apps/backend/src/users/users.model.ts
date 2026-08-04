import { createInsertSchema, createSelectSchema } from "drizzle-zod"
import { usersTable } from "../db/schema.ts";
import { parsingDataWithDTOSchema } from "../utils/parsingDataWithDTOSchema.ts";

export type IInsertUserDTO = typeof usersTable.$inferInsert;
export type ISelectUserDTO = typeof usersTable.$inferSelect;

export const userInsertModel = (data: IInsertUserDTO | Error) => {
    const usersSchema = createInsertSchema(usersTable);

    return parsingDataWithDTOSchema<typeof usersSchema, IInsertUserDTO>(usersSchema, data);
}

export const userSelectModel = (data: ISelectUserDTO | Error) => {
    const usersSchema = createSelectSchema(usersTable);

    return parsingDataWithDTOSchema<typeof usersSchema, ISelectUserDTO>(usersSchema, data);
};