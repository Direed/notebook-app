const transformForSnakeCase = (obj) => {
    const newObj = {}

    for (const key in obj) {
        newObj[key.replace(/([a-z])([A-Z])/g, '$1_$2').toLowerCase()] = obj[key];
    }

    return newObj;
};

export const apiService = async (method, url, data) => {


    const response = await fetch(url, {
        method,
        credentials: 'include',
        body: JSON.stringify(transformForSnakeCase(data)),
    })

    return await response.json();
}