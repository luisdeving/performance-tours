# TRD — Documento de Requisitos Técnicos: Performance Tours

## 1. Arquitectura del Sistema
El sistema sigue una arquitectura **Cliente-Servidor Full Stack desacoplada** mediante una API RESTful:
- **Capa de Presentación (Frontend):** Single Page Application (SPA) responsiva encargada de la interfaz pública de exploración, el carrito de cotización local y el panel administrativo protegido.
- **Capa de Lógica de Negocio (Backend):** Servidor REST API en Node.js que valida datos, gestiona la autenticación de administración y procesa las operaciones CRUD sobre servicios y solicitudes.
- **Capa de Persistencia (Base de Datos):** Base de datos relacional estructurada para garantizar integridad entre categorías, servicios y solicitudes de reserva.

```
[Cliente / Administradora (Navegador)]
               │
               ▼ (HTTPS / JSON)
     [Frontend: React + Vite]
               │
               ▼ (API REST / Bearer JWT)
   [Backend: Node.js + Express]
               │
               ▼ (ORM / SQL)
 [Base de Datos: SQLite / PostgreSQL]
```

---

## 2. Stack Tecnológico Seleccionado
- **Frontend:** React 18 + Vite + Tailwind CSS + Lucide Icons (interfaz ligera, rápida y adaptable a móviles y escritorio).
- **Backend:** Node.js + Express.js (arquitectura modular por rutas, controladores y servicios).
- **Base de Datos:** SQLite (para desarrollo ágil y portátil) con compatibilidad SQL estándar / Prisma o Sequelize (listo para migrar a PostgreSQL/Cloud SQL en producción).
- **Autenticación:** JSON Web Tokens (`JWT`) + `bcryptjs` para proteger exclusivamente las rutas del Panel de Administración.
- **Despliegue en la Nube:** Firebase Hosting / Vercel (Frontend) + Render / Google Cloud Run (Backend), asegurando URL pública activa con HTTPS.

---

## 3. Contratos de API REST

### 3.1 Autenticación (Administración)
| Método | Endpoint | Descripción | Autenticación | Códigos Respuesta |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Inicia sesión de administradora y devuelve token JWT. | Pública | `200 OK`, `401 Unauthorized` |
| `GET` | `/api/auth/me` | Verifica la validez del token actual. | Bearer JWT | `200 OK`, `401 Unauthorized` |

### 3.2 Catálogo de Servicios Turísticos
| Método | Endpoint | Descripción | Autenticación | Códigos Respuesta |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/services` | Lista servicios activos. Soporta query params: `?category=`, `?region=`, `?search=`. | Pública | `200 OK` |
| `GET` | `/api/services/:id` | Obtiene el detalle completo de un servicio específico. | Pública | `200 OK`, `404 Not Found` |
| `POST` | `/api/services` | Crea un nuevo servicio en cualquiera de las 8 categorías. | Bearer JWT | `201 Created`, `400 Bad Request` |
| `PUT` | `/api/services/:id` | Actualiza información, precio referencial o estado de un servicio. | Bearer JWT | `200 OK`, `404 Not Found` |
| `DELETE` | `/api/services/:id` | Elimina o desactiva un servicio del catálogo. | Bearer JWT | `200 OK`, `404 Not Found` |

### 3.3 Solicitudes de Reserva / Cotización
| Método | Endpoint | Descripción | Autenticación | Códigos Respuesta |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/reservations` | Registra una nueva solicitud de reserva con los ítems elegidos por el cliente. | Pública | `201 Created`, `400 Bad Request` |
| `GET` | `/api/reservations` | Lista todas las solicitudes recibidas (con filtro opcional por `?status=`). | Bearer JWT | `200 OK` |
| `GET` | `/api/reservations/:id` | Muestra el detalle de una solicitud y sus servicios asociados. | Bearer JWT | `200 OK`, `404 Not Found` |
| `PATCH` | `/api/reservations/:id/status` | Actualiza el estado (`Pendiente`, `En Gestión`, `Confirmada`, `Cancelada`). | Bearer JWT | `200 OK`, `400 Bad Request` |

---

## 4. Seguridad y Requisitos No Funcionales (NFRs)
- **Control de Acceso Basado en Roles (RBAC):** Las consultas públicas y la creación de solicitudes no requieren registro previo para evitar fricción al cliente; toda escritura/edición en el catálogo y lectura de datos de clientes requiere cabecera `Authorization: Bearer <token>`.
- **Gestión de Secretos:** Todas las credenciales (`JWT_SECRET`, usuario/clave inicial de admin, cadena de conexión a BD y número de WhatsApp de la agencia) se gestionan mediante variables de entorno (`.env`), versionando únicamente `.env.example`.
- **Validación de Entradas:** Sanitización y validación de tipos y campos obligatorios en todos los endpoints `POST`, `PUT` y `PATCH` para evitar inyecciones o registros corruptos.
- **Diseño Responsivo:** La interfaz debe visualizarse correctamente en pantallas desde `360px` (móviles) hasta `1440px` (escritorio).