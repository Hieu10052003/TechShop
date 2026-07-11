import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { randomBytes, createHash } from "node:crypto";
import { prisma } from "@techshop/db";
import { authConfig, parseDurationMs, } from "./auth.config.js";
import { unauthorized } from "../middleware/error-handler.js";
export const hashPassword = (plain) => bcrypt.hash(plain, 12);
export const verifyPassword = (plain, hash) => bcrypt.compare(plain, hash);
export function signAccessToken(payload) {
    return jwt.sign(payload, authConfig.accessSecret, {
        expiresIn: authConfig.accessExpiresIn,
    });
}
export function verifyAccessToken(token) {
    return jwt.verify(token, authConfig.accessSecret);
}
export function generateRefreshToken() {
    const raw = randomBytes(48).toString("hex");
    const hash = createHash("sha256").update(raw).digest("hex");
    return { raw, hash };
}
export function hashRefreshToken(raw) {
    return createHash("sha256").update(raw).digest("hex");
}
export function signRefreshToken(payload) {
    return jwt.sign(payload, authConfig.refreshSecret, {
        expiresIn: authConfig.refreshExpiresIn,
    });
}
export function verifyRefreshToken(token) {
    return jwt.verify(token, authConfig.refreshSecret);
}
export async function issueRefreshToken(userId, meta) {
    const { raw, hash } = generateRefreshToken();
    const expiresAt = new Date(Date.now() + parseDurationMs(authConfig.refreshExpiresIn));
    const record = await prisma.refreshToken.create({
        data: {
            userId,
            tokenHash: hash,
            expiresAt,
            userAgent: meta?.userAgent,
            ipAddress: meta?.ipAddress,
        },
    });
    const token = signRefreshToken({ sub: userId, jti: record.id });
    return { token, record };
}
export async function revokeRefreshToken(jti) {
    await prisma.refreshToken
        .update({
        where: { id: jti },
        data: { revokedAt: new Date() },
    })
        .catch(() => {
    });
}
export const ACCESS_COOKIE = "ts_access";
export const REFRESH_COOKIE = "ts_refresh";
export function setAuthCookies(res, accessToken, refreshToken) {
    const accessMaxAge = Math.floor(parseDurationMs(authConfig.accessExpiresIn) / 1000);
    const refreshMaxAge = Math.floor(parseDurationMs(authConfig.refreshExpiresIn) / 1000);
    res.cookie(ACCESS_COOKIE, accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: accessMaxAge * 1000,
    });
    res.cookie(REFRESH_COOKIE, refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: refreshMaxAge * 1000,
    });
}
export function clearAuthCookies(res) {
    res.clearCookie(ACCESS_COOKIE, { path: "/" });
    res.clearCookie(REFRESH_COOKIE, { path: "/" });
}
export function readAccessToken(req) {
    const auth = req.headers.authorization;
    if (auth?.toLowerCase().startsWith("bearer ")) {
        return auth.slice(7);
    }
    return req.cookies?.[ACCESS_COOKIE] ?? null;
}
export async function requireUser(req) {
    const token = readAccessToken(req);
    if (!token)
        throw unauthorized("Missing or invalid access token");
    try {
        const payload = verifyAccessToken(token);
        const user = await prisma.user.findUnique({ where: { id: payload.sub } });
        if (!user || !user.isActive) {
            throw unauthorized("User not found or inactive");
        }
        req.user = user;
        return user;
    }
    catch (err) {
        if (err instanceof ApiError)
            throw err;
        throw unauthorized("Invalid or expired token");
    }
}
import { ApiError } from "../middleware/error-handler.js";
export function authMiddleware(...roles) {
    return async (req, res, next) => {
        try {
            const user = await requireUser(req);
            if (roles.length && !roles.includes(user.role)) {
                throw unauthorized(`Requires role: ${roles.join(" or ")}`);
            }
            next();
        }
        catch (err) {
            next(err);
        }
    };
}
//# sourceMappingURL=auth.js.map