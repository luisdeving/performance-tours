# Plan de Implementación — Performance Tours (`IMPLEMENTATION_PLAN.md`)

> **Metodología:** Spec-Driven Development (SDD)  
> **Documentos fuente analizados:**
> - `PROJECT_SPEC.md`
> - `docs/planificacion/01_IDEA_NEGOCIO.md` (Idea de Negocio)
> - `docs/planificacion/02_PRD.md` (PRD)
> - `docs/planificacion/03_TRD.md` (TRD)
> - `docs/planificacion/04_MODELO_DATOS.md` (Modelo de Datos)
> - `docs/planificacion/05_ROADMAP.md` (Roadmap)

---

## 0. Decisiones Arquitectónicas y Reglas de Cumplimiento (Guardrails)

1. **Arquitectura desacoplada Cliente-Servidor:**
   - **Backend (`/backend`):** API RESTful en **Node.js + Express.js** con estructura modular (`routes`, `controllers`, `middlewares`, `models`, `seeds`).
   - **Persistencia:** **SQLite** mediante **Prisma ORM** en desarrollo, diseñado con tipos y esquema compatibles con **PostgreSQL** para migración directa en producción.
   - **Frontend (`/frontend`):** SPA en **React 18 + Vite + Tailwind CSS + Lucide Icons + React Router**, tema claro (*light mode*) por defecto, responsivo de `360px` a `1440px`.
2. **Cero Pagos en Línea (RN-01):** Queda estrictamente prohibido implementar pasarelas de pago (Stripe, PayPal, etc.) o formularios de tarjetas bancarias. Todos los montos mostrados son **precios referenciales en USD** sujetos a confirmación humana.
3. **Seguridad y Secretos:** Cero contraseñas, tokens o claves reales embebidas en código fuente. Toda configuración sensible (`JWT_SECRET`, `DATABASE_URL`, credenciales iniciales de administrador para `seed`, `VITE_AGENCY_WHATSAPP`, `CORS_ORIGIN`) se gestionará vía `.env` (ignorado en `.gitignore`) y se documentará con valores de ejemplo en `.env.example`.
4. **Cálculo confiable en Backend:** Al crear una solicitud (`POST /api/reservations`), el servidor consultará los precios referenciales vigentes en la tabla `services` para calcular `unit_price_ref` y `total_estimated`, evitando manipulación de montos desde el cliente.
5. **Visibilidad e Integridad Referencial (RN-03):** Los endpoints públicos de lectura de catálogo retornan únicamente registros con `is_active = true`. La eliminación en catálogo (`DELETE /api/services/:id`) aplicará desactivación lógica (`is_active = false`) si el servicio posee líneas asociadas en `reservation_items`, preservando el historial de cotizaciones.

---

## 1. Estructura Exacta de Carpetas y Archivos

