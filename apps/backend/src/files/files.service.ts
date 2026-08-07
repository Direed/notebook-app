import {db} from "../index.ts";
import {filesTable} from "../db/schema.ts";
import {sql} from "drizzle-orm";
import {recursiveTree} from "../utils/filesRecursiveTree.ts";

export const filesService = {
    getFiles: async (system_id: number) => {
        try {
            const recursiveQuery = sql`
    WITH RECURSIVE tree AS (
      SELECT 
        ${filesTable.id} AS id, 
        ${filesTable.file_name} AS name,
        ${filesTable.type} AS type,
        ${filesTable.system_id} AS system_id,
        ${filesTable.parent_id} AS parent_id,
        1 AS depth
      FROM ${filesTable}
      WHERE ${filesTable.system_id} = ${system_id}

      UNION ALL

      SELECT 
        child.id,
        child.file_name,
        child.type,
        child.system_id,
        child.parent_id,
        t.depth + 1
      FROM ${filesTable} child
      INNER JOIN tree t ON child.parent_id = t.id
    )

    SELECT * FROM tree;
  `;

            const files = await db.execute(recursiveQuery);

            return recursiveTree(files.rows);
        } catch (error) {
            throw new Error(JSON.stringify(error));
        }
    },
    createFile: async (system_id: number, file_name: string, type: 'file' | 'folder', parent_id?: number) => {
        try {
            return await db.insert(filesTable).values({ system_id, file_name, type, parent_id }).returning();
        } catch (error) {
            throw new Error(JSON.stringify(error));
        }
    },
    updateFile: (file_id: number, file_name: string) => {

    },
    deleteFile: (file_id: number) => {

    }


}