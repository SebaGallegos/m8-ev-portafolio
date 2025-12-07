# API de Gestión de Perfiles de Usuario

API REST para gestionar perfiles de usuario con autenticación JWT y subida de imágenes.

## Características

- CRUD completo de usuarios
- Autenticación con JWT (JSON Web Tokens)
- Refresh tokens para renovar sesiones
- Subida de imágenes de perfil
- Rutas protegidas con middleware de autenticación
- Cifrado de contraseñas con bcryptjs
- Validación de archivos (tipo y tamaño)

## Requisitos

- Node.js
- npm o yarn

## Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/SebaGallegos/m8-ev-portafolio.git
cd m8-ev-portafolio
```

2. Instalar dependencias:
```bash
npm install
```

3. Configurar variables de entorno:
```bash
cp .env.example .env
```

Editar `.env` con tus valores.

4. Iniciar el servidor:

**Modo desarrollo (con nodemon):**
```bash
npm run dev
```

**Modo producción:**
```bash
npm start
```

El servidor estará disponible en `http://localhost:3000`

## Endpoints

### Autenticación

#### 1. Login
```http
POST /auth/login
Content-Type: application/json

{
  "username": "usuario123",
  "password": "password123"
}
```

**Respuesta exitosa (200):**
```json
{
  "mensaje": "Login exitoso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "usuario": {
    "id": 1,
    "username": "usuario123",
    "nombre": "Juan Pérez",
    "email": "juan@example.com"
  }
}
```

#### 2. Refrescar Token
```http
POST /auth/refresh
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Respuesta exitosa (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### 3. Logout
```http
POST /auth/logout
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Usuarios

#### 1. Crear Usuario
```http
POST /usuarios
Content-Type: application/json

{
  "username": "usuario123",
  "password": "password123",
  "nombre": "Juan Pérez",
  "email": "juan@example.com"
}
```

**Respuesta exitosa (201):**
```json
{
  "mensaje": "Usuario creado exitosamente",
  "usuario": {
    "id": 1,
    "username": "usuario123",
    "nombre": "Juan Pérez",
    "email": "juan@example.com",
    "imagenPerfil": null,
    "createdAt": "2024-12-07T01:49:51.129Z"
  }
}
```

#### 2. Obtener Usuario (Requiere autenticación)
```http
GET /usuarios/:id
Authorization: Bearer <token>
```

**Respuesta exitosa (200):**
```json
{
  "usuario": {
    "id": 1,
    "username": "usuario123",
    "nombre": "Juan Pérez",
    "email": "juan@example.com",
    "imagenPerfil": "/uploads/perfil_1_1234567890.jpg",
    "createdAt": "2024-12-07T01:49:51.129Z"
  }
}
```

#### 3. Actualizar Usuario (Requiere autenticación)
```http
PUT /usuarios/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "nombre": "Juan Carlos Pérez",
  "email": "juancarlos@example.com",
  "password": "newpassword123"
}
```

**Respuesta exitosa (200):**
```json
{
  "mensaje": "Usuario actualizado exitosamente",
  "usuario": {
    "id": 1,
    "username": "usuario123",
    "nombre": "Juan Carlos Pérez",
    "email": "juancarlos@example.com",
    "imagenPerfil": "/uploads/perfil_1_1234567890.jpg",
    "updatedAt": "2024-12-07T02:00:00.000Z"
  }
}
```

#### 4. Eliminar Usuario (Requiere autenticación)
```http
DELETE /usuarios/:id
Authorization: Bearer <token>
```

**Respuesta exitosa (200):**
```json
{
  "mensaje": "Usuario eliminado exitosamente"
}
```

#### 5. Subir Imagen de Perfil (Requiere autenticación)
```http
POST /usuarios/:id/imagen
Authorization: Bearer <token>
Content-Type: multipart/form-data

imagen: [archivo]
```

