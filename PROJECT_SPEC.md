# Performance Tours — Especificación Maestra Agéntica

## 1. Contexto y Visión del Producto (Resumen PRD)
- **Nombre del Proyecto:** Performance Tours
- **Problema:** Los clientes que planifican viajes necesitan consultar información turística y precios referenciales en un solo lugar, mientras la agencia requiere recibir solicitudes estructuradas en lugar de mensajes dispersos.
- **Objetivo del MVP:** Plataforma web informativa y de solicitud de reservas/cotizaciones para agencia de viajes. **NO incluye pasarelas de pago ni procesamiento financiero en línea**; todos los precios son referenciales sujetos a confirmación humana.
- **Roles de Usuario:**
  1. **Cliente / Viajero (Público):** Explora el catálogo de 8 categorías, filtra por destino/región, arma su itinerario en "Mi Viaje" y envía su solicitud de reserva (registrándola en BD y con botón opcional de envío por WhatsApp).
  2. **Administradora (Autenticada):** Gestiona el catálogo (crear, editar, pausar o eliminar servicios y precios referenciales) y administra el estado de las solicitudes recibidas (`PENDIENTE`, `EN_GESTION`, `CONFIRMADA`, `CANCELADA`).

### Módulos de Servicios Incluidos (8 Categorías)
1. **Hoteles (`HOTELES`):** Nacionales (Venezuela), Latinoamérica y Europa.
2. **Vuelos (`VUELOS`):** Rutas nacionales y hacia Latinoamérica y Europa.
3. **Cruceros (`CRUCEROS`):** Itinerarios por el Caribe, Latinoamérica y Europa.
4. **Paseos y Tours en Yates (`YATES`):** Alquiler privado o compartido de yates, catamaranes y lanchas.
5. **Paseos y Tours en Destinos (`TOURS`):** Excursiones guiadas, full days y actividades.
6. **Traslados Terrestres (`TRASLADOS`):** Aeropuerto-Hotel y traslados interurbanos.
7. **Alquileres (`ALQUILERES`):** Vehículos y propiedades vacacionales por día.
8. **Reserva de Restaurantes (`RESTAURANTES`):** Restaurantes destacados por destino con reserva de mesa.

---

## 2. Arquitectura y Stack Tecnológico (Resumen TRD)
- **Arquitectura:** Aplicación Full Stack Cliente-Servidor desacoplada vía API RESTful.
- **Frontend (`/frontend`):** React 18 + Vite + Tailwind CSS + Lucide Icons. Diseño limpio, moderno, responsivo (móvil y escritorio) en modo claro por defecto.
- **Backend (`/backend`):** Node.js + Express.js con estructura modular (`routes`, `controllers`, `middlewares`, `models`, `seeds`).
- **Base de Datos:** SQLite (usando Prisma ORM o Sequelize/better-sqlite3) con datos iniciales (*seed*) realistas pre-cargados en las 8 categorías y cuenta de administrador inicial.
- **Autenticación:** JWT (`jsonwebtoken`) + `bcryptjs` para proteger rutas administrativas.
- **Despliegue:** Preparado para publicación en la nube con URL pública activa (Frontend + Backend) y variables de entorno configurables.

---

## 3. Modelo de Datos
1. **`users`:** `id` (PK), `name`, `email` (UQ), `password_hash`, `role` (`ADMIN`), `created_at`.
2. **`services`:** `id` (PK), `title`, `category` (`HOTELES`, `VUELOS`, `CRUCEROS`, `YATES`, `TOURS`, `TRASLADOS`, `ALQUILERES`, `RESTAURANTES`), `region` (`NACIONAL`, `LATINOAMERICA`, `EUROPA`, `CARIBE`), `destination`, `description`, `includes`, `price_reference` (Decimal), `is_price_from` (Boolean), `image_url`, `is_featured` (Boolean), `is_active` (Boolean), `created_at`.
3. **`reservations`:** `id` (PK), `code` (UQ, ej. `PT-2026-001`), `client_name`, `client_phone`, `client_email`, `travel_date`, `adults`, `children`, `notes`, `total_estimated` (Decimal), `status` (`PENDIENTE`, `EN_GESTION`, `CONFIRMADA`, `CANCELADA`), `created_at`.
4. **`reservation_items`:** `id` (PK), `reservation_id` (FK), `service_id` (FK), `quantity`, `unit_price_ref`.

