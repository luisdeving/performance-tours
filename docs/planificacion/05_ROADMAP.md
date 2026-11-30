# Roadmap de Implementación — Performance Tours

## Hito 1: Configuración Base y Estructura del Proyecto
- **Objetivo:** Inicializar el repositorio en GitHub con la estructura oficial exigida por la UNETI, configurar variables de entorno y preparar el entorno de trabajo en Google Antigravity.
- **Entregables:**
  - Estructura de carpetas (`/docs/planificacion`, `/backend`, `/frontend`, `/.agent/skills`).
  - Archivo maestro `PROJECT_SPEC.md` consolidado.
  - Archivos `.env.example` y `.gitignore` configurados.

## Hito 2: Desarrollo del Backend y Datos Iniciales (Seeds)
- **Objetivo:** Construir la API REST en Node.js/Express, crear las tablas del Modelo de Datos y poblar la base de datos con ejemplos realistas de las 8 categorías de **Performance Tours** y el usuario administrador inicial.
- **Entregables:**
  - Endpoints funcionales de autenticación (`/api/auth`), catálogo (`/api/services`) y solicitudes (`/api/reservations`).
  - Script de datos semilla (*seed*) con al menos 2 servicios de prueba por cada una de las 8 categorías.

## Hito 3: Desarrollo del Frontend Público y Panel Administrativo
- **Objetivo:** Construir la interfaz de usuario responsiva en React + Tailwind CSS conectada al Backend real.
- **Entregables:**
  - Portada y catálogo interactivo con filtros por categoría (Hoteles, Vuelos, Cruceros, Yates, Tours, Traslados, Alquileres, Restaurantes) y región (Nacional, Latinoamérica, Europa).
  - Armador de itinerario ("Mi Viaje"), formulario de solicitud y botón de envío directo a WhatsApp.
  - Panel de Administración protegido para gestionar servicios y estados de solicitudes.

## Hito 4: Construcción y Prueba del Skill Agéntico en Antigravity
- **Objetivo:** Crear, configurar y validar un Skill reutilizable dentro de `.agent/skills/` para automatizar la auditoría pre-despliegue o generación de módulos del proyecto.
- **Entregables:**
  - Archivo `.agent/skills/auditor-performance-tours/SKILL.md`.
  - Evidencia de ejecución exitosa del Skill en Google Antigravity.

## Hito 5: Despliegue en la Nube, Documentación y Demo Final
- **Objetivo:** Publicar la aplicación Full Stack en internet, completar la documentación técnica y de usuario y preparar la presentación de certificación.
- **Entregables:**
  - URL pública operativa (Frontend + Backend conectados).
  - `DOCS_TECNICA.md`, `MANUAL_USUARIO.md` y `README.md` actualizados.
  - Guion de demostración en vivo (5–10 minutos).