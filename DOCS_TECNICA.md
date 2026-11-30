# Documentación Técnica — Performance Tours

## 1. Visión Técnica General

**Performance Tours** es una aplicación web **Full Stack Cliente-Servidor desacoplada** orientada a la consulta de catálogo turístico con precios referenciales en USD y registro estructurado de solicitudes de reserva/cotización sin pagos en línea.

- **Frontend (`/frontend`):** Single Page Application (SPA) en React 18, Vite, Tailwind CSS, React Router y Lucide Icons (`modo claro` por defecto, responsivo `360px`–`1440px`).
- **Backend (`/backend`):** API RESTful modular en Node.js y Express.js con validación Zod, autenticación JWT, hash de contraseñas con `bcryptjs`, cabeceras `helmet` y política `cors` configurable.
- **Persistencia (`/backend/prisma`):** Prisma ORM sobre SQLite (`dev.db`) en desarrollo, con esquema relacional compatible con PostgreSQL para producción.
- **Calidad y Auditoría Agéntica (`/.agent/skills/auditor-performance-tours`):** Skill operativo pre-despliegue que automatiza el control de higiene Git/secretos, cumplimiento de regla de negocio RN-01 (cero pagos en línea), consistencia de `.env.example`, pruebas funcionales del Backend y compilación de producción del Frontend.

---

## 2. Arquitectura del Sistema

```text
+-----------------------------------+
| Navegador (Cliente / Admin)       |
| React 18 + Vite + Tailwind CSS    |
| - Catálogo Público (/)            |
| - Armador "Mi Viaje" (/mi-viaje)  |
| - Panel Admin (/admin)            |
+-----------------+-----------------+
                  | HTTPS / JSON (fetch)
                  | Authorization: Bearer <JWT> (rutas /admin)
                  v
+-----------------------------------+
| API RESTful (Backend Node/Express)|
| - Middlewares: helmet, cors,      |
|   optionalAuth / requireAuth,     |
|   validate (Zod), errorHandler    |
| - Controladores y Modelos         |
+-----------------+-----------------+
                  | Prisma ORM
                  v
+-----------------------------------+
| Base de Datos Relacional          |
| SQLite (dev.db) / PostgreSQL      |
| - users                           |
| - services                        |
| - reservations                    |
| - reservation_items               |
+-----------------------------------+

                  ▲
                  │ Auditoría pre-despliegue
                  │ (secretos, RN-01, env, tests, build)
+-----------------+-----------------+
| Skill: auditor-performance-tours  |
| .agent/skills/.../SKILL.md        |
| + scripts/run_audit.mjs           |
+-----------------------------------+
```

### Organización Modular del Backend (`backend/src/`)

| Capa | Responsabilidad | Archivos |
| :--- | :--- | :--- |
| **Configuración** | Carga/validación de variables de entorno y singleton Prisma | `config/env.js`, `config/prisma.js` |
| **Constantes** | Enumeraciones oficiales (8 categorías, 4 regiones, 4 estados, rol `ADMIN`) | `constants/enums.js` |
| **Utilidades** | Errores operacionales HTTP, firma/verificación JWT y código `PT-YYYY-NNN` | `utils/appError.js`, `utils/jwt.js`, `utils/codeGenerator.js` |
| **Middlewares** | Autenticación Bearer JWT (`requireAuth`, `optionalAuth`), Zod y errores | `middlewares/auth.middleware.js`, `middlewares/validate.middleware.js`, `middlewares/error.middleware.js` |
| **Modelos** | Consultas Prisma, búsqueda normalizada y transacciones `$transaction` | `models/user.model.js`, `models/service.model.js`, `models/reservation.model.js` |
| **Controladores y Rutas** | Contratos REST `/api/health`, `/api/auth`, `/api/services`, `/api/reservations` | `controllers/*.js`, `routes/*.js` |
| **Seeds** | Usuario administrador inicial y 16 servicios semilla (2 por categoría) | `seeds/seed.js`, `seeds/services.data.js` |

---

## 3. Modelo de Datos (`backend/prisma/schema.prisma`)

### Tablas y Campos Principales

1. **`users` (`User`)**
   - `id` (Int, PK autoincremental)
   - `name` (String)
   - `email` (String, `UNIQUE`)
   - `password_hash` (String, hash `bcryptjs`)
   - `role` (String, default `"ADMIN"`)
   - `created_at` (DateTime)
