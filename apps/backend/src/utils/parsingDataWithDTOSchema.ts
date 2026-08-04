import type { BuildSchema } from "drizzle-zod";

export type IZodParseError = {
    name: string;
    message: string;
}

export type IZodFieldError = {
    path: string;
    message: string;
}

export type OperationsType = 'insert' | 'select';

export type SchemaType = BuildSchema<OperationsType, Record<string, any>, undefined, undefined>

export type ParsedData<T> = T;

export const parsingDataWithDTOSchema = <DTOSchema extends SchemaType, Data extends Record<string, unknown>>(schema: DTOSchema, data: Data | Error): ParsedData<Data>  => {
    try {
        const parsedData = schema.parse(data);
        return parsedData as Data;
    } catch (error) {
        const parsedErrors = JSON.parse((error as IZodParseError).message);
        const errors = parsedErrors.map((field: IZodFieldError) => ({
            [field.path]: field.message,
        }))

        throw new Error(JSON.stringify(errors))
    }
}