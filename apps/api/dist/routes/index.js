import { Router } from "express";
export const apiRouter = Router();
apiRouter.get("/", (_req, res) => {
    res.json({
        success: true,
        data: {
            service: "techshop-api",
            version: "0.1.0",
            endpoints: [
                "GET    /health",
                "POST   /api/auth/register",
                "POST   /api/auth/login",
                "POST   /api/auth/refresh",
                "POST   /api/auth/logout",
                "GET    /api/auth/me",
                "GET    /api/products",
                "GET    /api/products/by-slug/:slug",
                "GET    /api/products/:id",
                "POST   /api/products (admin)",
                "PUT    /api/products/:id (admin)",
                "DELETE /api/products/:id (admin)",
            ],
        },
    });
});
//# sourceMappingURL=index.js.map