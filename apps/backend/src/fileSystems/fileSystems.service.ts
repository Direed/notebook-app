import {db} from "../index.ts";

export const fileSystemsService = {
    getFileSystem: async (id: number) => {
        try {
            return await db.query.fileSystemsTable.findFirst({
                where: (fileSystems, { eq }) => eq(fileSystems.user_id, id)
            })
        } catch (error) {
            throw new Error(JSON.stringify(error));
        }
    }
}