```text
Performace-tours/
├── .gitignore
├── .env.example
├── README.md                              # (Actualizado/completado en fase de documentación)
├── PROJECT_SPEC.md
├── docs/
│   ├── IMPLEMENTATION_PLAN.md             # Este documento
│   └── planificacion/
│       ├── 01_IDEA_NEGOCIO.md
│       ├── 02_PRD.md
│       ├── 03_TRD.md
│       ├── 04_MODELO_DATOS.md
│       └── 05_ROADMAP.md
├── .agent/
│   └── skills/                            # Reservado para Hito 4 (auditor-performance-tours)
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── prisma/
│   │   ├── schema.prisma                  # Modelos User, Service, Reservation, ReservationItem
│   │   └── migrations/                    # Migraciones generadas por Prisma
│   ├── src/
│   │   ├── app.js                         # Configuración de Express, CORS, Helmet, JSON y rutas
│   │   ├── server.js                      # Arranque del servidor HTTP y manejo de cierre limpio
│   │   ├── config/
│   │   │   ├── env.js                     # Carga y validación de variables de entorno
│   │   │   └── prisma.js                  # Instancia singleton de PrismaClient
│   │   ├── constants/
│   │   │   └── enums.js                   # Categorías (8), Regiones (4), Estados de reserva (4), Roles
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.js         # Verificación Bearer JWT (obligatoria y opcional)
│   │   │   ├── error.middleware.js        # Manejador centralizado de errores y 404
│   │   │   └── validate.middleware.js     # Validación y sanitización de payloads y query params
│   │   ├── models/
│   │   │   ├── user.model.js              # Consultas Prisma para tabla users
│   │   │   ├── service.model.js           # Consultas y filtros Prisma para tabla services
│   │   │   └── reservation.model.js       # Transacciones Prisma para reservations + reservation_items
│   │   ├── controllers/
│   │   │   ├── auth.controller.js         # login, me
│   │   │   ├── service.controller.js      # list, getById, create, update, remove
│   │   │   └── reservation.controller.js  # create, list, getById, updateStatus
│   │   ├── routes/
│   │   │   ├── index.js                   # Agregador /api + GET /api/health
│   │   │   ├── auth.routes.js             # /api/auth/*
│   │   │   ├── service.routes.js          # /api/services/*
│   │   │   └── reservation.routes.js      # /api/reservations/*
│   │   ├── utils/
│   │   │   ├── appError.js                # Clase AppError con statusCode y detalles
│   │   │   ├── codeGenerator.js           # Generador de código único PT-YYYY-NNN
│   │   │   └── jwt.js                     # Firma y verificación de tokens JWT
│   │   └── seeds/
│   │       ├── seed.js                    # Script ejecutable idempotente (admin + 16+ servicios)
│   │       └── services.data.js           # Datos realistas de las 8 categorías con URLs Unsplash
│   └── tests/
│       └── api.smoke.test.js              # Pruebas funcionales automatizadas de endpoints REST
└── frontend/
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js
    ├── vite.config.js
    └── src/
        ├── main.jsx                       # Punto de entrada React
        ├── App.jsx                        # Configuración de rutas públicas y protegidas (/admin)
        ├── index.css                      # Directivas Tailwind y estilos base modo claro
        ├── config/
        │   └── constants.js               # Etiquetas e íconos de las 8 categorías, regiones y estados
        ├── context/
        │   ├── AuthContext.jsx            # Estado de sesión administrativa JWT y persistencia segura
        │   └── TripContext.jsx            # Estado del armador "Mi Viaje" (localStorage + totales)
        ├── services/
        │   ├── apiClient.js               # Cliente fetch con baseURL, Bearer token y manejo de errores
        │   ├── authService.js             # login, getMe
        │   ├── catalogService.js          # getServices, getServiceById, create, update, delete
        │   └── reservationService.js      # createReservation, getReservations, getById, updateStatus
        ├── utils/
        │   ├── formatters.js              # Formato USD ("Desde $X USD"), fechas y códigos
        │   └── whatsapp.js                # Constructor de URL https://wa.me/... con mensaje formateado
        ├── components/
        │   ├── layout/
        │   │   ├── Navbar.jsx             # Barra superior pública + contador "Mi Viaje" + enlace Admin
        │   │   ├── Footer.jsx             # Pie de página institucional con aviso de precios referenciales
        │   │   └── AdminLayout.jsx        # Navegación del panel administrativo y botón cerrar sesión
        │   ├── common/
        │   │   ├── ProtectedRoute.jsx     # Guardia de rutas /admin basada en AuthContext
        │   │   ├── StatusBadge.jsx        # Insignia visual para PENDIENTE/EN_GESTION/CONFIRMADA/CANCELADA
        │   │   ├── LoadingState.jsx       # Indicadores de carga y estados vacíos
        │   │   └── ErrorBanner.jsx        # Mensajes de error amigables
        │   ├── catalog/
        │   │   ├── HeroSection.jsx        # Portada principal con buscador rápido y propuesta de valor
        │   │   ├── CategoryTabs.jsx       # Selector de las 8 categorías turísticas
        │   │   ├── FilterBar.jsx          # Filtros combinados por región y texto
        │   │   ├── ServiceCard.jsx        # Tarjeta de servicio con imagen, precio ref. y botón agregar
        │   │   └── ServiceDetailModal.jsx # Ficha técnica completa (HU-02) y botón "Agregar a mi solicitud"
        │   ├── trip/
        │   │   ├── TripDrawer.jsx         # Panel lateral / resumen interactivo de "Mi Viaje"
        │   │   ├── TripItemRow.jsx        # Fila de ítem con control de cantidad (+/-) y eliminar
        │   │   ├── ReservationForm.jsx    # Formulario de contacto y fecha tentativa (sin pagos)
        │   │   └── ReservationSuccess.jsx # Confirmación con código PT-YYYY-NNN + botón WhatsApp
        │   └── admin/
        │       ├── ServiceFormModal.jsx   # Formulario crear/editar servicio en catálogo
        │       ├── ServicesTable.jsx      # Tabla CRUD de servicios con estado activo/pausado
        │       ├── ReservationsTable.jsx  # Tabla de solicitudes recibidas con filtro por estado
        │       └── ReservationDetailModal.jsx # Detalle de ítems solicitados y selector de estado
        └── pages/
            ├── HomePage.jsx               # Catálogo público principal, destacados, filtros y modal detalle
            ├── TripCheckoutPage.jsx       # Vista dedicada/resumen completo de "Mi Viaje" y formulario
            ├── AdminLoginPage.jsx         # Inicio de sesión administrativo (/admin/login)
            └── AdminDashboardPage.jsx     # Panel /admin con pestañas Catálogo y Solicitudes
```

