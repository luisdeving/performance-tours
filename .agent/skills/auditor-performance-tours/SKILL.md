---
name: auditor-performance-tours
description: >-
  Audits the Performance Tours repository before deployment to verify repository
  hygiene, absence of hardcoded secrets or tracked .env files, compliance with
  the no-online-payments business rule (RN-01), .env.example completeness,
  backend smoke tests, and frontend production build. Use when asked to audit,
  validate pre-deploy readiness, or run the Performance Tours quality check.
---

# Auditor Pre-Despliegue — Performance Tours

Este Skill ejecuta una auditoría técnica y de cumplimiento de reglas de negocio sobre el repositorio **Performance Tours** antes de publicarlo en la nube.

## Objetivo

Garantizar que el proyecto cumpla los guardrails de seguridad, arquitectura y negocio antes del despliegue:
1. Cero secretos reales, contraseñas o tokens embebidos en el código fuente.
2. Archivos `.env` y bases de datos locales (`*.db`, `*.sqlite`) protegidos por `.gitignore` y sin exposición en el repositorio.
3. Cero pasarelas de pago o formularios de tarjetas bancarias (**RN-01**).
4. Coincidencia completa entre las variables de entorno consumidas y las documentadas en `.env.example` (raíz, `backend/` y `frontend/`).
5. Suite de pruebas del backend (`npm test`) y compilación productiva del frontend (`npm run build`) en verde.

## Restricciones (Guardrails)

- **Solo lectura durante la auditoría:** Este Skill **no modifica** código de aplicación, secretos ni datos de producción.
- **Nunca imprimir secretos reales:** Si se detecta un archivo `.env` local, verifica su exclusión en `.gitignore` sin mostrar ni copiar sus valores reales en el reporte.
- **Tolerancia cero a pasarelas de pago (RN-01):** Cualquier referencia funcional a Stripe, PayPal, MercadoPago o campos de tarjeta (`cvv`, `card_number`, etc.) debe marcar el criterio como `FALLÓ`.
- **Compatibilidad Windows PowerShell:** Si `npm` falla por política de ejecución de scripts (`npm.ps1`), usar `npm.cmd`.

## Procedimiento Paso a Paso

### Paso 1: Ejecutar el script automatizado de inspección estática
Desde la raíz del repositorio (`Performace-tours/`), ejecuta:

```bash
node .agent/skills/auditor-performance-tours/scripts/run_audit.mjs
```

Este script verifica automáticamente:
1. Reglas de `.gitignore` (`.env`, `.env.*`, `!.env.example`, `*.db`, `*.sqlite`, `node_modules/`, `dist/`) y estado de Git si existe `.git`.
2. Ausencia de secretos o credenciales reales hardcodeadas en `backend/src/` y `frontend/src/`.
3. Ausencia de pasarelas de pago o campos de tarjeta en `backend/src/` y `frontend/src/` (**RN-01**).
4. Coincidencia de todas las variables `process.env.*` e `import.meta.env.*` con `.env.example`, `backend/.env.example` y `frontend/.env.example`.

### Paso 2: Validar pruebas funcionales del Backend
Ejecuta la suite automatizada en `backend/`:

```bash
cd backend
npm test
```
*(En Windows PowerShell con restricción de scripts: `npm.cmd test`).*
Verifica que todas las pruebas pasen con `0` fallos y `0` omitidas.

### Paso 3: Validar compilación de producción del Frontend
Ejecuta el build de Vite en `frontend/`:

```bash
cd frontend
npm run build
```
*(En Windows PowerShell con restricción de scripts: `npm.cmd run build`).*
Verifica que la salida genere `frontend/dist/index.html` sin errores.

### Paso 4: Emitir el reporte en formato tabla
Presenta los resultados reales observados utilizando exactamente la siguiente tabla:

```markdown
| Criterio Auditado | Estado | Evidencia / Hallazgos |
| :--- | :--- | :--- |
| Higiene `.gitignore` y `.env` no versionados | PASA / FALLA | ... |
| Cero secretos reales en código fuente | PASA / FALLA | ... |
| Regla RN-01: Cero pasarelas de pago ni tarjetas | PASA / FALLA | ... |
| Consistencia de `.env.example` (raíz, backend, frontend) | PASA / FALLA | ... |
| Pruebas funcionales Backend (`npm test`) | PASA / FALLA | ... |
| Build de producción Frontend (`npm run build`) | PASA / FALLA | ... |
```

Concluye con el dictamen final: **`APROBADO PARA DESPLIEGUE`** (si los 6 criterios están en `PASA`) o **`BLOQUEADO`** (indicando qué criterio falló y cómo corregirlo).
