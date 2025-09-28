# Servidor Express con PostgreSQL

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. La base de datos SQLite se crea automáticamente

3. Ejecutar el servidor:
```bash
# Desarrollo
npm run dev

# Producción
npm start
```

## Uso de la API

### Autenticación
```bash
POST /auth/login
{
  "username": "admin",
  "password": "password"
}
```

### Productos (requiere token)
```bash
# Obtener todos los productos
GET /productos
Authorization: Bearer <token>

# Crear producto
POST /productos
Authorization: Bearer <token>
{
  "nombre": "Producto ejemplo",
  "precio": 29.99,
  "descripcion": "Descripción del producto"
}
```

El servidor se ejecuta en el puerto 3000 por defecto.