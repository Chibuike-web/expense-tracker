import { initDatabase } from "@expensetracker/db";
import { startApi } from "./app";

const db = await initDatabase();
const server = startApi(db);

console.log(`Bun API running at ${server.url}`);
