process.env.PORT ??= process.env.WEB_PORT || "4322";
process.env.HOST ??= "127.0.0.1";
await import("../../dist/server/entry.mjs");