---

## 2. Desglose de Tareas Atómicas por Fases

### Fase A: Inicialización, Base de Datos y Datos Semilla (`Seed`)

**Objetivo:** Establecer la base del repositorio, las variables de entorno, el esquema relacional en SQLite con Prisma ORM y un conjunto de datos semilla realistas que cubran el 100% de las 8 categorías turísticas y la cuenta de administradora.

| ID | Tarea Atómica | Archivos Involucrados | Criterio de Completitud |
| :--- | :--- | :--- | :--- |
| **A.1** | Crear `.gitignore` raíz y `.env.example` raíz/backend/frontend (sin credenciales reales). | `.gitignore`, `.env.example`, `backend/.env.example`, `frontend/.env.example` | `.env`, `node_modules/`, `dist/`, `*.db`, `*.sqlite` ignorados; plantillas con `PORT`, `DATABASE_URL`, `JWT_SECRET`, `ADMIN_*`, `VITE_API_URL`, `VITE_AGENCY_WHATSAPP`. |
| **A.2** | Inicializar `backend/package.json` con dependencias de producción (`express`, `cors`, `helmet`, `dotenv`, `bcryptjs`, `jsonwebtoken`, `@prisma/client`, `zod`) y desarrollo (`prisma`, `nodemon`). | `backend/package.json` | Scripts `dev`, `start`, `prisma:migrate`, `prisma:seed`, `test` configurados. |
| **A.3** | Definir el esquema relacional completo en `backend/prisma/schema.prisma` para SQLite (`users`, `services`, `reservations`, `reservation_items`) respetando nombres de columnas, tipos, unicidad (`email`, `code`) y llaves foráneas. | `backend/prisma/schema.prisma` | Tablas mapeadas con `@@map`, índices en `category`, `region`, `is_active`, `status`, y relaciones `Reservation -> ReservationItem -> Service`. |
| **A.4** | Crear archivo de constantes `backend/src/constants/enums.js` con los valores exactos de categorías, regiones, estados de reserva y rol `ADMIN`. | `backend/src/constants/enums.js` | Exporta `CATEGORIES` (8), `REGIONS` (4), `RESERVATION_STATUSES` (4) y `ROLES`. |
| **A.5** | Ejecutar la primera migración de Prisma para materializar `dev.db` y generar el cliente Prisma. | `backend/prisma/migrations/*` | Base de datos SQLite creada sin errores con las 4 tablas. |
| **A.6** | Diseñar `backend/src/seeds/services.data.js` con al menos **16 servicios realistas (2 por cada una de las 8 categorías)** cubriendo regiones `NACIONAL` (Venezuela: Los Roques, Margarita, Canaima, Mérida), `LATINOAMERICA` (Cartagena, Cancún, Buenos Aires, Punta Cana), `CARIBE` y `EUROPA` (Madrid, París, Roma), todos con URLs de fotografías válidas de **Unsplash** y precios referenciales en USD. | `backend/src/seeds/services.data.js` | Mínimo 2 registros por categoría (`HOTELES`, `VUELOS`, `CRUCEROS`, `YATES`, `TOURS`, `TRASLADOS`, `ALQUILERES`, `RESTAURANTES`), campos `includes`, `description`, `price_reference`, `is_price_from`, `is_featured` completos. |
| **A.7** | Implementar `backend/src/seeds/seed.js` idempotente que cree o actualice el usuario administrador (leyendo `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME` de `.env` con hash `bcryptjs`) e inserte los servicios semilla si el catálogo está vacío (o mediante *upsert* controlado). | `backend/src/seeds/seed.js` | Ejecutar `npm run prisma:seed` dos veces no duplica registros y deja 1 admin + ≥16 servicios activos. |

