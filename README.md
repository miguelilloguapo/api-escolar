# API Escolar - Node.js + PostgreSQL + Sequelize + JWT

API REST para la gestión de una escuela. Desarrollada para el examen extraordinario de **Desarrollo Web del lado del cliente (Back-end)**.

## Tecnologías

- Node.js + Express
- PostgreSQL
- Sequelize (ORM)
- JSON Web Tokens (JWT) para autenticación
- bcryptjs para encriptar contraseñas

## Modelos (3 tablas)

1. **Usuario** — autenticación y login (`id`, `nombre`, `email`, `password`, `rol`)
2. **Curso** — (`id`, `nombre`, `descripcion`, `creditos`)
3. **Estudiante** — (`id`, `nombre`, `matricula`, `edad`, `cursoId`)

> Relación: un Curso tiene muchos Estudiantes (1:N).

## Instalación

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/TU_USUARIO/api-escolar.git
   cd api-escolar
   ```

2. Instalar dependencias:
   ```bash
   npm install
   ```

3. Crear la base de datos en PostgreSQL:
   ```sql
   CREATE DATABASE escuela_db;
   ```

4. Copiar el archivo `.env.example` a `.env` y configurar tus credenciales:
   ```bash
   cp .env.example .env
   ```

5. Iniciar el servidor:
   ```bash
   npm run dev   # modo desarrollo (nodemon)
   npm start     # modo produccion
   ```

El servidor corre en `http://localhost:3000`.

## Autenticación

Las rutas de Usuarios, Cursos y Estudiantes están **protegidas con JWT**.
Primero hay que registrarse o iniciar sesión para obtener un token, y enviarlo en cada petición:

```
Authorization: Bearer <token>
```

## Endpoints

### Autenticación (públicos)
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/auth/registro` | Crear usuario y obtener token |
| POST | `/api/auth/login` | Iniciar sesión y obtener token |

### Usuarios / Cursos / Estudiantes (protegidos)
Cada recurso tiene el CRUD completo:

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/{recurso}` | Listar todos |
| GET | `/api/{recurso}/:id` | Obtener uno |
| POST | `/api/{recurso}` | Crear |
| PUT | `/api/{recurso}/:id` | Actualizar |
| DELETE | `/api/{recurso}/:id` | Eliminar |

Donde `{recurso}` puede ser `usuarios`, `cursos` o `estudiantes`.

## Ejemplos de uso

**Registro:**
```json
POST /api/auth/registro
{
  "nombre": "Juan Perez",
  "email": "juan@escuela.com",
  "password": "123456",
  "rol": "admin"
}
```

**Login:**
```json
POST /api/auth/login
{
  "email": "juan@escuela.com",
  "password": "123456"
}
```

**Crear curso (con token):**
```json
POST /api/cursos
Authorization: Bearer <token>
{
  "nombre": "Matemáticas",
  "descripcion": "Álgebra y cálculo",
  "creditos": 8
}
```

**Crear estudiante (con token):**
```json
POST /api/estudiantes
Authorization: Bearer <token>
{
  "nombre": "Ana López",
  "matricula": "A001",
  "edad": 18,
  "cursoId": 1
}
```
