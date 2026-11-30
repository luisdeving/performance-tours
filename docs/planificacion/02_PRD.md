# PRD — Documento de Requisitos de Producto: Performance Tours

## 1. Visión General y Objetivos del Producto
**Performance Tours** es una plataforma web informativa y de solicitud de reservas para una agencia de viajes. Su objetivo es centralizar el catálogo de servicios turísticos con precios referenciales claros y permitir que los clientes armen su solicitud de viaje sin necesidad de pasarelas de pago en línea, facilitando la gestión comercial posterior de la agencia.

### Objetivos Medibles (KPIs del MVP)
- **KPI-01:** Permitir la consulta y filtrado efectivo en el 100% de las 8 categorías de servicios definidas (Hoteles, Vuelos, Cruceros, Yates, Tours, Traslados, Alquileres y Restaurantes).
- **KPI-02:** Permitir que un cliente complete y envíe una solicitud de cotización/reserva en menos de 3 minutos.
- **KPI-03:** Permitir que la administradora cree, edite o actualice precios referenciales de un servicio en menos de 2 minutos desde el panel de gestión.

---

## 2. Perfiles de Usuario (Roles)
1. **Cliente / Viajero (Usuario Público):** Visitante que explora destinos y servicios, consulta precios referenciales, selecciona uno o varios servicios de interés y envía su solicitud de reserva o consulta.
2. **Administradora (Gestión de Performance Tours):** Usuario autenticado encargado de administrar el catálogo de servicios, actualizar tarifas referenciales, activar/desactivar ofertas y gestionar el estado de las solicitudes recibidas.

---

## 3. Historias de Usuario y Criterios de Aceptación

### Módulo 1: Catálogo Público de Servicios Turísticos
* **HU-01 (Explorar por Categorías):** *Como cliente, quiero navegar entre las 8 categorías de servicios (Hoteles nacionales/Latinoamérica/Europa, Vuelos, Cruceros, Yates, Tours en destinos, Traslados terrestres, Alquileres y Restaurantes), para encontrar exactamente lo que necesito para mi viaje.*
  * **Criterio de Aceptación:** Dado que ingreso al portal, cuando selecciono una categoría o filtro por destino/región (Nacional, Latinoamérica, Europa), entonces el sistema muestra únicamente los servicios activos correspondientes con su imagen, descripción, lo que incluye y precio referencial.

* **HU-02 (Detalle de Servicio):** *Como cliente, quiero ver el detalle completo de un servicio (itinerario, capacidad, ubicación, condiciones y precio referencial), para tomar una decisión informada antes de solicitarlo.*
  * **Criterio de Aceptación:** Dado que hago clic en un servicio del catálogo, cuando se abre su vista de detalle, entonces visualizo toda la ficha técnica, precio referencial (ej. "Desde $X USD") y el botón "Agregar a mi solicitud".

### Módulo 2: Armador de Solicitud / Cotización ("Mi Viaje")
* **HU-03 (Agregar Múltiples Servicios):** *Como cliente, quiero agregar varios servicios (ej. Vuelo + Hotel + Traslado + Paseo en Yate) a una lista de solicitud, para cotizar mi viaje completo en un solo envío.*
  * **Criterio de Aceptación:** Dado que selecciono "Agregar a mi solicitud" en distintos servicios, cuando abro el resumen de "Mi Viaje", entonces veo el listado de servicios seleccionados, puedo eliminar alguno y visualizo el monto total referencial estimado.

* **HU-04 (Envío de Solicitud sin Pago en Línea):** *Como cliente, quiero enviar mi solicitud dejando mis datos de contacto y fechas estimadas sin que me pidan tarjeta ni pagos en línea, para recibir atención personalizada de la agencia.*
  * **Criterio de Aceptación:** Dado que tengo al menos un servicio en "Mi Viaje", cuando completo el formulario (Nombre, Teléfono/WhatsApp, Correo, Fecha tentativa, Adultos/Niños y Notas) y presiono "Enviar Solicitud", entonces la solicitud queda registrada en el sistema con un código único y se muestra la opción de enviar el resumen directo por WhatsApp.

### Módulo 3: Panel de Administración (Backoffice)
* **HU-05 (Inicio de Sesión Seguro):** *Como administradora, quiero iniciar sesión con mi usuario y contraseña, para proteger la edición de precios y los datos de los clientes.*
  * **Criterio de Aceptación:** Dado que accedo a `/admin`, cuando ingreso credenciales válidas, entonces accedo al panel de control; si son inválidas, se deniega el acceso.

* **HU-06 (Gestión CRUD del Catálogo):** *Como administradora, quiero crear, editar, pausar o eliminar servicios en cualquiera de las 8 categorías, para mantener actualizados los precios referenciales y disponibilidad.*
  * **Criterio de Aceptación:** Dado que estoy autenticada en el panel, cuando creo o edito un servicio y guardo los cambios, entonces la información se refleja inmediatamente en el catálogo público.

* **HU-07 (Gestión de Solicitudes Recibidas):** *Como administradora, quiero ver el listado de solicitudes enviadas por los clientes y cambiar su estado (Pendiente, En Gestión, Confirmada, Cancelada), para llevar el seguimiento comercial.*
  * **Criterio de Aceptación:** Dado que un cliente envía una solicitud, cuando entro al módulo de solicitudes en el panel, entonces visualizo los datos del cliente, los servicios solicitados y puedo actualizar su estado.

---

## 4. Flujos de Usuario (User Journeys)

### Flujo A: Cliente Cotizando un Viaje
1. Ingresa a la página principal de **Performance Tours**.
2. Filtra por categoría (ej. *Hoteles -> Europa* o *Paseos en Yates -> Los Roques*).
3. Revisa precios referenciales y agrega los servicios deseados a **Mi Viaje**.
4. Abre el resumen, llena sus datos de contacto y fechas estimadas.
5. Envía la solicitud -> El sistema guarda el registro en la base de datos y ofrece el botón de contacto rápido vía WhatsApp con el resumen pre-cargado.

### Flujo B: Administradora Actualizando Catálogo y Atendiendo Solicitudes
1. Inicia sesión en el Panel Administrativo.
2. Revisa las nuevas solicitudes en estado `Pendiente` y las cambia a `En Gestión` al contactar al cliente.
3. Entra a Gestión de Servicios, actualiza una tarifa referencial o agrega un nuevo paquete de Crucero/Tour y publica.

---

## 5. Reglas de Negocio
- **RN-01 (Cero Pagos en Línea):** El sistema no procesa tarjetas, transferencias ni pasarelas de pago; todos los montos mostrados son **precios referenciales** sujetos a confirmación de disponibilidad por la agencia.
- **RN-02 (Datos Mínimos de Solicitud):** No se permite enviar una solicitud vacía ni sin nombre y teléfono/WhatsApp de contacto.
- **RN-03 (Visibilidad de Servicios):** Solo los servicios marcados con estado `activo = true` son visibles para el público general.