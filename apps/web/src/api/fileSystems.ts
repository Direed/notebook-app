import {apiService, METHODS} from "@/api/api.ts";

export const getDefaultFileSystem = async ({ signal }): Promise<{ message: string, id: number }> => {
    const fileSystem = await apiService(METHODS.GET, '/file-system', undefined, signal);

    if(fileSystem.message) throw new Error(fileSystem.message);

    return fileSystem;
}

export const createDefaultFileSystem = async (): Promise<{ message: string }> => {
    const fileSystem = await apiService(METHODS.POST, '/file-system',);

    if(fileSystem.message) throw new Error(fileSystem.message);

    return fileSystem;
}