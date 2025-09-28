const { db } = require('../config/database');

class Producto {
  static async getAll() {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM productos ORDER BY id DESC', (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  static async create(nombre, precio, descripcion) {
    return new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO productos (nombre, precio, descripcion) VALUES (?, ?, ?)',
        [nombre, precio, descripcion],
        function(err) {
          if (err) reject(err);
          else {
            db.get('SELECT * FROM productos WHERE id = ?', [this.lastID], (err, row) => {
              if (err) reject(err);
              else resolve(row);
            });
          }
        }
      );
    });
  }

  static async getById(id) {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM productos WHERE id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }
}

module.exports = Producto;