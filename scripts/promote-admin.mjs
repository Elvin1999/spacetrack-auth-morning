import { DatabaseSync } from "node:sqlite";
import path from "node:path";

const email = process.argv[2]?.trim().toLowerCase();

if (!email) {
  throw new Error("Email is required");
}

const db = new DatabaseSync(
  path.join(process.cwd(), "data", "auth.db")
);

const result = db
  .prepare(`
    UPDATE users
    SET role = 'admin'
    WHERE email = ?
  `)
  .run(email);

console.log(
  Number(result.changes) > 0
    ? "User promoted to admin"
    : "User not found"
);

db.close();