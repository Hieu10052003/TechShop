// Read env + validate tồn tại secret.
function readSecret(name: string): string {
  const value = process.env[name];
  if (!value || value.length < 16) {
    throw new Error(
      `Missing or too-short env ${name}. Set it in .env (>= 16 chars).`
    );
  }
  return value;
}

export const authConfig = {
  accessSecret: readSecret("JWT_ACCESS_SECRET"),
  refreshSecret: readSecret("JWT_REFRESH_SECRET"),
  accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN ?? "15m",
  refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN ?? "7d",
};

export type AccessTokenPayload = {
  sub: string;
  email: string;
  role: "CUSTOMER" | "ADMIN" | "STAFF";
};

export type RefreshTokenPayload = {
  sub: string;
  jti: string;
};

/** Parse "15m" / "7d" / "30s" → ms */
export function parseDurationMs(input: string | number | undefined): number {
  if (input === undefined) return 15 * 60 * 1000;
  if (typeof input === "number") return input * 1000;
  const m = /^(\d+)\s*(s|m|h|d)$/i.exec(input.trim());
  if (!m) return 15 * 60 * 1000;
  const n = Number(m[1]);
  const unit = (m[2] ?? "m").toLowerCase();
  const table: Record<string, number> = {
    s: 1e3,
    m: 60e3,
    h: 3600e3,
    d: 86400e3,
  };
  return n * (table[unit] ?? 60e3);
}
