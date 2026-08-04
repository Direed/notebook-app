import crypto from "node:crypto";

export const hashingPassword = (password: string, saltString?: string): Promise<string> => {
    return new Promise((res, rej) => {
        const salt = saltString || crypto.randomBytes(16).toString('hex');

        crypto.scrypt(password, salt, 64, (err, derivedKey) => {
            if(err) {
                rej('Error in hashing password');
            }

            res(`${salt}:${derivedKey.toString('hex')}`);
        })
    })
}