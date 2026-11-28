import { Database } from "bun:sqlite";
import { mkdirSync } from "node:fs";

export async function initDatabase() {
	const dataDirectory = `${import.meta.dir}/../data`;

	mkdirSync(dataDirectory, { recursive: true });
	const db = new Database(`${dataDirectory}/expense-tracker.sqlite`);
	const schema = await Bun.file(`${import.meta.dir}/schema.sql`).text();
	db.run(schema);
	return db;
}
