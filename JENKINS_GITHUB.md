# Jenkins + GitHub: Ejecución Automática de Pruebas

Jenkins puede conectarse a GitHub para descargar el código fuente y ejecutar pruebas automáticamente usando el `Jenkinsfile`.

## ¿Cómo funciona la integración?

1. **Conexión a GitHub:**
   - Jenkins se configura con la URL del repositorio de GitHub.
   - Puede usar credenciales (token o usuario/contraseña) para acceder al repositorio privado o público.

2. **Detección de cambios:**
   - Jenkins monitorea el repositorio.
   - Cuando se detecta un nuevo commit o push, Jenkins descarga la última versión del código.

3. **Ejecución del pipeline:**
   - Jenkins ejecuta el `Jenkinsfile`:
     - Instala dependencias (`npm install`).
     - Ejecuta pruebas (`npm test`).
   - Muestra los resultados en la interfaz de Jenkins.

## Ejemplo de configuración básica en Jenkins

1. Crear un nuevo **Job** tipo "Pipeline".
2. En la sección **Pipeline**, seleccionar "Pipeline script from SCM".
3. Elegir **Git** y poner la URL de tu repositorio de GitHub.
4. Jenkins descargará el código y ejecutará el `Jenkinsfile` automáticamente en cada cambio.

---

**Nota:** Esta integración permite validar el código de forma continua y automática, asegurando calidad y funcionalidad en cada actualización.
