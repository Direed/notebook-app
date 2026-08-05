import {apiService, METHODS} from "@/api/api.ts";

export const register = async (values) => {
    const res = await apiService(METHODS.POST, '/auth/registration', values);

    console.log(res);
}

export const login = async (values) => {
    const user = await apiService(METHODS.POST, '/auth/login', values);
    localStorage.setItem('user', JSON.stringify(user));

    return user;
}

export const refreshToken = async () => {
    await apiService(METHODS.POST, '/auth/refresh', '');
}

export const logout = async () => localStorage.removeItem('user');