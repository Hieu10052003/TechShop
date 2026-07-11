import { Router } from "express";
import { login, register, toPublicUser, } from "../services/auth.service.js";
import { signAccessToken, issueRefreshToken, verifyRefreshToken, revokeRefreshToken, setAuthCookies, clearAuthCookies, REFRESH_COOKIE, requireUser, } from "../lib/auth.js";
import { unauthorized } from "../middleware/error-handler.js";
import { LoginSchema, RegisterSchema } from "@techshop/shared";
export const authRouter = Router();
authRouter.post("/register", async (req, res, next) => {
    try {
        const input = RegisterSchema.parse(req.body);
        const user = await register(input);
        const accessToken = signAccessToken({
            sub: user.id,
            email: user.email,
            role: user.role,
        });
        const { token: refreshToken } = await issueRefreshToken(user.id, {
            userAgent: req.headers["user-agent"],
            ipAddress: req.ip,
        });
        setAuthCookies(res, accessToken, refreshToken);
        res.status(201).json({
            success: true,
            data: { user: toPublicUser(user) },
        });
    }
    catch (err) {
        next(err);
    }
});
authRouter.post("/login", async (req, res, next) => {
    try {
        const input = LoginSchema.parse(req.body);
        const user = await login(input);
        const accessToken = signAccessToken({
            sub: user.id,
            email: user.email,
            role: user.role,
        });
        const { token: refreshToken } = await issueRefreshToken(user.id, {
            userAgent: req.headers["user-agent"],
            ipAddress: req.ip,
        });
        setAuthCookies(res, accessToken, refreshToken);
        res.json({
            success: true,
            data: { user: toPublicUser(user) },
        });
    }
    catch (err) {
        next(err);
    }
});
authRouter.post("/refresh", async (req, res, next) => {
    try {
        const refreshCookie = req.cookies?.[REFRESH_COOKIE];
        if (!refreshCookie)
            throw unauthorized("No refresh token");
        let payload;
        try {
            payload = verifyRefreshToken(refreshCookie);
        }
        catch {
            throw unauthorized("Invalid refresh token");
        }
        const stored = await prisma_getRefreshToken(payload.jti);
        if (!stored || stored.revokedAt || stored.expiresAt < new Date()) {
            throw unauthorized("Refresh token revoked or expired");
        }
        const user = await prisma_getUser(payload.sub);
        if (!user || !user.isActive)
            throw unauthorized("User not found or inactive");
        await revokeRefreshToken(payload.jti);
        const accessToken = signAccessToken({
            sub: user.id,
            email: user.email,
            role: user.role,
        });
        const { token: newRefreshToken } = await issueRefreshToken(user.id, {
            userAgent: req.headers["user-agent"],
            ipAddress: req.ip,
        });
        setAuthCookies(res, accessToken, newRefreshToken);
        res.json({ success: true, data: { user: toPublicUser(user) } });
    }
    catch (err) {
        next(err);
    }
});
authRouter.post("/logout", async (req, res, next) => {
    try {
        const refreshCookie = req.cookies?.[REFRESH_COOKIE];
        if (refreshCookie) {
            try {
                const payload = verifyRefreshToken(refreshCookie);
                await revokeRefreshToken(payload.jti);
            }
            catch {
            }
        }
        clearAuthCookies(res);
        res.json({ success: true, data: { message: "Logged out" } });
    }
    catch (err) {
        next(err);
    }
});
authRouter.get("/me", async (req, res, next) => {
    try {
        const user = await requireUser(req);
        res.json({ success: true, data: { user: toPublicUser(user) } });
    }
    catch (err) {
        next(err);
    }
});
import { prisma } from "@techshop/db";
async function prisma_getRefreshToken(jti) {
    return prisma.refreshToken.findUnique({ where: { id: jti } });
}
async function prisma_getUser(id) {
    return prisma.user.findUnique({ where: { id } });
}
//# sourceMappingURL=auth.routes.js.map