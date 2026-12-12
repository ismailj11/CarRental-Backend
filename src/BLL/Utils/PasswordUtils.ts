import * as argon2 from "argon2";

export async function HashPassword(password: string): Promise<string> {
    return await argon2.hash(password, {
        type: argon2.argon2id,
        memoryCost: 19456,
        timeCost: 2,
        parallelism: 1
    });
}

export async function VerifyPassword(
    password: string,
    hash: string
): Promise<boolean> {
    return await argon2.verify(hash, password);
}