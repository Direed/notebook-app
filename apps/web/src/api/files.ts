import {apiService, METHODS} from "@/api/api.ts";

export const getFilesToSystem = async (system_id: number): Promise<Array<any> | { message: string }> => {
    const files = await apiService(METHODS.GET, `/files?system_id=${system_id}`);

    if(files.message) throw new Error(files.message);

    return files;
}

export const createFile = async (system_id: number, file_name: string, type: 'file' | 'folder', parent_id?: number): Promise<{ message: string, parent_id: number }> => {
    const file = await apiService(METHODS.POST, '/file', { system_id, file_name, type, parent_id });

    if(file.message) throw new Error(file.message);

    return file;
}