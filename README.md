# Parcial ADSO · API REST de productos

API en Node.js y Express. MySQL guarda usuarios, roles y estados. SQLite guarda productos. Para acceder al catálogo se necesita un JWT válido durante 60 segundos.

## Instalación

Requiere Node.js 24 o superior, MySQL 8 y Postman. En XAMPP puedes usar phpMyAdmin con el servidor MariaDB incluido.

**Terminal 1** · En la carpeta del proyecto, instala las dependencias y crea tu configuración local.

```powershell
npm ci
Copy-Item .env.example .env
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Importa `database/mysql.sql` en phpMyAdmin con una cuenta administradora. El archivo crea la base `parcial_api_rest` y carga los roles y estados. En la pestaña **SQL**, crea la cuenta de la aplicación. Sustituye el texto de ejemplo por una contraseña propia y guárdala en `MYSQL_PASSWORD`.

```sql
CREATE USER 'parcial_api'@'127.0.0.1' IDENTIFIED BY 'REEMPLAZA_ESTA_CONTRASEÑA';
GRANT SELECT, INSERT ON parcial_api_rest.* TO 'parcial_api'@'127.0.0.1';
```

Completa `JWT_SECRET` con el valor generado y elige una `DEMO_PASSWORD` de al menos 12 caracteres y como máximo 72 bytes. Puedes cambiar `DEMO_EMAIL`. Confirma el puerto en `MYSQL_PORT` si MySQL usa uno distinto de 3306.

```powershell
npm run db:seed
npm start
```

El primer comando registra el usuario de prueba como activo y almacena su contraseña con bcrypt. Al iniciar el servidor se crea `data/products.sqlite` si hace falta. La API escucha en `http://127.0.0.1:3000`. Si cambias `PORT`, cambia también `baseUrl` en Postman.

## Rutas

| Método | Ruta | Resultado esperado |
|---|---|---|
| GET | `/api/health` | 200 · Servidor en funcionamiento |
| POST | `/api/auth/login` | 200 · JWT y rol |
| POST | `/api/products` | 201 · Producto creado |
| GET | `/api/products` | 200 · Lista de productos |
| GET | `/api/products/:id` | 200 · Producto consultado |
| PUT | `/api/products/:id` | 200 · Producto actualizado |
| DELETE | `/api/products/:id` | 204 · Producto eliminado |

El login recibe `correo` y `password`. Crear o actualizar un producto requiere `nombre`, `precio` y `stock`. El precio se envía como número de hasta dos decimales y se almacena como centavos enteros en SQLite. El stock debe ser un entero no negativo.

| Código | Cuándo se devuelve |
|---|---|
| 400 | Cuerpo o ID no válido |
| 401 | Credenciales incorrectas o JWT ausente, inválido o vencido |
| 403 | Credenciales correctas de un usuario inactivo |
| 404 | Producto o ruta inexistente |
| 413 | Cuerpo superior al límite de 16 KB |
| 500 | Error interno |

## Prueba en Postman

1. Importa `postman/Parcial_API_REST.postman_collection.json`. En las variables de la colección, usa los valores de `DEMO_EMAIL` y `DEMO_PASSWORD` en `correo` y `password`. Mantén la contraseña como valor local.
2. En **01 Autenticación**, envía **01 Login**. Debe devolver `200` y `expiresIn: 60`. La colección guarda el token y lo envía como **Bearer Token** en las solicitudes protegidas.
3. Ejecuta la carpeta **02 Productos** antes del vencimiento. Los resultados esperados son `201, 200, 200, 200, 204, 404`. Si transcurrieron los 60 segundos durante la preparación, vuelve a hacer login antes de iniciar la carpeta.
4. Envía un nuevo **Login**, abre **03 Casos de autenticación** y espera 65 segundos desde el login. Envía **03 Listar con token vencido después de 65 segundos**. Debe responder `401` con `{"mensaje":"Token expirado"}`.
5. En esa misma carpeta, las solicitudes **01 Listar sin token** y **02 Listar con token inválido** comprueban sus respectivos `401`. Borra los valores locales de contraseña y token antes de compartir una exportación o una captura que los muestre.

### Resultados para la entrega

| Prueba en Postman | Evidencia esperada |
|---|---|
| Login correcto | `200`, `expiresIn: 60` y un JWT |
| Login con usuario inexistente | `401`, mensaje `Credenciales incorrectas` |
| Carpeta **02 Productos** con JWT vigente | `201, 200, 200, 200, 204, 404` en ese orden |
| Consulta con el mismo JWT después de 65 segundos | `401`, mensaje `Token expirado` |

## Sustentación

1. Muestra los commits con `git log --oneline --reverse`. Explica cómo `server.js` inicia la API y `src/app.js` conecta las rutas con Express.
2. Abre `auth.controller.js` y `users.model.js`. El modelo consulta MySQL y une las tablas `users`, `roles` y `status`. El controlador compara la contraseña con su hash, revisa el estado y firma el JWT con la vigencia de 60 segundos.
3. Muestra `autenticar.js` y `products.model.js`. El middleware valida el JWT antes del controlador. El rol queda dentro del JWT. El enunciado concede acceso al catálogo a cualquier usuario que tenga un JWT válido. El modelo realiza el CRUD en SQLite con parámetros enlazados.
4. Demuestra el flujo en Postman. Inicia sesión, completa el CRUD, inicia sesión otra vez y espera 65 segundos. Durante la espera puedes explicar la separación entre MySQL y SQLite. Envía la consulta de vencimiento y muestra el `401`.
