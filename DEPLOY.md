# MusicaApp - Aplicación de Música MP3

Una aplicación web para reproducir, subir y gestionar canciones MP3 en línea.

## Características

- 🎵 Reproductor de música con controles completos
- 📤 Subir canciones MP3
- 📋 Crear playlists personalizadas
- 🔍 Buscar y filtrar canciones
- 🌍 Acceso compartido para todos los usuarios
- 📱 Responsive (funciona en móviles y escritorio)
- ☁️ Almacenamiento en MongoDB

## Desplegar en Netlify

1. **Conecta tu repositorio GitHub**
2. **Netlify detectará automáticamente:**
   - Build command: `cd backend && npm install`
   - Publish directory: `.` (raíz del proyecto)

3. **Variables de entorno a configurar en Netlify:**
   - `MONGODB_URI`: Tu conexión a MongoDB Atlas
   - `JWT_SECRET`: Una clave secreta para tokens
   - `CORS_ORIGIN`: Tu URL de Netlify

## Instalación Local

```bash
# Instalar dependencias del backend
cd backend
npm install

# Iniciar servidor
npm start

# Abrir en navegador
http://localhost:3000
```

## Tecnologías

- Frontend: HTML5, CSS3, JavaScript Vanilla
- Backend: Node.js, Express
- Base de Datos: MongoDB
- Autenticación: JWT
- Almacenamiento: Local (backend/uploads/)

## Uso

1. Ingresa tu nombre en el modal
2. Ve a "Subir MP3" y carga tus canciones
3. Las canciones aparecen en "Inicio" y en "Destacadas"
4. Crea playlists en "Mis Playlists"
5. Usa los controles del reproductor para escuchar

## Licencia

MIT
