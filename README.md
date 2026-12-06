# Backend - Control de Gastos Personales

API REST con Node.js + Express + MongoDB (Mongoose).

## Ejecutar

```bash
docker compose up -d   # levanta MongoDB en localhost:27017
npm install
npm start              # API en http://localhost:3000
```

Variables opcionales: `PORT`, `MONGO_URL` (por defecto `mongodb://localhost:27017/controlgastos`).

## Endpoints

| Metodo | Ruta                      | Descripcion                       |
|--------|---------------------------|-----------------------------------|
| GET    | /api/movimientos?uid=XXX  | Lista movimientos de un usuario   |
| POST   | /api/movimientos          | Crea un movimiento                |
| PUT    | /api/movimientos/:id      | Actualiza un movimiento           |
| DELETE | /api/movimientos/:id      | Elimina un movimiento             |
| GET    | /api/categorias           | Lista categorias                  |

Antes (PHP): `get_movimientos.php`, `add_movimiento.php`, `update_movimiento.php`, `delete_movimiento.php`.
