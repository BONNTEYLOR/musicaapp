// ==================== Main App Module ====================

class App {
    constructor() {
        this.currentPage = 'library';
        this.initEventListeners();
    }

    initEventListeners() {
        // Navigation buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const page = e.currentTarget.dataset.page;
                this.navigateTo(page);
            });
        });
    }

    async init() {
        if (!authManager.isLoggedIn) return;

        // Cargar datos
        await this.loadAppData();
        
        // Mostrar página por defecto
        this.navigateTo('library');
    }

    async loadAppData() {
        // Cargar canciones
        if (library) {
            await library.loadSongs();
        }

        // Cargar playlists
        if (playlistManager) {
            await playlistManager.loadPlaylists();
        }
    }

    navigateTo(page) {
        // Ocultar todas las páginas
        document.querySelectorAll('.page').forEach(p => {
            p.classList.remove('active');
        });

        // Mostrar la página seleccionada
        const pageElement = document.getElementById(`${page}Page`);
        if (pageElement) {
            pageElement.classList.add('active');
        }

        // Actualizar botón activo
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.page === page) {
                btn.classList.add('active');
            }
        });

        this.currentPage = page;

        // Ejecutar acciones específicas para cada página
        switch (page) {
            case 'library':
                if (library) {
                    library.loadSongs();
                }
                break;
            case 'playlists':
                if (playlistManager) {
                    playlistManager.loadPlaylists();
                }
                break;
            case 'upload':
                break;
            case 'profile':
                if (library) {
                    library.updateProfileStats();
                }
                break;
        }
    }

    getCurrentPage() {
        return this.currentPage;
    }
}

// Instanciar la app
let app;

document.addEventListener('DOMContentLoaded', async () => {
    // Esperar a que la autenticación esté lista
    const waitForAuth = setInterval(() => {
        if (authManager && authManager.isLoggedIn) {
            clearInterval(waitForAuth);
            
            app = new App();
            app.init();
        }
    }, 100);

    // Timeout de 5 segundos
    setTimeout(() => clearInterval(waitForAuth), 5000);
});
