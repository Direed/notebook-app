import crypto from "node:crypto";

export const createJWTTokens = (payloadObj:  Record<string, string | number | boolean>, expirationTime?: number): [string, string] => {
    const header = {
        alg: 'HS256',
        typ: 'JWT',
    }
    const headerString = Buffer.from(JSON.stringify(header), 'utf-8').toString('base64url');
    const payload = {
        ...payloadObj,
        exp: expirationTime || Date.now() + (24 * 60 * 60 * 1000),
    }
    const payloadString = Buffer.from(JSON.stringify(payload), 'utf-8').toString('base64url');
    const signature = crypto
        .createHmac('sha256', process.env.JWT_SECRET_KEY!)
        .update(`${headerString}.${payloadString}.`)
        .digest('hex');

    const payloadRefreshToken = {
        ...payloadObj,
        exp: Date.now() + (30 * 24 * 60 * 60 * 1000),
    }
    const payloadRefreshTokenString = Buffer.from(JSON.stringify(payloadRefreshToken), 'utf-8').toString('base64url');
    const signatureRefreshToken = crypto
        .createHmac('sha256', process.env.JWT_SECRET_KEY!)
        .update(`${headerString}.${payloadRefreshTokenString}.`)
        .digest('hex');

    return [
        `${headerString}.${payloadString}.${Buffer.from(signature, 'hex').toString('base64url')}`,
        `${headerString}.${payloadRefreshTokenString}.${Buffer.from(signatureRefreshToken, 'hex').toString('base64url')}`,
    ];
}

export const checkExpirationJWTToken = (token: string): boolean => {
    const [_, payloadString] = token.split('.');

    if(!payloadString) return false;

    const payload = JSON.parse(Buffer.from(payloadString, 'base64url').toString('utf-8'));

    return Date.now() <= payload.exp;
}

export const getUserJWTToken = (token: string): Record<string, string | number | boolean> => {
    const [_, payloadString] = token.split('.');

    if(!payloadString) throw new Error('Invalid token');

    const payload = JSON.parse(Buffer.from(payloadString, 'base64url').toString('utf-8'));

    if(!payload?.sub) throw new Error('Invalid token');

    return payload;
}