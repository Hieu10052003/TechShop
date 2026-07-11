import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { randomBytes, createHash } from "node:crypto";
import type { Request, Response, NextFunction } from "express";
import { prisma } from "@techshop/db";
import type { User } from "@prisma/client";
import {
  authConfig,
  AccessTokenPayload,
  RefreshTokenPayload,
  parseDurationMs,
} from "./auth.config.js";
import { unauthorized } from "../middleware/error-handler.js";

// ────────────────────────────────────────────────────────────
//  Password
// ────────────────────────────────────────────────────────────

export const hashPassword = (plain: string) => bcrypt.hash(plain, 12);
export const verifyPassword = (plain: string, hash: string) =>
  bcrypt.compare(plain, hash);

// ────────────────────────────────────────────────────────────
//  Access token
// ────────────────────────────────────────────────────────────

export function signAccessToken(payload: AccessTokenPayload): string {
  return jwt.sign(payload, authConfig.accessSecret, {
    expiresIn: authConfig.accessExpiresIn,
  } as jwt.SignOptions);
}

export function verifyAccessToken(token: string): AccessTokenPayload {
  return jwt.verify(token, authConfig.accessSecret) as AccessTokenPayload;
}

// ────────────────────────────────────────────────────────────
//  Refresh token (long-lived, lưu DB)
// ────────────────────────────────────────────────────────────

export function generateRefreshToken(): { raw: string; hash: string } {
  const raw = randomBytes(48).toString("hex");
  const hash = createHash("sha256").update(raw).digest("hex");
  return { raw, hash };
}

export function hashRefreshToken(raw: string): string {
  return createHash("sha256").update(raw).digest("hex");
}

export function signRefreshToken(payload: RefreshTokenPayload): string {
  return jwt.sign(payload, authConfig.refreshSecret, {
    expiresIn: authConfig.refreshExpiresIn,
  } as jwt.SignOptions);
}

export function verifyRefreshToken(token: string): RefreshTokenPayload {
  return jwt.verify(token, authConfig.refreshSecret) as RefreshTokenPayload;
}

export async function issueRefreshToken(
  userId: string,
  meta?: { userAgent?: string; ipAddress?: string }
) {
  const { raw, hash } = generateRefreshToken();
  const expiresAt = new Date(
    Date.now() + parseDurationMs(authConfig.refreshExpiresIn)
  );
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

export async function revokeRefreshToken(jti: string) {
  await prisma.refreshToken
    .update({
      where: { id: jti },
      data: { revokedAt: new Date() },
    })
    .catch(() => {
      /* ignore if already revoked */
    });
}

// ────────────────────────────────────────────────────────────
//  Cookies
// ────────────────────────────────────────────────────────────

export const ACCESS_COOKIE = "ts_access";
export const REFRESH_COOKIE = "ts_refresh";

export function setAuthCookies(
  res: Response,
  accessToken: string,
  refreshToken: string
) {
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

export function clearAuthCookies(res: Response) {
  res.clearCookie(ACCESS_COOKIE, { path: "/" });
  res.clearCookie(REFRESH_COOKIE, { path: "/" });
}

export function readAccessToken(req: Request): string | null {
  // 1) Authorization: Bearer ...
  const auth = req.headers.authorization;
  if (auth?.toLowerCase().startsWith("bearer ")) {
    return auth.slice(7);
  }
  // 2) Cookie
  return (req.cookies?.[ACCESS_COOKIE] as string | undefined) ?? null;
}

// ────────────────────────────────────────────────────────────
//  Middleware: requireUser / requireRole
// ────────────────────────────────────────────────────────────

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

/** Load user từ token, gắn vào req.user. Throw unauthorized nếu không hợp lệ. */
export async function requireUser(req: Request): Promise<User> {
  const token = readAccessToken(req);
  if (!token) throw unauthorized("Missing or invalid access token");

  try {
    const payload = verifyAccessToken(token);
    const user = await prisma.user.findUnique({ where: { id: payload.sub } });
    if (!user || !user.isActive) {
      throw unauthorized("User not found or inactive");
    }
    req.user = user;
    return user;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    throw unauthorized("Invalid or expired token");
  }
}

import { ApiError } from "../middleware/error-handler.js";

export function authMiddleware(...roles: Array<"ADMIN" | "STAFF">) {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await requireUser(req);
      if (roles.length && !roles.includes(user.role as "ADMIN" | "STAFF")) {
        throw unauthorized(`Requires role: ${roles.join(" or ")}`);
      }
      next();
    } catch (err) {
      next(err);
    }
  };
}
