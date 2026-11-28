import { initDatabase } from "@expensetracker/db";
import { createHonoApp } from "./app";

const db = await initDatabase();
const app = createHonoApp(db);

const server = Bun.serve({
	port: 7000,
	fetch: app.fetch,
});

console.log(`Hono API running at ${server.url}`);
