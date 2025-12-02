# 🎵 MusicaApp - Guía de Instalación Rápida

## 📋 Resumen Rápido

Esta es una aplicación completa de reproducción de música MP3 con:
- ✅ Frontend moderno estilo Spotify
- ✅ Backend con Node.js + MongoDB
- ✅ Autenticación segura
- ✅ Subida de MP3
- ✅ Reproductor completo
- ✅ Playlists personalizadas
- ✅ Datos privados (solo tú ves tus canciones)

---

## 🚀 Inicio Rápido en 5 Minutos

### Paso 1: Instalar MongoDB

**Windows:**
1. Ir a https://www.mongodb.com/try/download/community
2. Descargar versión Windows
3. Ejecutar instalador y seguir instrucciones
4. MongoDB se ejecutará como servicio automáticamente

**Verificar:**
```
mongod --version
```

### Paso 2: Instalar Dependencias del Backend

```bash
cd C:\Users\Acer\Desktop\MUSIC\backend
npm install
```

### Paso 3: Iniciar el Backend

```bash
npm start
```

Deberías ver:
```
✓ Conectado a MongoDB
🎵 MusicaApp Backend 🎵
Servidor ejecutándose en: http://localhost:3000
```

### Paso 4: Abrir la App en el Navegador

Opción A - Si tienes Python:
```bash
cd C:\Users\Acer\Desktop\MUSIC
python -m http.server 8000
```
Luego abrir: http://localhost:8000

Opción B - Directamente:
Abre el archivo `index.html` en tu navegador

---

## 📝 Primer Uso

1. **Registrarse:**
   - Email: tu@email.com
   - Usuario: tunombre
   - Contraseña: (mínimo 6 caracteres)

2. **Subir Canciones:**
   - Ve a "Subir MP3"
   - Arrastra archivos .mp3 o haz clic para seleccionar
   - ¡Listo! Las canciones se guardarán

3. **Reproducir:**
   - Ve a "Inicio"
   - Haz clic en cualquier canción
   - Usa los controles del reproductor

---

## 🔧 Estructura de Carpetas

```
MUSIC/
├── index.html                 # Frontend
├── styles.css
├── js/                        # Lógica del frontend
│   ├── utils.js
│   ├── auth.js
│   ├── player.js
│   ├── library.js
│   ├── upload.js
│   ├── playlists.js
│   └── app.js
│
├── backend/                   # Servidor Node.js
│   ├── server.js
│   ├── package.json
│   ├── .env
│   ├── models/                # Modelos de datos
│   ├── routes/                # Rutas de API
│   ├── controllers/           # Lógica de negocio
│   ├── middleware/            # Middleware
│   └── uploads/               # Almacenamiento de MP3s
│
└── README.md                  # Documentación completa
```

---

## ⚙️ Archivo .env

Ubicado en: `backend/.env`

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/musicaapp
JWT_SECRET=musicaapp_super_secret_key_2024
CORS_ORIGIN=*
MAX_FILE_SIZE=104857600
UPLOAD_FOLDER=./uploads
NODE_ENV=development
```

---

## 🎮 Características

### Reproductor
- ▶️ Play/Pause
- ⏭️ Siguiente
- ⏮️ Anterior
- 🔁 Repetir (todas, una, ninguna)
- 🔊 Control de volumen
- 📊 Barra de progreso

### Biblioteca
- 🔍 Búsqueda en tiempo real
- 🔤 Ordenar alfabéticamente
- 📅 Ordenar por fecha
- 📈 Ordenar por más escuchadas
- 📊 Estadísticas de almacenamiento

### Playlists
- ➕ Crear nuevas playlists
- 📝 Editar nombre/descripción
- ➕ Añadir canciones
- ❌ Eliminar canciones
- 🗑️ Eliminar playlists

### Descargas
- ⬇️ Descargar canciones
- 📤 Subir MP3 (solo .mp3 válidos)
- 🔒 Almacenamiento privado

---

## 🐛 Solución de Problemas

### "Cannot POST /api/auth/login"
→ El backend no está corriendo. Ejecuta `npm start` en la carpeta backend

### "Connection to MongoDB failed"
→ MongoDB no está corriendo. En Windows, abre Services y busca "MongoDB"

### "CORS error"
→ Verifica que estés en http://localhost:8000 (o similar)

### El archivo no se sube
→ Asegúrate de que sea un .mp3 válido (no corrupto)

### "Storage quota exceeded"
→ Elimina algunas canciones o aumenta MAX_FILE_SIZE en .env

---

## 📡 API Endpoints

### Autenticación
```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
DELETE /api/auth/delete-account
```

### Canciones
```
GET    /api/songs
POST   /api/songs
GET    /api/songs/:id
PUT    /api/songs/:id
DELETE /api/songs/:id
GET    /api/songs/:id/download
GET    /api/songs/:id/stream
```

### Playlists
```
GET    /api/playlists
POST   /api/playlists
GET    /api/playlists/:id
PUT    /api/playlists/:id
DELETE /api/playlists/:id
POST   /api/playlists/:id/songs/:songId
DELETE /api/playlists/:id/songs/:songId
```

---

## 🎨 Personalización

### Cambiar Colores
Edita `styles.css`, busca `:root`:
```css
:root {
    --primary-color: #1db954;  /* Verde Spotify */
    --secondary-color: #191414; /* Negro */
    --danger-color: #e74c3c;   /* Rojo */
}
```

### Cambiar Tamaño Máximo de Archivo
En `backend/.env`:
```
MAX_FILE_SIZE=104857600  # 100MB (aumenta si quieres)
```

### Cambiar Puerto del Servidor
En `backend/.env`:
```
PORT=3000  # Cambia a otro puerto si necesitas
```

---

## 📚 Tecnologías Utilizadas

**Frontend:**
- HTML5
- CSS3 (Grid, Flexbox)
- JavaScript Vanilla
- IndexedDB (para almacenamiento local)

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (autenticación)
- Multer (carga de archivos)

**Base de Datos:**
- MongoDB (canciones, usuarios, playlists)
- IndexedDB (caché local del cliente)

---

## 🔐 Seguridad

- ✅ Contraseñas hasheadas con bcryptjs
- ✅ Tokens JWT para autenticación
- ✅ Validación de archivos MP3
- ✅ Datos privados (cada usuario solo ve sus datos)
- ✅ CORS configurado
- ✅ Límites de tamaño de archivo

---

## 💾 Almacenamiento

- **Canciones:** Se guardan en `backend/uploads/`
- **Metadatos:** MongoDB
- **Caché local:** IndexedDB del navegador

Cada usuario tiene acceso solo a sus propias canciones.

---

## 🚀 Próximas Mejoras Sugeridas

- 🎤 Soporte para más formatos (WAV, FLAC, OGG)
- ☁️ Sincronización en la nube
- 👥 Compartir playlists
- 💬 Comentarios en canciones
- 🎯 Recomendaciones personalizadas
- 📱 App mobile
- 🎵 Análisis de música
- 🎨 Temas personalizables

---

## 📞 Soporte

Si tienes problemas:
1. Verifica la consola del navegador (F12)
2. Verifica los logs del servidor
3. Asegúrate de que MongoDB está corriendo
4. Recarga la página (Ctrl+F5)

---

¡Disfruta tu MusicaApp! 🎵

Creado con ❤️ para amantes de la música
