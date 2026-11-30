# Modelo de Datos — Performance Tours

## 1. Diagrama Entidad-Relación (DER)

```
+------------------+       +-----------------------+       +--------------------+
|      users       |       |       services        |       | reservation_items  |
+------------------+       +-----------------------+       +--------------------+
| PK id            |       | PK id                 |◄──┐   | PK id              |
|    name          |       |    title              |   └───| FK reservation_id  |
|    email (UQ)    |       |    category           |       | FK service_id      |
|    password_hash |       |    region             |       |    quantity        |
|    role          |       |    destination        |       |    unit_price_ref  |
|    created_at    |       |    description        |       +--------------------+
+------------------+       |    includes           |                 │
                           |    price_reference    |                 ▼
                           |    is_price_from      |       +--------------------+
                           |    image_url          |       |    reservations    |
                           |    is_featured        |       +--------------------+
                           |    is_active          |       | PK id              |
                           |    created_at         |       |    code (UQ)       |
                           +-----------------------+       |    client_name     |
                                                           |    client_phone    |
                                                           |    client_email    |
                                                           |    travel_date     |
                                                           |    adults          |
                                                           |    children        |
                                                           |    notes           |
                                                           |    total_estimated |
                                                           |    status          |
                                                           |    created_at      |
                                                           +--------------------+
```

---

## 2. Diccionario de Tablas / Entidades

### 2.1 Tabla `users` (Administradores de la Agencia)
Almacena las cuentas autorizadas para gestionar el catálogo y revisar solicitudes.
| Campo | Tipo | Restricciones | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | INTEGER / UUID | `PRIMARY KEY` | Identificador único del usuario. |
| `name` | VARCHAR(120) | `NOT NULL` | Nombre completo de la administradora. |
| `email` | VARCHAR(150) | `UNIQUE, NOT NULL` | Correo electrónico de acceso. |
| `password_hash` | VARCHAR(255) | `NOT NULL` | Contraseña encriptada con bcrypt. |
| `role` | VARCHAR(30) | `DEFAULT 'ADMIN'` | Rol del sistema (`ADMIN`). |
| `created_at` | DATETIME | `DEFAULT CURRENT_TIMESTAMP` | Fecha de creación. |

### 2.2 Tabla `services` (Catálogo de los 8 Módulos Turísticos)
Almacena todos los productos y servicios ofrecidos por **Performance Tours**.
| Campo | Tipo | Restricciones | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | INTEGER / UUID | `PRIMARY KEY` | Identificador único del servicio. |
| `title` | VARCHAR(180) | `NOT NULL` | Nombre comercial del hotel, vuelo, crucero, tour, etc. |
| `category` | VARCHAR(50) | `NOT NULL` | Categoría exacta: `HOTELES`, `VUELOS`, `CRUCEROS`, `YATES`, `TOURS`, `TRASLADOS`, `ALQUILERES`, `RESTAURANTES`. |
| `region` | VARCHAR(50) | `NOT NULL` | Alcance geográfico: `NACIONAL`, `LATINOAMERICA`, `EUROPA`, `CARIBE`. |
| `destination` | VARCHAR(120) | `NOT NULL` | Ciudad o destino específico (ej. Los Roques, Madrid, Cartagena). |
| `description` | TEXT | `NOT NULL` | Descripción detallada del servicio. |
| `includes` | TEXT | `NULL` | Lista de beneficios incluidos (ej. Desayuno, tripulación, traslados). |
| `price_reference` | DECIMAL(10,2) | `NOT NULL` | Precio referencial en USD. |
| `is_price_from` | BOOLEAN | `DEFAULT TRUE` | Indica si se muestra como "Desde $X" o tarifa fija referencial. |
| `image_url` | TEXT | `NOT NULL` | URL de la fotografía principal del servicio. |
| `is_featured` | BOOLEAN | `DEFAULT FALSE` | Destaca el servicio en la portada principal. |
| `is_active` | BOOLEAN | `DEFAULT TRUE` | Controla si el servicio está visible al público. |
| `created_at` | DATETIME | `DEFAULT CURRENT_TIMESTAMP` | Fecha de registro. |

### 2.3 Tabla `reservations` (Solicitudes de Reserva / Cotización)
Registra cada solicitud enviada por un cliente desde el portal.
| Campo | Tipo | Restricciones | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | INTEGER / UUID | `PRIMARY KEY` | Identificador interno de la solicitud. |
| `code` | VARCHAR(20) | `UNIQUE, NOT NULL` | Código legible de seguimiento (ej. `PT-2026-001`). |
| `client_name` | VARCHAR(150) | `NOT NULL` | Nombre y apellido del cliente. |
| `client_phone` | VARCHAR(40) | `NOT NULL` | Teléfono / WhatsApp de contacto. |
| `client_email` | VARCHAR(150) | `NULL` | Correo electrónico del cliente. |
| `travel_date` | DATE | `NOT NULL` | Fecha estimada de inicio del viaje o reserva. |
| `adults` | INTEGER | `DEFAULT 1` | Cantidad de pasajeros adultos. |
| `children` | INTEGER | `DEFAULT 0` | Cantidad de niños. |
| `notes` | TEXT | `NULL` | Comentarios o requerimientos especiales del cliente. |
| `total_estimated` | DECIMAL(10,2) | `NOT NULL` | Suma referencial de los servicios seleccionados. |
| `status` | VARCHAR(30) | `DEFAULT 'PENDIENTE'` | Estado: `PENDIENTE`, `EN_GESTION`, `CONFIRMADA`, `CANCELADA`. |
| `created_at` | DATETIME | `DEFAULT CURRENT_TIMESTAMP` | Fecha y hora de envío de la solicitud. |

### 2.4 Tabla `reservation_items` (Detalle de Servicios por Solicitud)
Relación N:M entre `reservations` y `services`, conservando el precio referencial al momento de la consulta.
| Campo | Tipo | Restricciones | Descripción |
| :--- | :--- | :--- | :--- |
| `id` | INTEGER / UUID | `PRIMARY KEY` | Identificador de la línea de detalle. |
| `reservation_id` | INTEGER / UUID | `FOREIGN KEY -> reservations.id` | Solicitud a la que pertenece. |
| `service_id` | INTEGER / UUID | `FOREIGN KEY -> services.id` | Servicio turístico seleccionado. |
| `quantity` | INTEGER | `DEFAULT 1` | Cantidad (noches, personas, días o unidades). |
| `unit_price_ref` | DECIMAL(10,2) | `NOT NULL` | Precio referencial capturado al momento de la solicitud. |