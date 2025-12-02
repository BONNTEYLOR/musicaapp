# 📁 Estructura Completa del Proyecto

## Árbol de Directorios

```
MUSIC/
│
├── 📄 index.html                      # Página principal (frontend)
├── 📄 styles.css                      # Estilos CSS (tema Spotify)
├── 📄 README.md                       # Documentación completa
├── 📄 INICIO_RAPIDO.md               # Guía de instalación rápida
├── 📄 FAQ.md                          # Preguntas frecuentes
├── 📄 API_EXAMPLES.md                # Ejemplos de API
├── 📄 INSTALAR.bat                   # Script de instalación (Windows)
│
├── 📁 js/                            # Módulos JavaScript del frontend
│   ├── utils.js                      # Funciones de utilidad
│   ├── auth.js                       # Módulo de autenticación
│   ├── player.js                     # Módulo del reproductor
│   ├── library.js                    # Módulo de librería
│   ├── upload.js                     # Módulo de carga
│   ├── playlists.js                  # Módulo de playlists
│   └── app.js                        # Módulo principal
│
└── 📁 backend/                       # Servidor Node.js
    ├── server.js                     # Servidor principal
    ├── package.json                  # Dependencias
    ├── .env                          # Variables de entorno
    │
    ├── 📁 models/                    # Modelos de MongoDB
    │   ├── User.js                   # Esquema de usuario
    │   ├── Song.js                   # Esquema de canción
    │   └── Playlist.js               # Esquema de playlist
    │
    ├── 📁 routes/                    # Rutas de API
    │   ├── auth.js                   # Rutas de autenticación
    │   ├── songs.js                  # Rutas de canciones
    │   └── playlists.js              # Rutas de playlists
    │
    ├── 📁 controllers/               # Lógica de negocio
    │   ├── authController.js         # Lógica de auth
    │   ├── songController.js         # Lógica de canciones
    │   └── playlistController.js     # Lógica de playlists
    │
    ├── 📁 middleware/                # Middleware de Express
    │   ├── auth.js                   # Verificación de JWT
    │   └── upload.js                 # Configuración de multer
    │
    ├── 📁 uploads/                   # Almacenamiento de MP3s
    │   └── (archivos MP3 subidos)
    │
    └── 📁 node_modules/              # Dependencias instaladas
        └── (se genera con npm install)
```

---

## 📋 Descripción de Archivos

### Frontend

#### `index.html`
- Estructura HTML de la aplicación
- Contiene todas las secciones (librería, upload, playlists, perfil)
- Define modales (autenticación, playlists, cola, detalles)
- Incluye referencias a CSS y JS

#### `styles.css`
- Estilos CSS completos (7000+ líneas)
- Tema oscuro estilo Spotify
- Responsive (desktop, tablet, móvil)
- Animations y transiciones suaves
- Variables CSS para temas personalizables

### Módulos JavaScript

#### `js/utils.js` (500+ líneas)
- Clase `API` para comunicación con backend
- Clase `Database` para IndexedDB
- Funciones de utilidad:
  - `showToast()` - Notificaciones
  - `formatTime()` - Formato de tiempo
  - `formatFileSize()` - Formato de tamaño
  - `generateId()` - ID único
  - `isValidMP3()` - Validación de MP3
  - `downloadFile()` - Descargas
  - Y más...

#### `js/auth.js` (200+ líneas)
- Clase `AuthManager`
- Gestión de login/registro
- Validación de email
- Gestión de tokens JWT
- Manejo de sesión

#### `js/player.js` (500+ líneas)
- Clase `MusicPlayer`
- Control de reproducción
- Controles: play, pause, next, prev, repeat
- Gestión de volumen
- Cola de reproducción
- Descargas y compartir

#### `js/library.js` (300+ líneas)
- Clase `MusicLibrary`
- Carga y renderización de canciones
- Filtros y búsqueda
- Eliminación de canciones
- Estadísticas del perfil

#### `js/upload.js` (250+ líneas)
- Clase `UploadManager`
- Drag & drop
- Validación de MP3
- Carga de archivos
- Extracción de metadatos

#### `js/playlists.js` (300+ líneas)
- Clase `PlaylistManager`
- Crear/editar/eliminar playlists
- Añadir/quitar canciones
- Renderización de playlists

#### `js/app.js` (100+ líneas)
- Clase `App`
- Navegación entre páginas
- Inicialización de módulos
- Gestor general

### Backend

#### `backend/server.js`
- Configuración de Express
- Conexión a MongoDB
- Middleware (CORS, JSON, etc.)
- Rutas principales
- Manejo de errores

#### `backend/package.json`
- Dependencias:
  - `express` - Framework web
  - `cors` - CORS
  - `mongoose` - ODM para MongoDB
  - `bcryptjs` - Hash de contraseñas
  - `jsonwebtoken` - JWT
  - `multer` - Carga de archivos
  - `express-validator` - Validación

#### `backend/.env`
- `PORT` - Puerto del servidor
- `MONGODB_URI` - URI de MongoDB
- `JWT_SECRET` - Clave secreta JWT
- `CORS_ORIGIN` - Origen CORS
- `MAX_FILE_SIZE` - Tamaño máximo
- `UPLOAD_FOLDER` - Carpeta de uploads

### Modelos (MongoDB)

#### `models/User.js`
```javascript
{
  username: String,        // Nombre único del usuario
  email: String,          // Email único
  password: String,       // Contraseña hasheada
  createdAt: Date,        // Fecha de creación
  updatedAt: Date,        // Última actualización
  totalStorage: Number    // Almacenamiento usado
}
```

