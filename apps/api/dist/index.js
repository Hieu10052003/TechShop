import "dotenv/config";
import app from "./app.js";
const PORT = Number(process.env.PORT ?? 4000);
const HOST = process.env.HOSTNAME ?? "0.0.0.0";
const server = app.listen(PORT, HOST, () => {
    console.log(`🚀 TechShop API ready at http://${HOST}:${PORT}`);
    console.log(`   Health: http://${HOST}:${PORT}/health`);
    console.log(`   Env:    ${process.env.NODE_ENV ?? "development"}`);
});
const shutdown = (signal) => {
    console.log(`\n${signal} received — shutting down...`);
    server.close((err) => {
        if (err) {
            console.error("Error during shutdown:", err);
            process.exit(1);
        }
        process.exit(0);
    });
    setTimeout(() => process.exit(1), 10_000).unref();
};
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("uncaughtException", (err) => {
    console.error("Uncaught exception:", err);
    shutdown("uncaughtException");
});
process.on("unhandledRejection", (reason) => {
    console.error("Unhandled rejection:", reason);
});
//# sourceMappingURL=index.js.map