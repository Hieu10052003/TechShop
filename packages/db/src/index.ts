export * from "@prisma/client";

import { PrismaClient } from "@prisma/client";

/**
 * Singleton — dùng chung cho toàn bộ backend.
 * Cache trong globalThis để không leak connection khi HMR.
 */
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export default prisma;
