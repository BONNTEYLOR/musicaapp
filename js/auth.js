// ==================== Authentication Module ====================

class AuthManager {
    constructor() {
        this.user = loadFromLocalStorage('user');
        this.token = loadFromLocalStorage('authToken');
        this.userName = loadFromLocalStorage('userName') || '';
        this.isLoggedIn = !!this.token;
        this.initAuthUI();
    }

    initAuthUI() {
        if (!this.isLoggedIn) {
            this.showAuthModal();
        } else {
            this.updateUserUI();
        }
    }

    showAuthModal() {
        const modal = document.getElementById('authModal');
        modal.classList.add('active');

        const authForm = document.getElementById('authForm');
        
        authForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.accessAnonymous();
        });
    }

    async accessAnonymous() {
        const userName = document.getElementById('authUsername').value.trim();

        if (!userName) {
            showToast('Por favor ingresa tu nombre', 'error');
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/api/auth/anonymous`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            });

            const data = await response.json();
            
            if (response.ok) {
                this.token = data.token;
                this.user = data.user;
                this.userName = userName;
                this.isLoggedIn = true;
                
                saveToLocalStorage('authToken', this.token);
                saveToLocalStorage('user', this.user);
                saveToLocalStorage('userName', userName);
                
                // Cerrar modal
                const modal = document.getElementById('authModal');
                modal.classList.remove('active');
                
                this.updateUserUI();
                
                // Iniciar la app
                if (window.app) {
                    app.init();
                }
            } else {
                showToast('Error al acceder a la app', 'error');
            }
        } catch (error) {
            console.error('Error accessing anonymously:', error);
            showToast('Error de conexión', 'error');
        }
    }

    updateUserUI() {
        const username = document.getElementById('username');
        const profileUsername = document.getElementById('profileUsername');
        
        if (username) {
            username.textContent = this.userName || this.user?.username || 'Usuario';
        }
        
        if (profileUsername) {
            profileUsername.textContent = this.userName || this.user?.username || 'Usuario';
        }
    }

    async logout() {
        if (!confirm('¿Estás seguro de que deseas cerrar sesión?')) {
            return;
        }

        try {
            await API.post('/auth/logout', {});
        } catch (error) {
            console.error('Logout error:', error);
        }

        this.token = null;
        this.user = null;
        this.isLoggedIn = false;

        removeFromLocalStorage('authToken');
        removeFromLocalStorage('user');

        showToast('Sesión cerrada', 'success');
        
        // Recargar página
        window.location.reload();
    }

    async deleteAccount() {
        if (!confirm('¿Estás seguro? Esta acción es irreversible y se eliminarán todas tus canciones y playlists.')) {
            return;
        }

        try {
            await API.delete('/auth/delete-account');
            
            this.token = null;
            this.user = null;
            this.isLoggedIn = false;

            removeFromLocalStorage('authToken');
            removeFromLocalStorage('user');

            showToast('Cuenta eliminada', 'success');
            
            // Recargar página
            window.location.reload();
        } catch (error) {
            showToast(error.message || 'Error al eliminar la cuenta', 'error');
        }
    }

    getCurrentUser() {
        return this.user;
    }

    getToken() {
        return this.token;
    }
}

// Instanciar el gestor de autenticación
let authManager;

document.addEventListener('DOMContentLoaded', async () => {
    await Database.init();
    authManager = new AuthManager();

    // Event listeners para logout y delete account
    const logoutBtn = document.getElementById('logoutBtn');
    const deleteAccountBtn = document.getElementById('deleteAccountBtn');

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => authManager.logout());
    }

    if (deleteAccountBtn) {
        deleteAccountBtn.addEventListener('click', () => authManager.deleteAccount());
    }
});
