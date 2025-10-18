# Integración Continua con Jenkins

Uno de los puntos principales de este proyecto es que **Jenkins** ejecuta automáticamente las pruebas de software cada vez que se produce un cambio en el código.

## ¿Cómo funciona?

- Jenkins detecta cambios en el repositorio (por ejemplo, cuando se hace un commit o push).
- Ejecuta el archivo `Jenkinsfile`, que contiene las instrucciones para instalar dependencias y correr las pruebas.
- Si alguna prueba falla, Jenkins lo reporta automáticamente.
- Si todas las pruebas pasan, Jenkins muestra el resultado exitoso.

## Flujo de trabajo

1. **Desarrollador realiza un cambio en el código.**
2. **Jenkins detecta el cambio y ejecuta el pipeline:**
   - Instala dependencias (`npm install`).
   - Ejecuta pruebas (`npm test`).
3. **Resultados:**
   - Si las pruebas pasan, el cambio es seguro.
   - Si alguna prueba falla, Jenkins alerta al equipo.

## Beneficios
- Detecta errores rápidamente.
- Asegura que el código nuevo no rompa funcionalidades existentes.
- Automatiza el proceso de validación del software.

---

**Nota:** El archivo `Jenkinsfile` ya está configurado para este flujo. Solo necesitas tener Jenkins instalado y configurado con tu repositorio.
