# ❓ Preguntas Frecuentes - MusicaApp

## Instalación y Configuración

### P: ¿Qué necesito para ejecutar MusicaApp?
**R:** Necesitas:
- Node.js v16+ (descargar de https://nodejs.org/)
- MongoDB v4.4+ (descargar de https://www.mongodb.com/)
- Un navegador moderno (Chrome, Firefox, Safari, Edge)

### P: ¿Cómo instalo Node.js?
**R:** 
1. Ve a https://nodejs.org/
2. Descarga la versión LTS
3. Ejecuta el instalador
4. Sigue los pasos (acepta todas las opciones)
5. Abre una terminal nueva y verifica: `node --version`

### P: ¿Cómo instalo MongoDB?
**R:**
1. Ve a https://www.mongodb.com/try/download/community
2. Descarga Windows
3. Ejecuta el instalador
4. Marca "Install MongoDB as a Service"
5. Deja que finalice

### P: ¿Puedo usar MongoDB Atlas (en la nube)?
**R:** Sí! Cambia la variable MONGODB_URI en backend/.env:
```env
MONGODB_URI=mongodb+srv://usuario:contraseña@cluster.mongodb.net/musicaapp
```
Registrate en https://www.mongodb.com/cloud/atlas

### P: ¿Qué significa el error "Cannot find module 'express'"?
**R:** No has instalado las dependencias. Ejecuta:
```bash
cd backend
npm install
```

---

## Ejecución

### P: ¿Cómo inicio la aplicación?
**R:**
1. Abre 2 terminales
2. Terminal 1: `cd backend` → `npm start`
3. Terminal 2: Abre index.html en el navegador
4. O usa: `python -m http.server 8000`

### P: Cuando ejecuto npm start, dice "Port 3000 already in use"
**R:** Otro programa está usando el puerto 3000. Opciones:
1. Cierra el programa que lo está usando
2. Cambia el puerto en backend/.env: `PORT=3001`
3. Mata el proceso: `netstat -ano | findstr :3000`

### P: ¿Cómo sé que MongoDB está corriendo?
**R:** 
1. Abre "Services" (services.msc)
2. Busca "MongoDB"
3. Si está "Running" está bien
4. O ejecuta: `mongod --version`

### P: "Connection to MongoDB failed"
**R:** MongoDB no está corriendo:
1. Abre Services (services.msc)
2. Busca "MongoDB"
3. Si está detenido, haz clic derecho → Start
4. Si no aparece, reinstala MongoDB

---

## Uso de la Aplicación

### P: ¿Qué tipo de archivos puedo subir?
**R:** Solo archivos MP3 válidos. Requisitos:
- Extensión: .mp3
- Tamaño: máximo 100 MB (configurable)
- Formato: MPEG Audio

### P: ¿Por qué me dice "No es un MP3 válido"?
**R:** Posibles causas:
1. El archivo no tiene extensión .mp3
2. El archivo está corrupto
3. No es realmente un MP3

**Solución:**
- Verifica que el archivo sea un MP3 válido
- Intenta con otro archivo
- Aumenta MAX_FILE_SIZE en backend/.env si el archivo es muy grande

### P: ¿Dónde se guardan mis canciones?
**R:** 
- Los archivos MP3 se guardan en: `backend/uploads/`
- Los metadatos se guardan en MongoDB
- Solo tú puedes acceder a tus canciones

### P: ¿Puedo compartir mis playlists con otros?
**R:** No en esta versión, pero puedes:
- Descargar las canciones
- Compartir el enlace de la app (cada usuario ve solo sus datos)
- En futuras versiones habrá compartir de playlists

### P: ¿Cómo busco canciones?
**R:** Usa la barra de búsqueda en la parte superior:
- Busca por título
- Busca por artista
- Se actualiza en tiempo real

### P: ¿Cómo ordeno mis canciones?
**R:** Usa el filtro en la página "Inicio":
- Todas (recientes primero por defecto)
- Recientes
- Alfabético
- Más escuchadas

### P: ¿Puedo descargar mis canciones?
**R:** Sí! Durante la reproducción:
1. Haz clic en el botón de descarga (icono de flecha)
2. O ve a la canción y haz clic en "Descargar"

---

## Autenticación y Seguridad

### P: ¿Mis canciones son privadas?
**R:** Completamente! 
- Solo tú puedes ver tus canciones
- Solo tú puedes descargarlas
- Nadie más puede acceder a tu cuenta

### P: ¿Qué pasa si olvido mi contraseña?
**R:** 
- Actualmente no hay recuperación de contraseña
- Tendrías que usar otra dirección email para registrarte de nuevo
- (Próxima mejora: recuperar contraseña por email)

### P: ¿Es segura la app?
**R:** Sí:
- Contraseñas hasheadas con bcryptjs
- Tokens JWT para autenticación
- Validación de todos los datos
- CORS habilitado
- Solo acceso a tus propios datos

### P: ¿Qué es ese token JWT?
**R:** Es una contraseña temporal que se genera al iniciar sesión:
- Válida por 7 días
- Se envía en cada solicitud
- Nadie más puede usarla

---

## Reproducción y Controles

### P: ¿Qué hace el botón "Repetir"?
**R:** Tiene 3 modos:
1. Ninguno (gris) - No repetir
2. Todas (verde) - Repetir toda la lista
3. Una (verde con "1") - Repetir la canción actual

### P: ¿Cómo veo la cola de reproducción?
**R:** Haz clic en el botón "Cola" (icono con número):
- Muestra todas las canciones en la cola
- Haz clic en una para reproducir
- Puedes eliminar canciones de la cola

### P: El reproductor no funciona
**R:** 
1. Verifica que al menos hayas subido una canción
2. Recarga la página (F5)
3. Abre la consola (F12) para ver errores
4. Verifica que el backend esté corriendo

### P: ¿Por qué la canción salta?
**R:** Posibles causas:
1. Archivo MP3 corrupto
2. Problemas de conexión
3. Problemas de memoria
**Solución:** Intenta con otro MP3

---

## Base de Datos

### P: ¿Dónde puedo ver mis datos en MongoDB?
**R:** Usa MongoDB Compass:
1. Descargar de https://www.mongodb.com/products/compass
2. Conecta a: mongodb://localhost:27017
3. Ve la base de datos "musicaapp"

### P: ¿Puedo hacer backup de mis canciones?
**R:** Sí:
1. Exporta MongoDB: `mongodump --db musicaapp`
2. Los archivos MP3 están en `backend/uploads/`
3. O descarga desde la app

### P: ¿Cómo restauro un backup?
**R:**
1. Restaura MongoDB: `mongorestore --db musicaapp dump/musicaapp`
2. Copia los archivos MP3 a `backend/uploads/`

---

## Personalización

### P: ¿Cómo cambio los colores?
**R:** Edita `styles.css`:
```css
:root {
    --primary-color: #1db954;    /* Verde Spotify */
    --secondary-color: #191414;   /* Negro */
}
```

### P: ¿Cómo cambio el nombre de la app?
**R:** 
1. En `index.html`: cambia `<title>`
2. En `styles.css`: busca `.logo` y cambia el texto

### P: ¿Puedo usar otro puerto?
**R:** Sí, en `backend/.env`:
```env
PORT=3001
```

### P: ¿Cómo aumento el límite de tamaño de archivo?
**R:** En `backend/.env`:
```env
MAX_FILE_SIZE=524288000  # 500MB en lugar de 100MB
```

---

## Problemas Comunes

### P: Error "CORS policy"
**R:** Verifica:
1. Backend está corriendo en puerto 3000
2. Frontend está en puerto 8000 (u otro)
3. CORS está configurado correctamente en .env

### P: Error "Cannot read property 'userId' of null"
**R:** No estás autenticado. Solución:
1. Recarga la página
2. Registrate o inicia sesión
3. Limpia el localStorage: F12 → Application → Clear Storage

### P: Las canciones no se cargan
**R:**
1. Verifica que has subido canciones
2. Recarga la página
3. Abre la consola (F12) para ver errores
4. Verifica que el backend esté corriendo

### P: Se congela la app
**R:**
1. Recarga (F5)
2. Vacía el caché: Ctrl+Shift+Delete
3. Reinicia el backend
4. Reinicia MongoDB

---

## Mejoras Futuras

### P: ¿Qué características vendrán?
**R:** Planeado para futuras versiones:
- 🎤 Soporte para más formatos (WAV, FLAC, OGG)
- ☁️ Sincronización en la nube
- 👥 Compartir playlists
- 🎯 Recomendaciones personalizadas
- 📱 App móvil
- 🎵 Análisis de música
- 💬 Comentarios en canciones

### P: ¿Puedo contribuir?
**R:** ¡Claro! Algunas formas:
1. Reportar bugs
2. Sugerir mejoras
3. Colaborar en código
4. Compartir la app

---

## Más Ayuda

### P: ¿Dónde reporto un bug?
**R:** 
1. Abre la consola (F12)
2. Copia el error
3. Verifica los logs del backend

### P: ¿Hay documentación técnica?
**R:** Sí:
- `README.md` - Documentación completa
- `INICIO_RAPIDO.md` - Guía rápida
- `API_EXAMPLES.md` - Ejemplos de API

### P: ¿Hay video tutorial?
**R:** En desarrollo. Mientras tanto:
1. Lee la documentación
2. Sigue el INICIO_RAPIDO.md
3. Experimenta con la app

---

## ¿No encontraste tu pregunta?

Revisa:
1. La consola (F12)
2. Los logs del backend
3. La documentación
4. Verifica tu conexión a internet

¡La mayoría de problemas se resuelven reiniciando backend y MongoDB!

---

¡Gracias por usar MusicaApp! 🎵
