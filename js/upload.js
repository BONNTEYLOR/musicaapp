// ==================== Upload Module ====================

class UploadManager {
    constructor() {
        this.uploadedFiles = [];
        this.initEventListeners();
    }

    initEventListeners() {
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('fileInput');

        // Drag and drop
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.stopPropagation();
            uploadArea.style.borderColor = 'var(--primary-color)';
            uploadArea.style.backgroundColor = 'rgba(29, 185, 84, 0.2)';
        });

        uploadArea.addEventListener('dragleave', (e) => {
            e.preventDefault();
            e.stopPropagation();
            uploadArea.style.borderColor = 'var(--border-color)';
            uploadArea.style.backgroundColor = 'rgba(29, 185, 84, 0.05)';
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            e.stopPropagation();
            uploadArea.style.borderColor = 'var(--border-color)';
            uploadArea.style.backgroundColor = 'rgba(29, 185, 84, 0.05)';
            
            const files = e.dataTransfer.files;
            this.handleFiles(files);
        });

        // File input change
        fileInput.addEventListener('change', (e) => {
            this.handleFiles(e.target.files);
        });

        // Click en el área para abrir file input
        uploadArea.addEventListener('click', () => {
            if (event.target === uploadArea || event.target.closest('.upload-area')) {
                fileInput.click();
            }
        });
    }

    async handleFiles(files) {
        const validFiles = [];

        for (let file of files) {
            if (!isValidMP3(file)) {
                showToast(`${file.name} no es un archivo MP3 válido`, 'error');
                continue;
            }

            if (file.size > 100 * 1024 * 1024) { // 100MB max
                showToast(`${file.name} es demasiado grande (máx 100MB)`, 'error');
                continue;
            }

            validFiles.push(file);
        }

        if (validFiles.length > 0) {
            await this.uploadFiles(validFiles);
        }
    }

    async uploadFiles(files) {
        const uploadProgress = document.getElementById('uploadProgress');
        uploadProgress.style.display = 'block';

        for (let file of files) {
            await this.uploadFile(file);
        }

        uploadProgress.style.display = 'none';
        showToast('Canciones subidas correctamente', 'success');
        
        // Recargar librería
        if (library) {
            library.loadSongs();
        }
    }

    async uploadFile(file) {
        return new Promise(async (resolve) => {
            try {
                // Leer el archivo como ArrayBuffer
                const arrayBuffer = await this.readFileAsArrayBuffer(file);
                
                // Extraer metadatos (puedes usar una librería como jsmediatags)
                const metadata = await this.extractMetadata(file, arrayBuffer);

                // Crear objeto de canción
                const song = {
                    id: generateId(),
                    title: metadata.title || file.name.replace('.mp3', ''),
                    artist: metadata.artist || 'Desconocido',
                    album: metadata.album || 'Sin álbum',
                    duration: metadata.duration || 0,
                    size: file.size,
                    userId: authManager.getCurrentUser().id,
                    audioData: new Uint8Array(arrayBuffer),
                    url: URL.createObjectURL(file),
                    createdAt: new Date().toISOString(),
                    plays: 0
                };

                // Guardar en IndexedDB
                await Database.add('songs', song);

                // Mostrar archivo cargado
                this.addUploadedFile(song, file.name);

                resolve();
            } catch (error) {
                console.error('Upload error:', error);
                showToast(`Error al subir ${file.name}`, 'error');
                resolve();
            }
        });
    }

    readFileAsArrayBuffer(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsArrayBuffer(file);
        });
    }

    async extractMetadata(file, arrayBuffer) {
        // Intentar extraer información básica del nombre del archivo
        const filename = file.name.replace('.mp3', '');
        const parts = filename.split(' - ');
        
        return {
            title: parts[1] || parts[0] || filename,
            artist: parts[0] || 'Desconocido',
            album: 'Sin álbum',
            duration: 0 // Calcular después de cargar el audio
        };
    }

    addUploadedFile(song, filename) {
        const container = document.getElementById('uploadedFiles');
        
        const fileDiv = document.createElement('div');
        fileDiv.className = 'uploaded-file';
        fileDiv.innerHTML = `
            <div class="uploaded-file-info">
                <div class="uploaded-file-name">${song.title}</div>
                <div class="uploaded-file-status">
                    <span>${song.artist}</span> • 
                    <span>${formatFileSize(song.size)}</span> • 
                    <span>Subido correctamente</span>
                </div>
            </div>
            <div class="uploaded-file-actions">
                <button class="action-icon" title="Reproducir">
                    <i class="fas fa-play"></i>
                </button>
                <button class="action-icon" title="Eliminar">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;

        const playBtn = fileDiv.querySelector('button:nth-child(1)');
        const deleteBtn = fileDiv.querySelector('button:nth-child(2)');

        playBtn.addEventListener('click', () => {
            if (library) {
                library.playSong(song);
            }
        });

        deleteBtn.addEventListener('click', async () => {
            await Database.delete('songs', song.id);
            fileDiv.remove();
            if (library) {
                library.loadSongs();
            }
        });

        container.appendChild(fileDiv);
    }
}

// Instanciar el gestor de carga
let uploadManager;

document.addEventListener('DOMContentLoaded', () => {
    uploadManager = new UploadManager();
});
