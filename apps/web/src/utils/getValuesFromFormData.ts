export const LoginFormDataSchema = {
    email: '',
    password: '',
}

export const RegisterFormDataSchema = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phone: '',
    dateOfBirth: '',
}

export const getValuesFromFormData = <T>(formData: FormData, schema: T): T => {
    let values: T = {
        ...schema,
    }

    for (const key in schema) {
        values[key as string] = formData.get(key) as T[keyof T];
    }

    return values;
}