---

### Fase B: Desarrollo del Backend (API REST, Autenticación, Validaciones y Errores)

**Objetivo:** Construir el servidor modular Express.js cumpliendo al 100% los contratos de API REST del TRD y la Especificación Maestra, con validación estricta de entradas, autenticación JWT y manejo uniforme de errores.

| ID | Tarea Atómica | Archivos Involucrados | Criterio de Completitud |
| :--- | :--- | :--- | :--- |
| **B.1** | Implementar configuración centralizada de entorno (`env.js`) y singleton de Prisma (`prisma.js`). | `backend/src/config/env.js`, `backend/src/config/prisma.js` | Falla rápido si falta `JWT_SECRET` o `DATABASE_URL` al iniciar. |
| **B.2** | Implementar utilidades: `AppError` (errores operacionales HTTP), `jwt.js` (sign/verify) y `codeGenerator.js` (formato `PT-YYYY-NNN` secuencial seguro). | `backend/src/utils/appError.js`, `backend/src/utils/jwt.js`, `backend/src/utils/codeGenerator.js` | Códigos únicos generados sin colisiones (ej. `PT-2026-001`). |
| **B.3** | Implementar middlewares: `auth.middleware.js` (`requireAuth` estricto con `401`, y `optionalAuth` para distinguir si quien consulta `/api/services` es administradora), `validate.middleware.js` (esquemas `zod` por endpoint) y `error.middleware.js` (404 + formato JSON uniforme `{ success: false, message, details }`). | `backend/src/middlewares/auth.middleware.js`, `backend/src/middlewares/validate.middleware.js`, `backend/src/middlewares/error.middleware.js` | Respuestas `400`, `401`, `404`, `500` consistentes; nunca expone *stack traces* en producción. |
| **B.4** | Implementar capa de acceso a datos (`models/`): `user.model.js`, `service.model.js` (filtros `category`, `region`, `search`, `featured`, `is_active`) y `reservation.model.js` (creación transaccional `$transaction` de `reservations` + `reservation_items`). | `backend/src/models/user.model.js`, `backend/src/models/service.model.js`, `backend/src/models/reservation.model.js` | Búsqueda insensible a mayúsculas en título/destino/descripción; transacción atómica al crear reserva. |
| **B.5** | Implementar módulo de Autenticación (`/api/auth`): `POST /api/auth/login` (valida email/password con `bcryptjs.compare`, emite JWT) y `GET /api/auth/me` (retorna perfil sin `password_hash`). | `backend/src/controllers/auth.controller.js`, `backend/src/routes/auth.routes.js` | Credenciales inválidas devuelven `401`; token válido devuelve datos de usuario `ADMIN`. |
| **B.6** | Implementar módulo de Catálogo (`/api/services`): `GET /api/services` (público solo activos; admin autenticado puede incluir inactivos con `?includeInactive=true`), `GET /api/services/:id`, `POST /api/services` (`201`), `PUT /api/services/:id` (`200`) y `DELETE /api/services/:id` (soft-delete si tiene reservas asociadas, `200`). | `backend/src/controllers/service.controller.js`, `backend/src/routes/service.routes.js` | Cumple RN-03, RF-01 y HU-06; valida enums de `category` y `region`, `price_reference > 0` y URL válida en `image_url`. |
| **B.7** | Implementar módulo de Solicitudes (`/api/reservations`): `POST /api/reservations` (público, valida `client_name`, `client_phone`, `travel_date`, `items.length >= 1`, verifica existencia y estado activo de cada `service_id`, calcula `unit_price_ref` y `total_estimated` en servidor, retorna `201` con `code`), `GET /api/reservations` (protegido, `?status=`), `GET /api/reservations/:id` (protegido, incluye ítems y servicio) y `PATCH /api/reservations/:id/status` (protegido). | `backend/src/controllers/reservation.controller.js`, `backend/src/routes/reservation.routes.js` | Cumple RN-01, RN-02, RF-03 y HU-07; rechaza carritos vacíos o `service_id` inactivos con `400`. |
| **B.8** | Ensamblar `app.js` (CORS configurable, `helmet`, `express.json`, rutas `/api` + `GET /api/health`) y `server.js`. | `backend/src/app.js`, `backend/src/server.js`, `backend/src/routes/index.js` | Servidor escuchando en `PORT`, `/api/health` responde `200 OK`. |