**Respuesta exitosa (200):**
```json
{
  "mensaje": "Imagen de perfil actualizada exitosamente",
  "usuario": {
    "id": 1,
    "username": "usuario123",
    "nombre": "Juan Pérez",
    "email": "juan@example.com",
    "imagenPerfil": "/uploads/perfil_1_1701912345678.jpg",
    "updatedAt": "2024-12-07T02:05:00.000Z"
  }
}
```

**Restricciones:**
- Tipos permitidos: JPEG, JPG, PNG, GIF
- Tamaño máximo: 5 MB

## Seguridad

### Autenticación JWT

Todas las rutas protegidas requieren un token JWT válido en el encabezado `Authorization`:

```
Authorization: Bearer <tu-token-jwt>
```

### Protección de Contraseñas

Las contraseñas se cifran con `bcryptjs` antes de almacenarse.

### Validación de Archivos

- Solo se permiten imágenes (JPEG, PNG, GIF)
- Tamaño máximo: 5 MB
- Validación de tipo MIME

### Permisos

Los usuarios solo pueden:
- Ver, actualizar y eliminar su propio perfil
- Subir imagen de perfil propia

## Estructura del Proyecto

```
m8-ev-portafolio/
├── config/
│   └── database.js          # Base de datos en memoria
├── controllers/
│   ├── authController.js    # Lógica de autenticación
│   └── userController.js    # Lógica de usuarios
├── middleware/
│   ├── auth.js              # Middleware de autenticación JWT
│   └── validateFile.js      # Validación de archivos
├── routes/
│   ├── auth.js              # Rutas de autenticación
│   └── users.js             # Rutas de usuarios
├── uploads/                 # Carpeta para imágenes
├── .env                     # Variables de entorno (no en git)
├── .env.example             # Ejemplo de variables de entorno
├── .gitignore               # Archivos ignorados por git
├── index.js                 # Archivo principal
├── package.json             # Dependencias
└── README.md                # Documentación
```

## Pruebas con Postman/Insomnia

### Flujo de prueba completo:

1. **Crear un usuario:**
   - POST `/usuarios`
   - Body: username, password, nombre, email

2. **Hacer login:**
   - POST `/auth/login`
   - Body: username, password
   - Guardar el `token` y `refreshToken`

3. **Obtener perfil:**
   - GET `/usuarios/1`
   - Header: `Authorization: Bearer <token>`

4. **Actualizar perfil:**
   - PUT `/usuarios/1`
   - Header: `Authorization: Bearer <token>`
   - Body: campos a actualizar

5. **Subir imagen:**
   - POST `/usuarios/1/imagen`
   - Header: `Authorization: Bearer <token>`
   - Form-data: `imagen` (archivo)

6. **Refrescar token (cuando expire):**
   - POST `/auth/refresh`
   - Body: refreshToken

7. **Logout:**
   - POST `/auth/logout`
   - Body: refreshToken

## Códigos de Estado HTTP

- **200 OK**: Operación exitosa
- **201 Created**: Recurso creado exitosamente
- **400 Bad Request**: Datos inválidos o faltantes
- **401 Unauthorized**: No autenticado o token inválido
- **403 Forbidden**: Sin permisos para la operación
- **404 Not Found**: Recurso no encontrado
- **409 Conflict**: Conflicto (usuario ya existe)
- **500 Internal Server Error**: Error del servidor

## Tecnologías Utilizadas

- **Node.js**: Entorno de ejecución
- **Express**: Framework web
- **JWT (jsonwebtoken)**: Autenticación
- **bcryptjs**: Cifrado de contraseñas
- **express-fileupload**: Subida de archivos
- **dotenv**: Variables de entorno

## Notas

- La base de datos es en memoria, los datos se pierden al reiniciar el servidor
- En producción, se recomienda usar una base de datos persistente (MongoDB, PostgreSQL, etc.)
- Cambiar el `JWT_SECRET` en producción por uno seguro y aleatorio
- Los tokens expiran en 1 hora (configurable en `.env`)
- Los refresh tokens expiran en 7 días (configurable en `.env`)
