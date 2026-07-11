import { ZodError } from "zod";
import { Prisma } from "@prisma/client";
export class ApiError extends Error {
    status;
    code;
    details;
    constructor(message, status = 400, code, details) {
        super(message);
        this.status = status;
        this.code = code;
        this.details = details;
        this.name = "ApiError";
    }
}
export const badRequest = (msg = "Bad request", details) => new ApiError(msg, 400, "BAD_REQUEST", details);
export const unauthorized = (msg = "Unauthorized") => new ApiError(msg, 401, "UNAUTHORIZED");
export const forbidden = (msg = "Forbidden") => new ApiError(msg, 403, "FORBIDDEN");
export const notFound = (msg = "Not found") => new ApiError(msg, 404, "NOT_FOUND");
export const conflict = (msg = "Conflict") => new ApiError(msg, 409, "CONFLICT");
export const internal = (msg = "Internal server error") => new ApiError(msg, 500, "INTERNAL");
export function errorHandler(err, _req, res, _next) {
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
    if (err instanceof Error && err.message.startsWith("CORS blocked")) {
        res.status(403).json({
            success: false,
            error: { code: "CORS_BLOCKED", message: err.message },
        });
        return;
    }
    console.error("[API_ERROR]", err);
    res.status(500).json({
        success: false,
        error: {
            code: "INTERNAL",
            message: err instanceof Error ? err.message : "Internal server error",
        },
    });
}
//# sourceMappingURL=error-handler.js.map