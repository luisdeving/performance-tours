# Manual de Usuario — Performance Tours

Bienvenido al **Manual de Usuario de Performance Tours**. Esta guía práctica explica paso a paso cómo utilizar la plataforma tanto para **viajeros (clientes)** que desean explorar servicios y solicitar un viaje, como para la **administración** que gestiona el catálogo y las solicitudes.

> **Importante:** Performance Tours muestra **precios referenciales en USD** y **no procesa pagos ni solicita datos de tarjetas bancarias en línea**. Un asesor confirmará disponibilidad y tarifas finales directamente contigo.

---

## Parte 1: Guía para Clientes / Viajeros

### 1. Explorar el Catálogo y Filtrar Servicios
Al ingresar a la página principal (`/`):
1. Utiliza el **buscador superior** para escribir un destino, nombre de hotel o palabra clave (por ejemplo: `Los Roques`, `Madrid`, `Cancún`).
2. Selecciona una de las **8 categorías** en la barra de pestañas:
   - `Todos`, `Hoteles`, `Vuelos`, `Cruceros`, `Yates`, `Tours`, `Traslados`, `Alquileres`, `Restaurantes`.
3. Refina los resultados con la **barra de filtros**:
   - **Región:** `Todas las regiones`, `Nacional (Venezuela)`, `Latinoamérica`, `Caribe` o `Europa`.
   - **Destacados:** activa el botón con estrella para ver únicamente recomendaciones principales.
   - **Limpiar filtros:** restablece todos los filtros con un clic.

> **[ESPACIO PARA CAPTURA 1 — Catálogo Público y Filtros]**  
> *Instrucción:* Toma una captura de pantalla completa de `http://localhost:5173/` mostrando la portada, las 8 pestañas de categorías y las tarjetas de servicios. Guárdala como `docs/capturas/01_catalogo_publico.png` y reemplaza este bloque por:  
> `![Catálogo público de Performance Tours](docs/capturas/01_catalogo_publico.png)`

---

### 2. Ver el Detalle de un Servicio
1. En cualquier tarjeta del catálogo, haz clic en **"Ver detalle"**.
2. Se abrirá una ventana modal con:
   - Fotografía principal, categoría, destino y región.
   - Descripción completa del servicio.
   - Sección **"Qué incluye"**.
   - **Tarifa referencial** (por ejemplo: `Desde $320 USD`) con aviso de que no hay cobros en línea.
3. Ajusta la **cantidad** (`+` / `-`) y haz clic en **"Agregar a mi solicitud"**.
   *(También puedes agregar 1 unidad directamente desde la tarjeta pulsando el botón **"Agregar"**).*

> **[ESPACIO PARA CAPTURA 2 — Modal de Detalle de Servicio]**  
> *Instrucción:* Haz clic en `"Ver detalle"` sobre cualquier servicio y guarda la captura en `docs/capturas/02_detalle_servicio.png`. Reemplaza este bloque por:  
> `![Detalle técnico del servicio](docs/capturas/02_detalle_servicio.png)`

---

### 3. Armar "Mi Viaje" (Lista de Solicitud)
1. En la barra superior derecha (o en la barra inferior en teléfonos móviles), haz clic en el botón **"Mi Viaje"** con el contador numérico.
2. Se abrirá el panel lateral de **Mi Viaje** donde puedes:
   - Revisar cada servicio seleccionado.
   - Aumentar o disminuir cantidades (`+` / `-`).
   - Eliminar un servicio individual (ícono de papelera) o **Vaciar** toda la lista.
   - Ver el **Subtotal referencial estimado** en USD.
3. Tus servicios seleccionados se conservan automáticamente aunque recargues la página.
4. Haz clic en **"Completar Solicitud"** para ir a la vista `/mi-viaje`.

> **[ESPACIO PARA CAPTURA 3 — Panel Lateral "Mi Viaje"]**  
> *Instrucción:* Con 2 o más servicios agregados, abre el panel `"Mi Viaje"` y guarda la captura en `docs/capturas/03_mi_viaje_drawer.png`. Reemplaza este bloque por:  
> `![Armador lateral Mi Viaje](docs/capturas/03_mi_viaje_drawer.png)`

---

### 4. Enviar Solicitud sin Pagos y Contactar por WhatsApp
En la pantalla `/mi-viaje`:
1. Revisa el resumen de servicios en el panel izquierdo.
2. Completa el formulario **"Datos de Contacto y Viaje"**:
   - **Nombre y Apellido** *(obligatorio)*
   - **Teléfono / WhatsApp** *(obligatorio)*
   - **Correo electrónico** *(opcional)*
   - **Fecha tentativa de viaje** *(obligatorio)*
   - **Cantidad de Adultos** *(mínimo 1)* y **Niños**
   - **Notas o requerimientos especiales** *(opcional)*
