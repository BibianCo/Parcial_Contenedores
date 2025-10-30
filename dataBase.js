import Database from 'better-sqlite3';
import path from 'path';

const dbFile = path.resolve('data.db');
const db = new Database(dbFile);

db.prepare('CREATE TABLE IF NOT EXISTS disk (id INTEGER PRIMARY KEY AUTOINCREMENT, title VARCHAR(100), singer VARCHAR(100), year INTEGER, price REAL)').run();

export default db;
