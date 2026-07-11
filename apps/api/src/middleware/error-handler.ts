import type { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { Prisma } from "@prisma/client";

/**
 * ApiError — error chuẩn của backend.
 * Throw → catch trong errorHandler → serialize JSON `{ success: false, error }`.
 */
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number = 400,
    public code?: string,
    public details?: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export const badRequest = (msg = "Bad request", details?: unknown) =>
  new ApiError(msg, 400, "BAD_REQUEST", details);

export const unauthorized = (msg = "Unauthorized") =>
  new ApiError(msg, 401, "UNAUTHORIZED");

export const forbidden = (msg = "Forbidden") =>
  new ApiError(msg, 403, "FORBIDDEN");

export const notFound = (msg = "Not found") =>
  new ApiError(msg, 404, "NOT_FOUND");

export const conflict = (msg = "Conflict") =>
  new ApiError(msg, 409, "CONFLICT");

export const internal = (msg = "Internal server error") =>
  new ApiError(msg, 500, "INTERNAL");

/**
 * Centralized error handler — đăng ký cuối cùng trong app chain.
 */
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction
): void {
  // 1) Custom ApiError
  if (err instanceof ApiError) {
    res.status(err.status).json({
      success: false,
      error: {
        code: err.code ?? "ERROR",
        message: err.message,
        ...(err.details ? { details: err.details } : {}),
      },
    });
    return;
  }

  // 2) Zod validation
  if (err instanceof ZodError) {
    res.status(422).json({
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Invalid input",
        details: err.flatten(),
      },
    });
    return;
  }

  // 3) Prisma known errors
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      res.status(409).json({
        success: false,
        error: {
          code: "UNIQUE_CONSTRAINT",
          message: "Duplicate value for unique field",
          details: err.meta,
        },
      });
      return;
    }
    if (err.code === "P2025") {
      res.status(404).json({
        success: false,
        error: { code: "NOT_FOUND", message: "Record not found" },
      });
      return;
    }
  }

  // 4) CORS error
  if (err instanceof Error && err.message.startsWith("CORS blocked")) {
    res.status(403).json({
      success: false,
      error: { code: "CORS_BLOCKED", message: err.message },
    });
    return;
  }

  // 5) Default 500
  console.error("[API_ERROR]", err);
  res.status(500).json({
    success: false,
    error: {
      code: "INTERNAL",
      message: err instanceof Error ? err.message : "Internal server error",
    },
  });
}
