import {apiService, METHODS} from "@/api/api.ts";

export const register = async (values) => {
    try {
        const user = await apiService(METHODS.POST, '/auth/registration', values);
        return {
            data: user,
            error: null
        }
    } catch (error) {
        return {
            data: null,
            error: error
        }
    }
}

export const login = async (values) => {
    try {
        const user = await apiService(METHODS.POST, '/auth/login', values);
        localStorage.setItem('user', JSON.stringify(user));
        return {
            data: user,
            error: null
        }
    } catch (error) {
        return {
            data: null,
            error: "Email or password is incorrect"
        }
    }
}

export const refreshToken = async () => {
    await apiService(METHODS.POST, '/auth/refresh', '');
}

export const logout = async () => localStorage.removeItem('user');