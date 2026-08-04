import {db} from "../index.ts";
import {refreshTokensTable, usersTable} from "../db/schema.ts";
import {type IInsertUserDTO, type ISelectUserDTO, userInsertModel, userSelectModel} from "./users.model.ts";
import {hashingPassword} from "../utils/hashingPassword.ts";
import {comparingPasswords} from "../utils/comparingPasswords.ts";
import {createJWTTokens} from "../utils/jwtOperations.ts";
import {eq} from "drizzle-orm";

export const usersService = {
    createUser: async (data: IInsertUserDTO) => {
        try {
            const validateUser = userInsertModel(data);
            console.log(validateUser, 'validateUser');

            const hashedPassword = await hashingPassword(validateUser.password);
            console.log(hashedPassword, 'hashedPassword');

            const createdUser = await db.insert(usersTable).values({
                ...validateUser,
                password: hashedPassword,
            }).returning();

            console.log(createdUser, 'createdUser');

            if(createdUser?.length && createdUser?.[0]?.id) {
                const [token, refreshToken] = createJWTTokens({
                    sub: createdUser[0].id,
                    name: `${createdUser[0].first_name} ${createdUser[0].last_name}`,
                    role: 'user',
                    iat: Date.now(),
                })
                console.log(token, 'token');
                console.log(refreshToken, 'refreshToken');

                const createdRefreshTokenRow = await db.insert(refreshTokensTable).values({
                    user_id: createdUser[0].id,
                    token: refreshToken,
                    expires_at: new Date(Date.now() + (30 * 24 * 60 * 60 * 1000)),
                }).returning();
                console.log(createdRefreshTokenRow, 'createdRefreshTokenRow')

                console.log(createdRefreshTokenRow, 'createdRefreshTokenRow');

                if(!createdRefreshTokenRow?.[0]?.token) {
                    console.log(createdRefreshTokenRow, 'createdRefreshTokenRow');
                    throw new Error('User not created');
                }

                return {
                    createdUser,
                    token,
                    refresh_token: createdRefreshTokenRow[0].token,
                };
            } else {
                throw new Error('User not created');
            }
        } catch (error) {
            console.log(error, 'error');
            throw new Error(JSON.stringify(error));
        }
    },
    getUser: async (data: ISelectUserDTO): Promise<{user: Omit<ISelectUserDTO, 'password'>; token: string; refresh_token: string;}> => {
        try {
            const user = await db.query.usersTable.findFirst({
                where: (users, { eq }) => eq(users.email, data.email),
            })

            if(!user) {
                throw new Error('Wrong email or password');
            }

            const validateUser = userSelectModel(user);
            console.log(validateUser, 'validateUser')

            const hashedPassword = await comparingPasswords(data.password, validateUser.password);
            console.log(hashedPassword, 'hashedPassword')

            const { password, ...rest } = user;
            console.log(rest, 'rest')

            const [token, refreshToken] = createJWTTokens({
                sub: user.id,
                name: `${user.first_name} ${user.last_name}`,
                role: 'user',
                iat: Date.now(),
            })

            await db.delete(refreshTokensTable).where(eq(refreshTokensTable.user_id, user.id));
            const createdRefreshToken = await db.insert(refreshTokensTable).values({
                user_id: user.id,
                token: refreshToken,
                expires_at: new Date(Date.now() + (30 * 24 * 60 * 60 * 1000)),
            }).returning();

            if(!createdRefreshToken?.[0]?.token) {
                throw new Error('User not found');
            }

            return {
                user: {...rest},
                token,
                refresh_token: createdRefreshToken[0].token,
            }
        } catch (error) {
            throw new Error('User not found');
        }
    }
}