---

### Fase C: Desarrollo del Frontend (Catálogo Público, "Mi Viaje", WhatsApp y Panel Admin)

**Objetivo:** Desarrollar una SPA moderna, rápida y responsiva en modo claro por defecto (React 18 + Vite + Tailwind CSS + Lucide Icons) conectada al Backend real, cubriendo los Flujos A y B del PRD.

| ID | Tarea Atómica | Archivos Involucrados | Criterio de Completitud |
| :--- | :--- | :--- | :--- |
| **C.1** | Inicializar proyecto Vite + React 18 + Tailwind CSS + `lucide-react` + `react-router-dom` y configurar paleta clara turística profesional (blanco/gris suave, azul marino/turquesa como acento principal, ámbar para destacados). | `frontend/package.json`, `frontend/tailwind.config.js`, `frontend/postcss.config.js`, `frontend/index.html`, `frontend/src/index.css` | Compila sin advertencias; viewport `360px`–`1440px` sin desbordamiento horizontal. |
| **C.2** | Crear capa de servicios HTTP (`apiClient.js`, `authService.js`, `catalogService.js`, `reservationService.js`), constantes (`constants.js`) y utilidades (`formatters.js` para `"Desde $X USD"` y `whatsapp.js` usando `VITE_AGENCY_WHATSAPP`). | `frontend/src/services/*`, `frontend/src/config/constants.js`, `frontend/src/utils/*` | Todos los llamados leen `VITE_API_URL`; el mensaje de WhatsApp incluye código `PT-YYYY-NNN`, nombre, fecha, pasajeros, ítems y total referencial. |
| **C.3** | Implementar contextos globales: `TripContext.jsx` (persistencia en `localStorage`, agregar ítem, incrementar/decrementar cantidad, eliminar ítem, limpiar lista, calcular `totalEstimated`) y `AuthContext.jsx` (login, verificación automática con `/api/auth/me`, logout). | `frontend/src/context/TripContext.jsx`, `frontend/src/context/AuthContext.jsx` | El carrito "Mi Viaje" sobrevive recargas de página; la sesión admin valida el token contra el backend al cargar. |
| **C.4** | Construir componentes de layout (`Navbar.jsx`, `Footer.jsx`, `AdminLayout.jsx`) y utilitarios (`ProtectedRoute.jsx`, `StatusBadge.jsx`, `LoadingState.jsx`, `ErrorBanner.jsx`). | `frontend/src/components/layout/*`, `frontend/src/components/common/*` | `Navbar` muestra badge numérico de "Mi Viaje" y acceso discreto al panel `/admin`; `Footer` aclara que los precios son referenciales sin pagos en línea. |
| **C.5** | Construir vista pública de Catálogo (`HomePage.jsx`, `HeroSection.jsx`, `CategoryTabs.jsx`, `FilterBar.jsx`, `ServiceCard.jsx`, `ServiceDetailModal.jsx`): pestañas para las **8 categorías** + "Todos", filtro por región (`NACIONAL`, `LATINOAMERICA`, `EUROPA`, `CARIBE`), barra de búsqueda con *debounce*, tarjetas con insignia de región/destacado y modal con detalle técnico (`includes`, `description`, `"Desde $X USD"`) y botón `"Agregar a mi solicitud"`. | `frontend/src/pages/HomePage.jsx`, `frontend/src/components/catalog/*` | Cumple HU-01, HU-02 y RF-01; muestra exclusivamente servicios activos devueltos por `GET /api/services`. |
| **C.6** | Construir armador "Mi Viaje" y flujo de solicitud sin pagos (`TripDrawer.jsx`, `TripItemRow.jsx`, `TripCheckoutPage.jsx`, `ReservationForm.jsx`, `ReservationSuccess.jsx`): edición de cantidades, eliminación de ítems, visualización de subtotal referencial, formulario (`client_name`, `client_phone`, `client_email`, `travel_date`, `adults`, `children`, `notes`), envío a `POST /api/reservations`, pantalla de éxito con código único y botón directo **"Enviar resumen por WhatsApp"**. | `frontend/src/components/trip/*`, `frontend/src/pages/TripCheckoutPage.jsx` | Cumple HU-03, HU-04, RF-02, RF-03, RN-01 y RN-02; cero campos de tarjeta o pago. |
| **C.7** | Construir módulo administrativo protegido (`/admin/login` y `/admin`): `AdminLoginPage.jsx` y `AdminDashboardPage.jsx` con dos pestañas: (1) **Gestión de Catálogo** (`ServicesTable.jsx` + `ServiceFormModal.jsx` para crear, editar, pausar/activar y eliminar servicios en cualquiera de las 8 categorías) y (2) **Gestión de Solicitudes** (`ReservationsTable.jsx` con filtro por estado + `ReservationDetailModal.jsx` para ver ítems/notas y cambiar estado entre `PENDIENTE`, `EN_GESTION`, `CONFIRMADA`, `CANCELADA`). | `frontend/src/pages/AdminLoginPage.jsx`, `frontend/src/pages/AdminDashboardPage.jsx`, `frontend/src/components/admin/*` | Cumple HU-05, HU-06, HU-07 y RF-04; redirige a `/admin/login` si no hay token válido. |
| **C.8** | Configurar `App.jsx` con enrutamiento limpio (`/`, `/mi-viaje`, `/admin/login`, `/admin`) y fallback `404`. | `frontend/src/App.jsx`, `frontend/src/main.jsx` | Navegación fluida sin recargas de página. |

