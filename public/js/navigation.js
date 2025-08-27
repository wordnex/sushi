// Sistema de navegación - VERSIÓN LIMPIA
class NavigationManager {
    constructor() {
        this.currentSection = null;
        this.initialized = false;
        this.init();
    }

    init() {
        if (this.initialized) return;
        this.initialized = true;
        this.setupEventListeners();
        // Configure sidebar toggle button for mobile
        const toggleBtn = document.getElementById('sidebarToggle');
        if (toggleBtn) {
            toggleBtn.onclick = () => {
                const sidebar = document.querySelector('.sidebar');
                if (sidebar) sidebar.classList.toggle('open');
            };
        }
    }

    setupEventListeners() {
        // Use event delegation to avoid multiple listeners
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('menu-item') || e.target.closest('.menu-item')) {
                const menuItem = e.target.classList.contains('menu-item') ? e.target : e.target.closest('.menu-item');
                const section = menuItem.getAttribute('data-section');
                if (section) {
                    e.preventDefault();
                    this.navigateToSection(section);
                }
            }
        });
    }

    navigateToSection(section) {
        console.log('Navigating to section:', section);
        
        // Prevent unnecessary navigation
        if (this.currentSection === section) {
            console.log('Already in section:', section);
            return;
        }

        // Update active menu item
        document.querySelectorAll('.menu-item').forEach(item => {
            item.classList.remove('active');
        });
        
        const activeMenuItem = document.querySelector(`[data-section="${section}"]`);
        if (activeMenuItem) {
            activeMenuItem.classList.add('active');
        }

        // Hide all content sections
        document.querySelectorAll('.content-section').forEach(content => {
            content.classList.remove('active');
        });

        // Show selected section
        const sectionContent = document.getElementById(`${section}-content`);
        if (sectionContent) {
            sectionContent.classList.add('active');
        }

        // Update page title
        this.updatePageTitle(section);

        // Load section content
        this.loadSection(section);

        this.currentSection = section;
    }

    updatePageTitle(section) {
        const titles = {
            'dashboard': { title: 'Dashboard - Gestión Financiera', subtitle: 'Análisis financiero en tiempo real' },
            'ventas': { title: 'Ventas del Día', subtitle: 'Gestión de pedidos y facturación' },
            'inventario': { title: 'Inventario', subtitle: 'Control de stock y productos' },
            'caja': { title: 'Caja', subtitle: 'Control de efectivo y movimientos' },
            'reportes': { title: 'Reportes', subtitle: 'Análisis y estadísticas detalladas' },
            'chat-financiero': { title: 'Chat Financiero', subtitle: 'Asesor financiero con IA' },
            'personal': { title: 'Personal', subtitle: 'Gestión de empleados y turnos' },
            'configuracion': { title: 'Configuración', subtitle: 'Configuración del sistema' }
        };

        const pageInfo = titles[section] || { title: 'Sushi Bites', subtitle: 'Sistema de gestión' };
        
        const titleEl = document.getElementById('pageTitle');
        const subtitleEl = document.getElementById('pageSubtitle');
        
        if (titleEl) titleEl.textContent = pageInfo.title;
        if (subtitleEl) subtitleEl.textContent = pageInfo.subtitle;
    }

    loadSection(section) {
        console.log('Loading section:', section);
        
        switch(section) {
            case 'dashboard':
                if (window.dashboardManager && !window.dashboardManager.isInitialized) {
                    window.dashboardManager.init();
                }
                break;
            // La sección de ventas se ha eliminado, por lo que este caso ya no es necesario
            case 'inventario':
                if (window.inventarioManager) {
                    window.inventarioManager.loadInventario();
                }
                break;
            case 'caja':
                if (window.cajaManager) {
                    window.cajaManager.loadCaja();
                }
                break;
            case 'reportes':
                if (window.reportesManager) {
                    window.reportesManager.loadReportes();
                }
                break;
            case 'chat-financiero':
                if (window.financialAdvisor) {
                    window.financialAdvisor.loadChat();
                }
                break;
            case 'personal':
                if (window.personalManager) {
                    window.personalManager.loadPersonal();
                }
                break;
            case 'configuracion':
                if (window.configuracionManager) {
                    window.configuracionManager.loadConfiguracion();
                }
                break;
        }
    }

    getCurrentSection() {
        return this.currentSection;
    }
}

// INICIALIZACIÓN ÚNICA Y SEGURA
(function() {
    if (window.navigationManagerCreated) return;
    window.navigationManagerCreated = true;
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initNavigation);
    } else {
        initNavigation();
    }
    
    function initNavigation() {
        if (!window.navigationManager) {
            window.navigationManager = new NavigationManager();
            console.log('Navigation manager created');
        }
    }
})();