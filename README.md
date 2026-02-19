
# 🚀 Comunidad Conecta - Guía de Despliegue Paso a Paso

Sigue estos pasos para obtener tu **URL permanente** y que todos los vecinos puedan usar la aplicación.

## Paso 1: Crear el repositorio en GitHub (CRÍTICO)
1. Entra en [GitHub.com](https://github.com) e inicia sesión.
2. Haz clic en el botón **"New"** (Verde) o ve a [github.com/new](https://github.com/new).
3. **Nombre del repositorio:** `comunidad-conecta`
4. **IMPORTANTE:** No marques ninguna casilla (ni README, ni .gitignore). Haz clic en **"Create repository"**.
5. Verás una pantalla con una URL que termina en `.git`. **Cópiala**.

## Paso 2: Subir el código desde la Terminal
Abre la terminal en la carpeta de este proyecto y escribe estos comandos:

```bash
# 1. Iniciar Git
git init

# 2. Agregar archivos
git add .

# 3. Guardar cambios
git commit -m "Primer despliegue"

# 4. Rama principal
git branch -M main

# 5. Conectar (Si te da error "remote origin already exists", escribe primero: git remote remove origin)
# Sustituye LA_URL_COPIADA por la que copiaste en el Paso 1
git remote add origin LA_URL_COPIADA

# 6. Subir código
git push -u origin main
```

## Paso 3: Activar en la Consola de Firebase
1. Entra en la [Consola de Firebase](https://console.firebase.google.com/).
2. Ve a **Build (Construir) > App Hosting**.
3. Haz clic en **Get Started** y luego en **Connect to GitHub**.
4. Selecciona tu repositorio `comunidad-conecta`.
5. Haz clic en **Finish and Deploy**.

---
### 💡 ¿Te sale el error "no consigue... .git"?
Significa que el Paso 1 no se completó o la URL es incorrecta. Asegúrate de haber hecho clic en "Create repository" en la web de GitHub antes de ejecutar los comandos de la terminal.
