
# 🚀 Comunidad Conecta - Guía de Despliegue Paso a Paso

Sigue estos pasos para obtener tu **URL permanente** y que todos los vecinos puedan usar la aplicación.

## Paso 1: Subir el código a GitHub

### Opción A: Usando la web de GitHub (La más sencilla)
1. Entra en [GitHub.com](https://github.com) e inicia sesión.
2. Haz clic en el botón **"New"** (Verde) para crear un nuevo repositorio.
3. Ponle de nombre `comunidad-conecta` y haz clic en **"Create repository"**.
4. En la pantalla que aparece, busca el enlace que dice **"uploading an existing file"**.
5. **Arrastra todos los archivos** de este proyecto (excepto carpetas pesadas como .next si existen) al recuadro.
6. Haz clic en **"Commit changes"**.

### Opción B: Usando la Terminal (Comandos Git)
Abre la terminal en la carpeta de este proyecto y escribe estos comandos uno por uno:

```bash
# 1. Iniciar Git en la carpeta
git init

# 2. Agregar todos los archivos (¡No olvides el punto!)
git add .

# 3. Guardar cambios con un mensaje
git commit -m "Primer despliegue de Comunidad Conecta"

# 4. Cambiar nombre de la rama a main
git branch -M main

# 5. Conectar con tu repositorio 
# (Copia la URL que te dio GitHub al crear el repo, será algo como https://github.com/TU_USUARIO/comunidad-conecta.git)
git remote add origin https://github.com/TU_USUARIO/comunidad-conecta.git

# 6. Subir el código definitivamente
git push -u origin main
```

## Paso 2: Conectar GitHub con Firebase App Hosting
1. Entra en la [Consola de Firebase](https://console.firebase.google.com/).
2. Selecciona tu proyecto **comunidad-conecta**.
3. En el menú lateral izquierdo, ve a **Build (Construir) > App Hosting**.
4. Haz clic en el botón **Get Started (Comenzar)**.
5. Haz clic en **Connect to GitHub**.
   - *Se abrirá una ventana de GitHub. Autoriza a Firebase para ver tus repositorios.*
6. Selecciona tu cuenta y el repositorio `comunidad-conecta`.

## Paso 3: Configuración y Despliegue
1. En "Root Directory", déjalo vacío (o pon `/`).
2. En "App ID", elige un nombre (ej. `comunidad-app`).
3. Haz clic en **Finish and Deploy**.

## Paso 4: Tu URL Permanente
- Firebase empezará a construir tu sitio (tarda unos 3-5 minutos).
- Al terminar, verás un enlace azul (ej. `https://comunidad-conecta.web.app`). **¡Esa es tu URL oficial!**

---
**¿Cómo saber mi usuario de GitHub?**
Entra en GitHub.com, haz clic en tu foto (arriba a la derecha) y el nombre que aparece debajo en negrita (o en la URL `github.com/tu-usuario`) es tu nombre de usuario.
