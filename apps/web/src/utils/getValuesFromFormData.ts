export const getValuesFromFormData = <T,>(formData, schema: T) => {
    let values: Record<keyof T, string> = {}

    for (const key in schema) {
        values[key] = formData.get(key);
    }

    return values;
}