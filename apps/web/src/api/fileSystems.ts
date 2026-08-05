import {apiService, METHODS} from "@/api/api.ts";

export const getDefaultFileSystem = async (): Promise<{ message: string }> => {
    const fileSystem = await apiService(METHODS.GET, '/file-system');

    if(fileSystem.message) throw new Error(fileSystem.message);

    return fileSystem;

}