#### `models/Song.js`
```javascript
{
  title: String,          // Título de la canción
  artist: String,         // Artista
  album: String,          // Álbum
  duration: Number,       // Duración en segundos
  userId: ObjectId,       // Usuario propietario
  filename: String,       // Nombre del archivo
  filepath: String,       // Ruta del archivo
  filesize: Number,       // Tamaño en bytes
  mimetype: String,       // Tipo MIME
  plays: Number,          // Contador de reproducciones
  downloads: Number,      // Contador de descargas
  createdAt: Date,        // Fecha de subida
  updatedAt: Date         // Última actualización
}
```

#### `models/Playlist.js`
```javascript
{
  name: String,           // Nombre de la playlist
  description: String,    // Descripción
  userId: ObjectId,       // Usuario propietario
  songs: [ObjectId],      // Array de IDs de canciones
  createdAt: Date,        // Fecha de creación
  updatedAt: Date         // Última actualización
}
```

### Rutas (API)

#### `routes/auth.js`
- `POST /api/auth/register` - Registrarse
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/logout` - Cerrar sesión
- `DELETE /api/auth/delete-account` - Eliminar cuenta

#### `routes/songs.js`
- `GET /api/songs` - Obtener todas mis canciones
- `GET /api/songs/:id` - Obtener canción
- `POST /api/songs` - Subir canción
- `PUT /api/songs/:id` - Actualizar canción
- `DELETE /api/songs/:id` - Eliminar canción
- `GET /api/songs/:id/download` - Descargar
- `GET /api/songs/:id/stream` - Reproducir en streaming

#### `routes/playlists.js`
- `GET /api/playlists` - Obtener mis playlists
- `GET /api/playlists/:id` - Obtener una
- `POST /api/playlists` - Crear
- `PUT /api/playlists/:id` - Actualizar
- `DELETE /api/playlists/:id` - Eliminar
- `POST /api/playlists/:id/songs/:songId` - Añadir canción
- `DELETE /api/playlists/:id/songs/:songId` - Quitar canción

### Controllers

#### `controllers/authController.js`
- `register()` - Registrar nuevo usuario
- `login()` - Autenticar usuario
- `logout()` - Limpiar sesión
- `deleteAccount()` - Eliminar cuenta del usuario

#### `controllers/songController.js`
- `getSongs()` - Obtener canciones del usuario
- `getSongById()` - Obtener una canción
- `uploadSong()` - Procesar carga
- `updateSong()` - Actualizar metadatos
- `deleteSong()` - Eliminar canción
- `downloadSong()` - Permitir descarga
- `streamSong()` - Streaming de audio

#### `controllers/playlistController.js`
- `getPlaylists()` - Obtener playlists
- `getPlaylistById()` - Obtener una
- `createPlaylist()` - Crear nueva
- `updatePlaylist()` - Actualizar
- `deletePlaylist()` - Eliminar
- `addSongToPlaylist()` - Añadir canción
- `removeSongFromPlaylist()` - Quitar canción

### Middleware

#### `middleware/auth.js`
- `verifyToken()` - Verificar JWT
- Protege rutas autenticadas

#### `middleware/upload.js`
- Configuración de multer
- Validación de MP3
- Límites de tamaño
- Almacenamiento

---

## 🔄 Flujo de Datos

### Registro/Login
```
Usuario → Frontend (HTML/JS) → Backend API 
→ MongoDB (guardar usuario) → JWT token 
→ Frontend (guardar en localStorage)
```

### Subir Canción
```
Usuario selecciona MP3 → Validación (frontend)
→ Envío multipart → Backend (validar MP3)
→ Guardar archivo en /uploads → Guardar en MongoDB
→ Respuesta al frontend
```

### Reproducir Canción
```
Usuario hace clic → Frontend busca en IndexedDB
→ Si no está, solicita al backend
→ Backend busca en MongoDB y /uploads
→ Streaming de audio → Frontend reproduce
```

---

## 💾 Almacenamiento

### Frontend
- **localStorage:** Tokens, preferencias
- **IndexedDB:** Cache de canciones, metadatos locales

### Backend
- **MongoDB:** Usuarios, metadatos de canciones, playlists
- **Filesystem:** Archivos MP3 en `/uploads`

---

## 🔐 Flujo de Autenticación

```
1. Usuario se registra
   ↓
2. Contraseña hasheada con bcryptjs
   ↓
3. Guardada en MongoDB
   ↓
4. Usuario inicia sesión
   ↓
5. Contraseña comparada
   ↓
6. JWT generado (7 días)
   ↓
7. Token almacenado en localStorage
   ↓
8. Cada solicitud incluye: Authorization: Bearer TOKEN
   ↓
9. Backend verifica token
   ↓
10. Si válido, devuelve datos; si no, rechaza
```

---

## 📊 Tamaños Aproximados

- `index.html`: ~25 KB
- `styles.css`: ~35 KB
- `js/` (total): ~80 KB
- `backend/server.js`: ~5 KB
- `backend/models/`: ~5 KB
- `backend/routes/`: ~10 KB
- `backend/controllers/`: ~25 KB
- `backend/middleware/`: ~5 KB

---

## 🚀 Orden de Ejecución

1. **Backend se inicia:**
   - Conecta a MongoDB
   - Carga rutas
   - Espera solicitudes

2. **Frontend se carga:**
   - IndexedDB se inicializa
   - Comprueba si hay token
   - Muestra login/app

3. **Usuario se autentica:**
   - Entra token en localStorage
   - Se carga librería de canciones
   - Se cargan playlists

4. **Interacción del usuario:**
   - Reproducir, subir, crear playlists
   - Todo se sincroniza con backend

---

¡Estructura lista para escala y mantenimiento! 🎵