---

## 4. Contratos de API REST
| Método | Endpoint | Descripción | Auth |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Inicio de sesión de administradora y emisión de token JWT | Pública |
| `GET` | `/api/auth/me` | Validación de sesión administrativa | Bearer JWT |
| `GET` | `/api/services` | Listado de servicios activos (filtros `?category=`, `?region=`, `?search=`) | Pública |
| `GET` | `/api/services/:id` | Detalle de un servicio específico | Pública |
| `POST` | `/api/services` | Creación de nuevo servicio en catálogo | Bearer JWT |
| `PUT` | `/api/services/:id` | Edición de servicio o tarifa referencial | Bearer JWT |
| `DELETE` | `/api/services/:id` | Eliminación o desactivación de servicio | Bearer JWT |
| `POST` | `/api/reservations` | Registro de nueva solicitud de reserva del cliente | Pública |
| `GET` | `/api/reservations` | Listado de solicitudes recibidas (filtro `?status=`) | Bearer JWT |
| `GET` | `/api/reservations/:id` | Detalle de solicitud con sus servicios asociados | Bearer JWT |
| `PATCH` | `/api/reservations/:id/status` | Cambio de estado de la solicitud | Bearer JWT |

---

## 5. Requerimientos Funcionales Clave (Criterios de Aceptación)
- **RF-01 (Catálogo y Filtros):** El cliente puede filtrar servicios por cualquiera de las 8 categorías, por región (`NACIONAL`, `LATINOAMERICA`, `EUROPA`, `CARIBE`) y por búsqueda de texto.
- **RF-02 (Armador "Mi Viaje"):** El cliente puede agregar múltiples servicios a su lista de solicitud, ajustar cantidades, ver el subtotal referencial estimado y eliminar ítems.
- **RF-03 (Solicitud sin Pagos + WhatsApp):** Al enviar el formulario con datos de contacto y fecha tentativa, se guarda en base de datos generando un código único y se muestra un botón de "Enviar resumen por WhatsApp" con el mensaje formateado usando la variable de entorno `VITE_AGENCY_WHATSAPP`.
- **RF-04 (Panel Administrativo):** Acceso protegido en `/admin` para gestionar CRUD completo de servicios (con URLs de imágenes reales de Unsplash en datos semilla) y actualizar el estado de las solicitudes.

---

## 6. Reglas y Restricciones para los Agentes (Guardrails)
- **Spec-Driven Development:** Antes de escribir código, generar y presentar el archivo `docs/IMPLEMENTATION_PLAN.md` desglosado por tareas y esperar aprobación humana.
- **Cero Pagos en Línea:** No implementar Stripe, PayPal, pasarelas de pago ni formularios de tarjetas bancarias.
- **Seguridad:** Nunca escribir contraseñas, tokens o claves reales en el código fuente; utilizar variables de entorno (`.env`) y mantener actualizado `.env.example` y `.gitignore`.
- **Estructura Oficial de Carpetas:** Respetar la separación en `/backend`, `/frontend`, `/docs` y `/.agent/skills`.
- **Datos Semilla (Seeds):** Incluir un script `seed` automático o ejecutable que cargue al menos 2 servicios realistas por cada una de las 8 categorías con imágenes válidas de Unsplash y un usuario administrador por defecto documentado en `README.md`.

---

## 7. Roadmap de Ejecución
- **Hito 1:** Estructura de carpetas, configuración de `.gitignore`, `.env.example` y generación de `docs/IMPLEMENTATION_PLAN.md`.
- **Hito 2:** Desarrollo del Backend (`/backend`), base de datos, endpoints REST y carga de datos semilla (`seed`).
- **Hito 3:** Desarrollo del Frontend (`/frontend`) público y administrativo integrado al Backend real.
- **Hito 4:** Creación y prueba del Skill en `.agent/skills/auditor-performance-tours/SKILL.md`.
- **Hito 5:** Despliegue en la nube con URL pública y actualización de `DOCS_TECNICA.md`, `MANUAL_USUARIO.md` y `README.md`.