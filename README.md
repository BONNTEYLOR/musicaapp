<!-- 
MusicaApp - Documentación Completa de Instalación y Uso

====================
REQUISITOS PREVIOS
====================

1. Node.js (v16 o superior)
   Descargar de: https://nodejs.org/

2. MongoDB (v4.4 o superior)
   Opción A: Instalar localmente de https://www.mongodb.com/try/download/community
   Opción B: Usar MongoDB Atlas (nube) de https://www.mongodb.com/cloud/atlas

3. Postman (opcional, para probar la API)
   Descargar de: https://www.postman.com/downloads/

====================
ESTRUCTURA DEL PROYECTO
====================

MUSIC/
│
├── index.html              # Página principal del frontend
├── styles.css              # Estilos CSS
├── js/
│   ├── utils.js           # Funciones de utilidad
│   ├── auth.js            # Módulo de autenticación
│   ├── player.js          # Módulo del reproductor
│   ├── library.js         # Módulo de librería de canciones
│   ├── upload.js          # Módulo de carga de archivos
│   ├── playlists.js       # Módulo de playlists
│   └── app.js             # Módulo principal de la app
│
├── backend/               # Servidor Node.js (crear carpeta)
│   ├── server.js
│   ├── package.json
│   ├── .env
│   ├── routes/
│   │   └── auth.js
│   │   └── songs.js
│   │   └── playlists.js
│   ├── controllers/
│   │   └── authController.js
│   │   └── songController.js
│   │   └── playlistController.js
│   ├── middleware/
│   │   └── auth.js
│   │   └── upload.js
│   ├── models/
│   │   └── User.js
│   │   └── Song.js
│   │   └── Playlist.js
│   └── uploads/           # Almacenamiento de MP3s

====================
INSTALACIÓN PASO A PASO
====================

1. CREAR LA CARPETA DEL BACKEND

   cd C:\Users\Acer\Desktop\MUSIC
   mkdir backend
   cd backend

2. INICIALIZAR EL PROYECTO NODE

   npm init -y

3. INSTALAR DEPENDENCIAS

   npm install express cors dotenv mongoose bcryptjs jsonwebtoken multer express-validator

4. CREAR ARCHIVO .env

   Crear archivo .env en la carpeta backend con:
   
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/musicaapp
   JWT_SECRET=tu_clave_secreta_super_segura_aqui
   CORS_ORIGIN=*
   MAX_FILE_SIZE=104857600
   UPLOAD_FOLDER=./uploads

5. CREAR ESTRUCTURA DE CARPETAS

   mkdir -p routes controllers middleware models uploads

6. CREAR ARCHIVOS DEL BACKEND

   Ver archivos a continuación

7. INSTALAR MONGODB (si no está instalado)

   Para Windows:
   - Descargar de https://www.mongodb.com/try/download/community
   - Ejecutar el instalador
   - Seguir las instrucciones
   - MongoDB se ejecutará como servicio

   Verificar que está funcionando:
   mongod --version

