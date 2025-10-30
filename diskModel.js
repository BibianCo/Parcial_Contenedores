import db from './dataBase.js';

export function createDisk(disk) {
    const stmt = db.prepare('INSERT INTO disk (title, singer, year, price) VALUES (?, ?, ?, ?)');
    const info = stmt.run(disk.title, disk.singer, disk.year, disk.price);
    return { id: info.lastInsertRowid, ...disk };
  }
  
  export function getAllDisks() {
    return db.prepare('SELECT * FROM disk').all();
  }
  
  export function getDiskById(id) {
    return db.prepare('SELECT * FROM disk WHERE id = ?').get(id);
  }
  
  export function deleteDisk(id) {
    return db.prepare('DELETE FROM disk WHERE id = ?').run(id);
  }
  
  export function findDisksByType(min, max) {
    return db.prepare('SELECT * FROM disk WHERE year BETWEEN ? AND ?').all(min, max);
  }
  
  export function aggregatePrecio(op) {
    const validOps = { sum: 'SUM', count: 'COUNT', avg: 'AVG' };
    const sqlOp = validOps[op];
    if (!sqlOp) throw new Error('Operación no válida');
    return db.prepare(`SELECT ${sqlOp}(price) AS resultado FROM disk`).get().resultado;
  }