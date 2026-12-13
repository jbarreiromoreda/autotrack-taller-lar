---
description: Reglas permanentes de flujo de trabajo y despliegue automático para AutoTrack Taller · CS Automoción · Colegio Lar
---

# Reglas del proyecto AutoTrack Taller

## Despliegue automático tras cambios en el código

Después de realizar y verificar cualquier cambio en el código del proyecto, ejecuta automáticamente `git add .`, `git commit` con un mensaje descriptivo en español, y `git push origin main` para que Vercel despliegue los cambios en producción sin pedir confirmación.

### Buenas prácticas al desplegar
- Asegúrate de que `.gitignore` excluya archivos de entorno locales (`.env`, `.env.local`) y dependencias (`node_modules`, `dist`) para no subir credenciales al repositorio.
- Verifica siempre que los cambios funcionen o pasen la comprobación correspondiente antes de ejecutar el `commit` y el `push`.
