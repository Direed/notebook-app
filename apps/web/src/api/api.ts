import {logout} from "@/api/auth.ts";

export const METHODS = {
    GET: 'GET',
    POST: 'POST',
    PUT: 'PUT',
    DELETE: 'DELETE',
} as const;

export const  ErrorStatusCodes = {
    400: 'Bad Request',
    401: 'Unauthorized',
    403: 'Forbidden',
    500: 'Server Error'
} as const;

const transformForSnakeCase = (obj) => {
    const newObj = {}

    for (const key in obj) {
        newObj[key.replace(/([a-z])([A-Z])/g, '$1_$2').toLowerCase()] = obj[key];
    }

    return newObj;
};

export const apiService = async (
    method: keyof typeof METHODS = METHODS.GET,
    url: string,
    data = undefined,
    signal = null,
    headers = {'Content-Type': 'application/json'}
) => {
    console.log(signal, 'signal')
    try {
        let bodyPart = data;

        if(data) {
            bodyPart = headers['Content-Type'].includes('application/json') ? JSON.stringify(transformForSnakeCase(data)) : data;
        }

        const response = await fetch(`${import.meta.env.VITE_API_URL}${url}`, {
            method,
            credentials: 'include',
            headers,
            signal: signal,
            body: bodyPart,
        })

        if(String(response.status) === "401") {
            try {
                const res = await fetch(`${import.meta.env.VITE_API_URL}/refresh`, {
                    method: METHODS.POST,
                    credentials: 'include',
                    body: data ? JSON.stringify(transformForSnakeCase(data)) : null,
                })

                if(res.status !== 200) {
                    // window.location.href = '/login';
                    return await logout();
                } else {
                    return await apiService(method, url, data);
                }
            } catch (error) {
                throw new Error('Error of refresh token')
            }
        }

        if(String(response.status) !== "200") throw new Error(ErrorStatusCodes[response.status]);

        return await response.json();
    } catch (error) {
        throw new Error(error);
    }
}