3. Haz clic en **"Enviar Solicitud de Reserva"**.
4. Verás la pantalla de confirmación con:
   - Tu **Código de Solicitud único** (por ejemplo, `PT-2026-001`).
   - El resumen de servicios y total referencial estimado.
   - El botón verde **"Enviar resumen por WhatsApp"**, que abre WhatsApp con el mensaje ya redactado incluyendo tu código, datos, itinerario y monto referencial.

> **[ESPACIO PARA CAPTURA 4 — Confirmación con Código y Botón WhatsApp]**  
> *Instrucción:* Envía una solicitud de prueba y captura la pantalla de éxito mostrando el código `PT-YYYY-NNN` y el botón de WhatsApp en `docs/capturas/04_confirmacion_whatsapp.png`. Reemplaza este bloque por:  
> `![Confirmación de solicitud y envío por WhatsApp](docs/capturas/04_confirmacion_whatsapp.png)`

---

## Parte 2: Guía para Administración (`/admin`)

### 1. Iniciar Sesión en el Panel Administrativo
1. Haz clic en **"Admin"** en la barra superior o ingresa directamente a `/admin`.
2. Si no has iniciado sesión, el sistema te redirigirá a `/admin/login`.
3. Ingresa el **correo electrónico** y la **contraseña** de administración configurados en el entorno del servidor (`backend/.env`) y presiona **"Iniciar Sesión"**.

> **[ESPACIO PARA CAPTURA 5 — Inicio de Sesión Administrativo]**  
> *Instrucción:* Captura la vista `/admin/login` y guárdala en `docs/capturas/05_admin_login.png`. Reemplaza este bloque por:  
> `![Pantalla de inicio de sesión administrativo](docs/capturas/05_admin_login.png)`

---

### 2. Gestionar el Catálogo de Servicios
Dentro del panel `/admin`, en la pestaña **"Gestión de Catálogo"**:
- **Crear servicio:** haz clic en **"Nuevo Servicio"**, completa título, categoría (8 opciones), región (4 opciones), destino, precio referencial en USD, URL de imagen (por ejemplo de Unsplash), descripción y beneficios incluidos, y guarda.
- **Editar tarifas o datos:** haz clic en el ícono de lápiz (`Editar`) en la fila del servicio.
- **Pausar o activar visibilidad pública:** haz clic en el ícono de ojo (`Pausar` / `Activar`). Los servicios pausados dejan de mostrarse al público de inmediato sin perder su información.
- **Eliminar:** haz clic en el ícono de papelera. Si el servicio ya está vinculado a solicitudes existentes, el sistema lo desactivará lógicamente (`Pausado`) para preservar el historial comercial.

> **[ESPACIO PARA CAPTURA 6 — Panel de Gestión de Catálogo]**  
> *Instrucción:* Captura la tabla de servicios en `/admin` (y opcionalmente el modal de creación/edición) en `docs/capturas/06_admin_catalogo.png`. Reemplaza este bloque por:  
> `![Gestión de catálogo en panel administrativo](docs/capturas/06_admin_catalogo.png)`

---

### 3. Gestionar Solicitudes de Reserva
En la pestaña **"Solicitudes Recibidas"**:
1. Filtra por estado si lo deseas (`Todos los estados`, `Pendiente`, `En Gestión`, `Confirmada`, `Cancelada`).
2. Haz clic en **"Gestionar"** junto a cualquier solicitud (identificada por su código `PT-YYYY-NNN`).
3. En el modal de detalle podrás revisar:
   - Datos de contacto del cliente, fecha tentativa, adultos/niños y notas.
   - Tabla de servicios solicitados con precio referencial capturado y total estimado.
4. Selecciona el nuevo estado en **"Actualizar estado de gestión"** y haz clic en **"Guardar Estado"**.

> **[ESPACIO PARA CAPTURA 7 — Gestión de Solicitudes y Cambio de Estado]**  
> *Instrucción:* Captura la pestaña de solicitudes o el modal de detalle con el selector de estado en `docs/capturas/07_admin_solicitudes.png`. Reemplaza este bloque por:  
> `![Gestión de solicitudes recibidas](docs/capturas/07_admin_solicitudes.png)`

---

## Recomendación para Tomar y Adjuntar las Capturas
- Crea la carpeta `docs/capturas/` en la raíz del proyecto.
- Usa resolución de escritorio (`1440px` o ventana maximizada) y, si deseas incluir evidencia responsiva, agrega también una captura móvil (`360px` en DevTools) mostrando el catálogo y el botón inferior de **Mi Viaje**.
- Una vez guardadas las imágenes en `docs/capturas/`, reemplaza los bloques `[ESPACIO PARA CAPTURA ...]` por los enlaces Markdown indicados en cada sección.
