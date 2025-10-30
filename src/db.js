import path from "path";
import { fileURLToPath } from "url";
import sqlite3 from "sqlite3";
import { open } from "sqlite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, "../data/celulares.db");

const db = await open({ filename: dbPath, driver: sqlite3.Database });

await db.run(`
  CREATE TABLE IF NOT EXISTS celulares (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    marca TEXT NOT NULL,
    modelo TEXT NOT NULL,
    precio REAL NOT NULL,
    almacenamiento INTEGER NOT NULL
  )
`);

export default db;