2. **`services` (`Service`)**
   - `id` (Int, PK autoincremental)
   - `title`, `category`, `region`, `destination`, `description`, `includes` (opcional)
   - `price_reference` (Decimal), `is_price_from` (Boolean, default `true`)
   - `image_url` (String)
   - `is_featured` (Boolean, default `false`), `is_active` (Boolean, default `true`)
   - `created_at` (DateTime)
   - Índices en `category`, `region`, `is_active`, `is_featured`
3. **`reservations` (`Reservation`)**
   - `id` (Int, PK autoincremental)
   - `code` (String, `UNIQUE`, formato `PT-YYYY-NNN`)
   - `client_name`, `client_phone`, `client_email` (opcional)
   - `travel_date` (DateTime), `adults` (Int, default `1`), `children` (Int, default `0`), `notes` (opcional)
   - `total_estimated` (Decimal), `status` (String, default `"PENDIENTE"`), `created_at` (DateTime)
   - Índices en `status`, `created_at`
4. **`reservation_items` (`ReservationItem`)**
   - `id` (Int, PK autoincremental)
   - `reservation_id` (FK -> `reservations.id`, `onDelete: Cascade`)
   - `service_id` (FK -> `services.id`, `onDelete: Restrict`)
   - `quantity` (Int, default `1`), `unit_price_ref` (Decimal)

### Enumeraciones Oficiales (`backend/src/constants/enums.js`)

- **`CATEGORIES` (8):** `HOTELES`, `VUELOS`, `CRUCEROS`, `YATES`, `TOURS`, `TRASLADOS`, `ALQUILERES`, `RESTAURANTES`.
- **`REGIONS` (4):** `NACIONAL`, `LATINOAMERICA`, `EUROPA`, `CARIBE`.
- **`RESERVATION_STATUSES` (4):** `PENDIENTE`, `EN_GESTION`, `CONFIRMADA`, `CANCELADA`.

---

## 4. Contratos de API REST (`/api`)

| Método | Endpoint | Autenticación | Descripción y Respuestas |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Pública | Verificación de salud del servicio (`200 OK`) |
| `POST` | `/api/auth/login` | Pública | Autentica admin con email/password y emite JWT (`200`, `401`) |
| `GET` | `/api/auth/me` | Bearer JWT | Retorna perfil autenticado sin `password_hash` (`200`, `401`) |
| `GET` | `/api/services` | Pública / Opcional JWT | Lista servicios activos (`?category=`, `?region=`, `?search=`, `?featured=`). `?includeInactive=true` solo aplica con JWT `ADMIN` (`200`) |
| `GET` | `/api/services/:id` | Pública / Opcional JWT | Detalle del servicio; oculta inactivos al público (`200`, `404`) |
| `POST` | `/api/services` | Bearer JWT | Crea nuevo servicio (`201`, `400`, `401`) |
| `PUT` | `/api/services/:id` | Bearer JWT | Actualiza campos o tarifa de un servicio (`200`, `400`, `401`, `404`) |
| `DELETE` | `/api/services/:id` | Bearer JWT | Elimina físicamente si no tiene reservas; desactiva (`is_active = false`) si tiene ítems asociados (`200`, `401`, `404`) |
| `POST` | `/api/reservations` | Pública | Crea solicitud en `$transaction`, calcula precios en servidor y genera código `PT-YYYY-NNN` (`201`, `400`) |
| `GET` | `/api/reservations` | Bearer JWT | Lista solicitudes recibidas con filtro opcional `?status=` (`200`, `401`) |
| `GET` | `/api/reservations/:id` | Bearer JWT | Detalle de solicitud con ítems y servicios (`200`, `401`, `404`) |
| `PATCH` | `/api/reservations/:id/status` | Bearer JWT | Cambia estado entre `PENDIENTE`, `EN_GESTION`, `CONFIRMADA`, `CANCELADA` (`200`, `400`, `401`, `404`) |

---

## 5. Decisiones Técnicas y Reglas de Cumplimiento

1. **Ausencia de Pasarelas de Pago (RN-01):**
   - No existen integraciones con Stripe, PayPal ni formularios de tarjetas bancarias.
   - Los montos representan precios referenciales en USD; el cierre y pago se coordinan directamente con un asesor (por ejemplo vía WhatsApp).
2. **Cálculo Confiable en Servidor:**
   - Al ejecutar `POST /api/reservations`, `reservation.model.js` ignora cualquier precio enviado por el cliente, consulta `services` verificando `is_active = true`, fija `unit_price_ref` desde BD y suma `total_estimated` dentro de `prisma.$transaction`.
3. **Generación Secuencial de Códigos (`PT-YYYY-NNN`):**
   - `generateReservationCode(tx)` obtiene el último código del año actual dentro de la misma transacción de creación para evitar duplicados.
