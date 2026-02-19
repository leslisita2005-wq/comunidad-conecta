
# 🚀 Comunidad Conecta - Guía de Despliegue Paso a Paso

Sigue estos pasos para obtener tu **URL permanente** y que todos los vecinos puedan usar la aplicación.

## Paso 1: Subir el código a GitHub
1. Entra en [GitHub.com](https://github.com) y crea un nuevo repositorio llamado `comunidad-conecta`.
2. Sube los archivos de este proyecto a ese repositorio.

## Paso 2: Conectar GitHub con Firebase
1. Entra en la [Consola de Firebase](https://console.firebase.google.com/).
2. Selecciona tu proyecto **comunidad-conecta**.
3. En el menú lateral izquierdo, ve a **Build (Construir) > App Hosting**.
4. Haz clic en el botón **Get Started (Comenzar)**.
5. Verás un botón que dice **Connect to GitHub (Conectar a GitHub)**. Haz clic en él.
   - *Nota: Se abrirá una ventana emergente de GitHub pidiendo permisos. Acepta la instalación de "Google Cloud Build" en tu cuenta.*
6. Una vez conectado, selecciona tu cuenta de GitHub y luego busca el repositorio `comunidad-conecta` en la lista.

## Paso 3: Configuración del Despliegue
1. Firebase te preguntará por la "Root Directory". Déjalo vacío o pon `/`.
2. En "App ID", pon un nombre corto (ej. `comunidad-app`).
3. Haz clic en **Finish and Deploy (Finalizar y Desplegar)**.

## Paso 4: Tu URL Permanente
- Firebase empezará a construir tu sitio. Esto tarda unos 3-5 minutos.
- Al terminar, aparecerá un enlace azul (ej. `https://comunidad-conecta.web.app`). **¡Esa es tu URL!**

---
### 💡 Solución para restricciones regionales
Si tienes problemas con Google Cloud por estar en Venezuela, **App Hosting** es la mejor opción porque Firebase gestiona internamente la infraestructura de computación, evitando a menudo los bloqueos directos de la consola de GCP.
