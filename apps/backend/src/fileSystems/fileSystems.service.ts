import {db} from "../index.ts";
import {fileSystemsTable} from "../db/schema.ts";

export const fileSystemsService = {
    getFileSystem: async (id: number) => {
        try {
            return await db.query.fileSystemsTable.findFirst({
                where: (fileSystems, { eq }) => eq(fileSystems.user_id, id)
            })
        } catch (error) {
            throw new Error(JSON.stringify(error));
        }
    },
    createFileSystem: async (id: number, name: string) => {
        try {
            return await db.insert(fileSystemsTable).values({
                user_id: id,
                system_name: name,
            })
        } catch (error) {
            throw new Error(JSON.stringify(error));
        }
    },
    getFirstFileSystem: async (id: number) => {
        try {
            return await db.query.fileSystemsTable.findFirst({
                where: (fileSystems, { eq }) => eq(fileSystems.user_id, id)
            })
        } catch (error) {
            throw new Error(JSON.stringify(error));
        }
    }
}