---

### Fase D: Pruebas Funcionales, Configuración de Entorno y Preparación para Despliegue

**Objetivo:** Verificar el flujo completo extremo a extremo (E2E), consolidar la higiene de repositorio (`.gitignore`, `.env.example`), dejar listas las configuraciones de build/producción y documentar los pasos hacia los Hitos 4 y 5 del Roadmap.

| ID | Tarea Atómica | Archivos Involucrados | Criterio de Completitud |
| :--- | :--- | :--- | :--- |
| **D.1** | Escribir suite de pruebas funcionales del Backend (`backend/tests/api.smoke.test.js`) usando el test runner nativo de Node (`node:test`) o Supertest/fetch contra servidor de prueba, validando: healthcheck, login válido/inválido, filtros de `/api/services` por las 8 categorías y regiones, bloqueo `401` sin JWT en rutas protegidas, creación de reserva (`201` + cálculo server-side + código único), rechazo de reserva vacía (`400`) y actualización de estado. | `backend/tests/api.smoke.test.js` | 100% de los casos críticos de API ejecutados y aprobados sin mocks relajados. |
| **D.2** | Auditar `.env.example` (raíz, `backend/`, `frontend/`) y `.gitignore` para garantizar que no exista ningún secreto versionado, token real ni base de datos `.db` rastreada por Git. | `.gitignore`, `.env.example`, `backend/.env.example`, `frontend/.env.example` | Todas las variables documentadas coinciden con las consumidas en `env.js` y `import.meta.env`. |
| **D.3** | Verificar build de producción del Frontend (`npm run build`) y compatibilidad del Backend para despliegue en la nube (Render / Cloud Run + Vercel / Firebase Hosting): configurar `CORS_ORIGIN` dinámico, script `start` en `backend/package.json` y `vercel.json` / rewrites SPA si aplica para rutas `/admin`. | `backend/package.json`, `frontend/vite.config.js`, `frontend/vercel.json` (opcional si se despliega en Vercel) | `npm run build` genera `frontend/dist/` sin errores; rutas SPA resuelven correctamente al recargar `/admin`. |
| **D.4** | Documentar en `README.md` (con credenciales seed de desarrollo, comandos de instalación, migración, seed y pruebas) y dejar preparada la ruta hacia **Hito 4** (`.agent/skills/auditor-performance-tours/SKILL.md`) y **Hito 5** (`DOCS_TECNICA.md`, `MANUAL_USUARIO.md` y despliegue público). | `README.md` | Cualquier desarrollador puede levantar el entorno local desde cero siguiendo el `README.md` en menos de 5 minutos. |