4. **Visibilidad e Integridad Referencial (RN-03):**
   - Las rutas públicas filtran obligatoriamente `is_active = true`.
   - `ReservationItem` usa `onDelete: Restrict` hacia `Service`; cuando un servicio ya forma parte de alguna solicitud, `DELETE /api/services/:id` lo marca como `is_active = false` conservando intacto el historial de cotizaciones.
5. **Búsqueda Insensible a Mayúsculas y Acentos:**
   - `service.model.js` normaliza Unicode (`NFD`) sobre `title`, `destination` y `description`, garantizando resultados equivalentes en SQLite y PostgreSQL (por ejemplo `cancun` encuentra `Cancún` y `merida` encuentra `Mérida`).
6. **Gestión de Secretos y CORS Dinámico:**
   - `config/env.js` falla rápido al arrancar si falta `DATABASE_URL` o `JWT_SECRET`.
   - `CORS_ORIGIN` acepta múltiples orígenes separados por coma para convivir entre desarrollo local y dominio productivo.
7. **Relación con el Skill `auditor-performance-tours`:**
   - Ubicado en `.agent/skills/auditor-performance-tours/SKILL.md` con script auxiliar `scripts/run_audit.mjs`.
   - Actúa como compuerta automatizada previa a cualquier despliegue validando `.gitignore`, ausencia de secretos, cumplimiento RN-01, completitud de `.env.example`, `npm test` (`backend/tests/api.smoke.test.js`) y `npm run build` (`frontend/`).

---

## 6. Variables de Entorno

### Backend (`backend/.env` — plantilla en `backend/.env.example`)
- `PORT`: puerto HTTP (por defecto `4000`).
- `NODE_ENV`: `development` o `production`.
- `DATABASE_URL`: cadena Prisma (`"file:./dev.db"` en SQLite local o URI PostgreSQL en producción).
- `JWT_SECRET`: clave secreta para firmar/verificar JWT.
- `JWT_EXPIRES_IN`: expiración del token (ej. `"7d"`).
- `CORS_ORIGIN`: orígenes permitidos separados por coma (ej. `"https://tu-frontend.vercel.app"`).
- `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`: usadas únicamente por `src/seeds/seed.js` para crear/actualizar el administrador inicial.

### Frontend (`frontend/.env` — plantilla en `frontend/.env.example`)
- `VITE_API_URL`: URL base de la API REST (ej. `"https://tu-backend.onrender.com/api"`).
- `VITE_AGENCY_WHATSAPP`: número internacional sin `+` (ej. `"584120000000"`) usado en el botón de WhatsApp y pie de página.

---

## 7. Despliegue en la Nube (Producción)

### Preparación Previa Obligatoria
Ejecutar la auditoría del Skill antes de publicar:
1. `node .agent/skills/auditor-performance-tours/scripts/run_audit.mjs`
2. `cd backend && npm test` (o `npm.cmd test` en PowerShell)
3. `cd frontend && npm run build` (o `npm.cmd run build` en PowerShell)

### Opción Recomendada: Render (Backend) + Vercel (Frontend)

1. **Base de Datos y Backend en Render (u otro proveedor Node.js):**
   - Crea una base de datos PostgreSQL gestionada (o disco persistente si usas SQLite) y obtén la `DATABASE_URL`.
   - Si migras a PostgreSQL en producción, actualiza `provider = "postgresql"` en `backend/prisma/schema.prisma` antes de generar la migración productiva.
   - Crea un **Web Service** apuntando a la carpeta `backend/`:
     - **Build Command:** `npm install && npx prisma generate && npx prisma migrate deploy`
     - **Start Command:** `npm start`
   - Configura las variables de entorno (`NODE_ENV=production`, `DATABASE_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CORS_ORIGIN`, `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`).
   - Ejecuta una vez el seed en el shell del servicio: `npm run prisma:seed`.
2. **Frontend en Vercel (o Firebase Hosting):**
   - Importa el repositorio seleccionando `frontend/` como **Root Directory**.
   - **Build Command:** `npm run build` | **Output Directory:** `dist`.
   - Configura `VITE_API_URL=https://<tu-backend>/api` y `VITE_AGENCY_WHATSAPP=<numero>`.
   - El archivo `frontend/vercel.json` ya incluye las reescrituras SPA para que recargar `/admin` o `/mi-viaje` no devuelva `404`.
   - Actualiza `CORS_ORIGIN` en el Backend con la URL final de Vercel.
