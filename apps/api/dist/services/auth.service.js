import { prisma } from "@techshop/db";
import { hashPassword, verifyPassword } from "../lib/auth.js";
import { conflict, unauthorized, notFound } from "../middleware/error-handler.js";
export function toPublicUser(u) {
    return {
        id: u.id,
        email: u.email,
        fullName: u.fullName,
        phone: u.phone,
        role: u.role,
        avatar: u.avatar,
        isActive: u.isActive,
        createdAt: u.createdAt.toISOString(),
    };
}
export async function register(input) {
    const exists = await prisma.user.findUnique({ where: { email: input.email } });
    if (exists)
        throw conflict("Email đã được đăng ký");
    const user = await prisma.user.create({
        data: {
            email: input.email,
            passwordHash: await hashPassword(input.password),
            fullName: input.fullName,
            phone: input.phone ?? null,
            role: "CUSTOMER",
        },
    });
    return user;
}
export async function login(input) {
    const user = await prisma.user.findUnique({ where: { email: input.email } });
    if (!user || !user.isActive)
        throw unauthorized("Email hoặc mật khẩu không đúng");
    const valid = await verifyPassword(input.password, user.passwordHash);
    if (!valid)
        throw unauthorized("Email hoặc mật khẩu không đúng");
    await prisma.user.update({
        where: { id: user.id },
        data: { lastLoginAt: new Date() },
    });
    return user;
}
export async function getMe(userId) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user)
        throw notFound("User not found");
    return user;
}
//# sourceMappingURL=auth.service.js.map