# Configuración de PostgreSQL

## Instalación en Windows

1. **Descargar PostgreSQL**:
   - Ir a https://www.postgresql.org/download/windows/
   - Descargar el instalador oficial
   - Ejecutar como administrador

2. **Durante la instalación**:
   - Puerto: 5432 (por defecto)
   - Contraseña del superusuario: recordar esta contraseña
   - Instalar pgAdmin (recomendado)

3. **Crear base de datos**:
```sql
-- Conectar como postgres
CREATE DATABASE productos_db;
```

## Configuración del proyecto

1. **Instalar dependencia PostgreSQL**:
```bash
npm uninstall sqlite3
npm install pg
```

2. **Actualizar .env**:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=tu_contraseña_aqui
DB_NAME=productos_db
JWT_SECRET=tu_clave_secreta_muy_segura_aqui
PORT=3000
```

3. **Restaurar configuración PostgreSQL**:
   - Reemplazar el contenido de `src/config/database.js`
   - Reemplazar el contenido de `src/models/Producto.js`

## Archivos a modificar

### src/config/database.js
```javascript
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

const initDB = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS productos (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(255) NOT NULL,
        precio DECIMAL(10,2) NOT NULL,
        descripcion TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('Base de datos inicializada correctamente');
  } catch (error) {
    console.error('Error al inicializar la base de datos:', error);
  }
};

module.exports = { pool, initDB };
```

### src/models/Producto.js
```javascript
const { pool } = require('../config/database');

class Producto {
  static async getAll() {
    const result = await pool.query('SELECT * FROM productos ORDER BY id DESC');
    return result.rows;
  }

  static async create(nombre, precio, descripcion) {
    const result = await pool.query(
      'INSERT INTO productos (nombre, precio, descripcion) VALUES ($1, $2, $3) RETURNING *',
      [nombre, precio, descripcion]
    );
    return result.rows[0];
  }

  static async getById(id) {
    const result = await pool.query('SELECT * FROM productos WHERE id = $1', [id]);
    return result.rows[0];
  }
}

module.exports = Producto;
```

## Verificar conexión

```bash
npm start
```

Si aparece "Base de datos inicializada correctamente", PostgreSQL está funcionando.