import crypto from "node:crypto";
import {hashingPassword} from "./hashingPassword.ts";

export const comparingPasswords = async (password: string, hashedPassword: string) => {
    const [salt, storedHash] = hashedPassword.split(':');
    console.log(hashedPassword, 'hashedPassword')
    const newHashedPassword = await hashingPassword(password, salt);
    console.log(newHashedPassword, 'newHashedPassword')
    const [_, newStoredHash] = newHashedPassword.split(':');

    if(!storedHash || !newStoredHash) {
        return false;
    }

    const bufferOriginal = Buffer.from(storedHash, 'hex');
    const bufferNew = Buffer.from(newStoredHash, 'hex');

    if(bufferOriginal.length !== bufferNew.length) {
        return false;
    }

    return crypto.timingSafeEqual(bufferOriginal, bufferNew);
}