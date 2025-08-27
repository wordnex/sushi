// Gestor de autenticación - VERSIÓN LIMPIA SIN BUCLES
class AuthManager {
    constructor() {
        this.currentUser = null;
        this.isRegistering = false;
        this.initialized = false;
        this.init();
    }

    init() {
        if (this.initialized) return;
        this.initialized = true;
        
        console.log('AuthManager initializing...');
        this.showLogin();
        this.setupEventListeners();
    }

    setupEventListeners() {
        const loginForm = document.getElementById('loginForm');
        const logoutBtn = document.getElementById('logoutBtn');
        const showRegister = document.getElementById('showRegister');

        if (loginForm && !loginForm.hasAttribute('data-listener-added')) {
            loginForm.setAttribute('data-listener-added', 'true');
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        if (logoutBtn && !logoutBtn.hasAttribute('data-listener-added')) {
            logoutBtn.setAttribute('data-listener-added', 'true');
            logoutBtn.addEventListener('click', () => this.handleLogout());
        }

        if (showRegister && !showRegister.hasAttribute('data-listener-added')) {
            showRegister.setAttribute('data-listener-added', 'true');
            showRegister.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleRegistrationMode();
            });
        }
    }

    toggleRegistrationMode() {
        this.isRegistering = !this.isRegistering;
        const submitBtn = document.querySelector('#loginForm button[type="submit"]');
        const showRegister = document.getElementById('showRegister');
        
        if (submitBtn) {
            submitBtn.textContent = this.isRegistering ? 'Registrarse' : 'Iniciar Sesión';
        }
        
        if (showRegister) {
            showRegister.textContent = this.isRegistering ? 'Ya tienes cuenta? Iniciar Sesión' : 'Registrarse';
        }
    }

    async handleLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const submitBtn = e.target.querySelector('button[type="submit"]');

        if (!email || !password) {
            alert('Por favor completa todos los campos');
            return;
        }

        // Show loading state
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Procesando...';
        submitBtn.disabled = true;

        try {
            console.log('Processing login...');
            
            // Create demo user
            this.currentUser = {
                email: email,
                uid: 'demo-user-' + Date.now(),
                displayName: email.split('@')[0]
            };
            
            console.log('Login successful, showing app...');
            this.showApp();
            
        } catch (error) {
            console.error('Login error:', error);
            alert('Error en el login');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    }

    handleLogout() {
        console.log('Logging out...');
        this.currentUser = null;
        this.showLogin();
    }

    showLogin() {
        console.log('Showing login...');
        const loginSection = document.getElementById('loginSection');
        const appSection = document.getElementById('appSection');
        
        if (loginSection) loginSection.classList.remove('hidden');
        if (appSection) appSection.classList.add('hidden');
    }

    showApp() {
        console.log('Showing app...');
        
        const loginSection = document.getElementById('loginSection');
        const appSection = document.getElementById('appSection');
        
        if (loginSection) {
            loginSection.classList.add('hidden');
        }
        
        if (appSection) {
            appSection.classList.remove('hidden');
        }
        
        // Initialize navigation and dashboard
        this.initializeApp();
    }

    initializeApp() {
        console.log('Initializing app components...');
        
        // Initialize navigation
        if (window.navigationManager) {
            window.navigationManager.navigateToSection('dashboard');
        }
        
        // Initialize dashboard
        if (window.dashboardManager && !window.dashboardManager.isInitialized) {
            window.dashboardManager.init();
        }
        
        // Update user profile
        this.updateUserProfile();
    }

    updateUserProfile() {
        if (!this.currentUser) return;
        
        const userName = document.getElementById('userName');
        if (userName) {
            userName.textContent = this.currentUser.displayName || this.currentUser.email.split('@')[0];
        }
    }

    getCurrentUser() {
        return this.currentUser;
    }
}

// INICIALIZACIÓN ÚNICA Y SEGURA
(function() {
    if (window.authManagerCreated) return;
    window.authManagerCreated = true;
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAuth);
    } else {
        initAuth();
    }
    
    function initAuth() {
        if (!window.authManager) {
            window.authManager = new AuthManager();
            console.log('Auth manager created');
        }
    }
})();