8. INICIAR LA APLICACIÓN

   Abrir dos terminales:

   Terminal 1 - Backend:
   cd backend
   npm start
   (Debería mostrar: Server running on http://localhost:3000)

   Terminal 2 - Frontend (opcional - si quieres servir con live server):
   Abrir index.html en el navegador
   O usar: python -m http.server 8000 (si tienes Python)

====================
USO DE LA APLICACIÓN
====================

1. ABRIR EN EL NAVEGADOR

   http://localhost:8000 (o la ruta donde tengas el index.html)

2. REGISTRARSE

   - Haz clic en "Registrarse"
   - Completa el formulario con:
     * Email válido
     * Nombre de usuario (mínimo 3 caracteres)
     * Contraseña (mínimo 6 caracteres)
   - Haz clic en "Enviar"

3. INICIAR SESIÓN

   - Usa las credenciales que creaste

4. SUBIR CANCIONES MP3

   - Ve a "Subir MP3"
   - Arrastra archivos MP3 o haz clic para seleccionar
   - Solo se aceptan archivos .mp3
   - Las canciones se guardarán en la base de datos

5. REPRODUCIR CANCIONES

   - Ve a "Inicio"
   - Haz clic en una canción para reproducir
   - Usa los controles del reproductor

6. CREAR PLAYLISTS

   - Ve a "Mis Playlists"
   - Haz clic en "Nueva Playlist"
   - Completa el nombre y descripción

7. AÑADIR CANCIONES A PLAYLISTS

   - Durante la reproducción, haz clic en el botón "+"
   - Selecciona una playlist

8. BUSCAR CANCIONES

   - Usa el buscador en la parte superior
   - Busca por título o artista

====================
CARACTERÍSTICAS PRINCIPALES
====================

✓ Autenticación segura con JWT
✓ Solo puedes ver y editar tus propias canciones (privado)
✓ Carga de archivos MP3
✓ Validación de archivo (solo .mp3)
✓ Reproductor con controles completos
  - Play/Pause
  - Anterior/Siguiente
  - Repetir (una vez, todas, ninguna)
  - Volumen
  - Barra de progreso
✓ Búsqueda de canciones en tiempo real
✓ Playlists personalizadas
✓ Descarga de canciones
✓ Estadísticas de usuario
✓ Diseño moderno estilo Spotify
✓ Base de datos MongoDB
✓ API REST completa

====================
VARIABLES DE ENTORNO (.env)
====================

PORT                 - Puerto del servidor (por defecto: 3000)
MONGODB_URI         - URI de conexión a MongoDB
JWT_SECRET          - Clave secreta para tokens JWT
CORS_ORIGIN         - Origen permitido para CORS
MAX_FILE_SIZE       - Tamaño máximo de archivo en bytes
UPLOAD_FOLDER       - Carpeta para almacenar MP3s

====================
ENDPOINTS DE LA API
====================

AUTENTICACIÓN:
- POST   /api/auth/register       - Registrar usuario
- POST   /api/auth/login          - Iniciar sesión
- POST   /api/auth/logout         - Cerrar sesión
- DELETE /api/auth/delete-account - Eliminar cuenta

CANCIONES:
- GET    /api/songs              - Obtener todas mis canciones
- GET    /api/songs/:id          - Obtener una canción
- POST   /api/songs              - Subir una canción
- PUT    /api/songs/:id          - Actualizar datos de canción
- DELETE /api/songs/:id          - Eliminar una canción
- GET    /api/songs/:id/download - Descargar canción

PLAYLISTS:
- GET    /api/playlists          - Obtener todas mis playlists
- POST   /api/playlists          - Crear nueva playlist
- PUT    /api/playlists/:id      - Actualizar playlist
- DELETE /api/playlists/:id      - Eliminar playlist
- POST   /api/playlists/:id/songs    - Añadir canción a playlist
- DELETE /api/playlists/:id/songs/:songId - Quitar canción de playlist

====================
SOLUCIÓN DE PROBLEMAS
====================

1. "Cannot POST /api/auth/login"
   → Asegúrate de que el backend está corriendo en el puerto 3000
   → Verifica que todos los archivos del backend están creados correctamente

2. "Connection to MongoDB failed"
   → Asegúrate de que MongoDB está corriendo
   → Para Windows: Ejecutar "services.msc" y buscar "MongoDB"
   → Verifica que la MONGODB_URI es correcta en .env

3. "CORS error"
   → Verifica que CORS_ORIGIN en .env incluye tu puerto frontend

4. "Archivo no es un MP3 válido"
   → Asegúrate de que el archivo tiene extensión .mp3
   → El archivo debe ser válido y no estar corrupto

5. "No puedo ver las canciones subidas"
   → Cierra sesión y vuelve a iniciar sesión
   → Verifica que estés en la pestaña "Inicio"
   → Refresca la página (F5)

====================
DESARROLLO Y PERSONALIZACIÓN
====================

Para cambiar el diseño:
- Editar estilos.css

Para cambiar colores principales:
- Buscar :root en styles.css
- Cambiar variables --primary-color, etc.

Para agregar más funciones:
- Crear nuevos módulos en js/
- Agregar rutas en backend/routes/
- Crear nuevos controllers en backend/controllers/

====================
CONTACTO Y SOPORTE
====================

Si tienes problemas, verifica:
1. Los mensajes de error en la consola (F12)
2. Los logs del backend
3. Que todos los archivos estén en su lugar
4. Que las dependencias estén instaladas (npm list)

====================
LICENCIA Y NOTAS
====================

Esta aplicación está diseñada para uso personal.
Las canciones se guardan de forma privada en tu base de datos.
Solo tú puedes ver, subir, editar o eliminar tus canciones.

¡Disfruta tu MusicaApp!
-->