---

## 3. Estrategia de Verificación por Fase

| Fase | Qué se verifica | Cómo se verifica (Comandos / Evidencia) | Criterio de Aprobación |
| :--- | :--- | :--- | :--- |
| **Fase A** *(BD y Seeds)* | Integridad del esquema SQLite/Prisma, migración limpia, usuario admin y ≥16 servicios (2 por cada una de las 8 categorías) con imágenes Unsplash válidas. | 1. `npx prisma validate` y `npx prisma migrate dev`.<br>2. `npm run prisma:seed` (ejecutado 2 veces para probar idempotencia).<br>3. Consulta de conteo agrupado por `category` y verificación de `users` vía script o `prisma studio`. | Cero errores de esquema; exactamente 8 categorías pobladas (≥2 servicios cada una) y 1 usuario `ADMIN` con contraseña hasheada. |
| **Fase B** *(Backend API)* | Todos los contratos REST del TRD, seguridad RBAC (JWT), validaciones de entrada (`400`/`401`/`404`) y cálculo de `total_estimated` en servidor. | 1. Levantamiento del servidor (`npm run dev`) y consulta `GET /api/health`.<br>2. Ejecución de suite `npm test` (`api.smoke.test.js`) cubriendo auth, CRUD servicios, filtros, creación de reserva y cambio de estado.<br>3. Prueba negativa explícita: intentar `POST /api/services` sin token (`401`) y `POST /api/reservations` sin ítems (`400`). | 100% de pruebas automatizadas en verde; ningún endpoint protegido responde sin Bearer JWT válido. |
| **Fase C** *(Frontend SPA)* | Flujo A (cliente explora 8 categorías, filtra por región/texto, arma "Mi Viaje", envía solicitud sin pagos y genera enlace WhatsApp) y Flujo B (admin inicia sesión, crea/edita/pausa servicio y cambia estado de reserva), más responsividad `360px`–`1440px`. | 1. `npm run build` sin errores de compilación.<br>2. Prueba E2E manual/navegador en `http://localhost:5173` conectado al backend local (`http://localhost:4000`):<br>   - Filtrar cada categoría y región.<br>   - Agregar 2+ servicios a "Mi Viaje", ajustar cantidad y enviar formulario.<br>   - Verificar código `PT-YYYY-NNN`, botón `wa.me/...` con texto formateado y persistencia en BD.<br>   - Entrar a `/admin`, iniciar sesión, pausar un servicio y confirmar que desaparece del catálogo público (RN-03).<br>   - Inspeccionar vista móvil (`360px`) y escritorio (`1440px`). | Ambos flujos del PRD completados sin errores en consola del navegador ni en terminal del backend; cero referencias a pagos en línea. |
| **Fase D** *(Calidad y Despliegue)* | Higiene de secretos/Git, variables `.env.example`, pruebas funcionales finales y preparación de build productivo. | 1. Revisión de `.gitignore` y búsqueda de posibles secretos hardcodeados en el código fuente.<br>2. Verificación de `npm test` (Backend) y `npm run build` (Frontend) tras los últimos ajustes.<br>3. Verificación de `README.md` con instrucciones reproducibles. | Cero secretos en código, build limpio, suite backend al 100% y proyecto listo para Hito 4 (Skill) y Hito 5 (Despliegue). |

---

## 4. Prerrequisitos de Entorno Detectados

> [!NOTE]
> Durante la inspección inicial del entorno de terminal en Windows, los comandos `node`, `npm` y `git` no estuvieron disponibles en el `PATH` de PowerShell. Antes de iniciar la **Fase A**, se deberá verificar la instalación o disponibilidad en el `PATH` de **Node.js (v18+ / v20 LTS)**, **npm** y **Git**.
