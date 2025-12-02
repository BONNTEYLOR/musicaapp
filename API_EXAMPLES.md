## API Examples - MusicaApp

Este archivo contiene ejemplos de cómo usar la API de MusicaApp con curl o Postman.

### 🔐 AUTENTICACIÓN

#### Registrarse
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@example.com",
    "username": "miusuario",
    "password": "micontraseña123"
  }'
```

Respuesta:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "usuario@example.com",
    "username": "miusuario"
  }
}
```

#### Iniciar Sesión
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@example.com",
    "password": "micontraseña123"
  }'
```

#### Cerrar Sesión
```bash
curl -X POST http://localhost:3000/api/auth/logout \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### Eliminar Cuenta
```bash
curl -X DELETE http://localhost:3000/api/auth/delete-account \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

### 🎵 CANCIONES

#### Obtener Todas mis Canciones
```bash
curl http://localhost:3000/api/songs \
  -H "Authorization: Bearer YOUR_TOKEN"
```

Respuesta:
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Mi Canción Favorita",
    "artist": "Artista Genial",
    "album": "Álbum Épico",
    "duration": 210,
    "plays": 5,
    "downloads": 2,
    "filesize": 5242880,
    "createdAt": "2024-01-15T10:30:00Z"
  }
]
```

#### Obtener Canción Específica
```bash
curl http://localhost:3000/api/songs/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### Subir Canción MP3
```bash
curl -X POST http://localhost:3000/api/songs \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "file=@mi_cancion.mp3" \
  -F "title=Mi Canción" \
  -F "artist=Mi Artista" \
  -F "album=Mi Álbum"
```

#### Actualizar Metadatos de Canción
```bash
curl -X PUT http://localhost:3000/api/songs/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Nuevo Título",
    "artist": "Nuevo Artista",
    "album": "Nuevo Álbum"
  }'
```

#### Eliminar Canción
```bash
curl -X DELETE http://localhost:3000/api/songs/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### Descargar Canción
```bash
curl http://localhost:3000/api/songs/507f1f77bcf86cd799439011/download \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -o mi_cancion.mp3
```

#### Transmitir Canción (Streaming)
```bash
# En el navegador o reproductor:
GET http://localhost:3000/api/songs/507f1f77bcf86cd799439011/stream
Authorization: Bearer YOUR_TOKEN
```

---

### 📋 PLAYLISTS

#### Obtener Todas mis Playlists
```bash
curl http://localhost:3000/api/playlists \
  -H "Authorization: Bearer YOUR_TOKEN"
```

Respuesta:
```json
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Mi Playlist Favorita",
    "description": "Las mejores canciones",
    "songs": ["507f1f77bcf86cd799439011"],
    "createdAt": "2024-01-15T10:30:00Z"
  }
]
```

#### Obtener Playlist Específica
```bash
curl http://localhost:3000/api/playlists/507f1f77bcf86cd799439012 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### Crear Nueva Playlist
```bash
curl -X POST http://localhost:3000/api/playlists \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Mis Éxitos",
    "description": "Canciones que me encanta escuchar"
  }'
```

#### Actualizar Playlist
```bash
curl -X PUT http://localhost:3000/api/playlists/507f1f77bcf86cd799439012 \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Nuevo Nombre",
    "description": "Nueva descripción"
  }'
```

#### Eliminar Playlist
```bash
curl -X DELETE http://localhost:3000/api/playlists/507f1f77bcf86cd799439012 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### Añadir Canción a Playlist
```bash
curl -X POST http://localhost:3000/api/playlists/507f1f77bcf86cd799439012/songs/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

#### Eliminar Canción de Playlist
```bash
curl -X DELETE http://localhost:3000/api/playlists/507f1f77bcf86cd799439012/songs/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

### 🧪 PRUEBA RÁPIDA CON POSTMAN

1. **Importar variables de entorno:**
   ```
   {
     "baseUrl": "http://localhost:3000/api",
     "token": ""
   }
   ```

2. **Registrarse:** POST `/auth/register`
   ```json
   {
     "email": "test@example.com",
     "username": "testuser",
     "password": "password123"
   }
   ```
   Guardar el token en la variable `{{token}}`

3. **Crear Playlist:** POST `/playlists`
   ```json
   {
     "name": "Test Playlist",
     "description": "Playlist de prueba"
   }
   ```

4. **Subir Canción:** POST `/songs`
   - Body: form-data
   - file: (seleccionar mp3)
   - title: "Canción de Prueba"
   - artist: "Artista de Prueba"

---

### 📊 CÓDIGOS DE RESPUESTA

| Código | Significado |
|--------|-------------|
| 200 | OK - Solicitud exitosa |
| 201 | Created - Recurso creado |
| 400 | Bad Request - Datos inválidos |
| 401 | Unauthorized - Token inválido o faltante |
| 404 | Not Found - Recurso no encontrado |
| 500 | Server Error - Error del servidor |

---

### 🔒 NOTAS DE SEGURIDAD

- El token JWT se incluye en el header: `Authorization: Bearer TOKEN`
- El token expira en 7 días
- Solo puedes acceder a tus propias canciones y playlists
- Las contraseñas se hashean antes de guardarse

---

### 💡 TIPS

1. Guarda el token después de login/register
2. Incluye el token en todas las solicitudes autenticadas
3. Los IDs de MongoDB tienen formato: `507f1f77bcf86cd799439011`
4. Los errores devuelven un mensaje descriptivo
5. Todos los datos se validan en el servidor

---

¡Listo para probar la API! 🚀
