// Sistema de Configuración
class ConfiguracionManager {
    constructor() {
        this.configuracion = {
            restaurante: {
                nombre: 'Sushi Bites',
                direccion: 'Av. Ballivián 123, La Paz, Bolivia',
                telefono: '+591 2-234-5678',
                email: 'info@sushibites.com',
                nit: '1234567890',
                logo: '',
                horarios: {
                    lunes: { abierto: true, apertura: '11:00', cierre: '22:00' },
                    martes: { abierto: true, apertura: '11:00', cierre: '22:00' },
                    miercoles: { abierto: true, apertura: '11:00', cierre: '22:00' },
                    jueves: { abierto: true, apertura: '11:00', cierre: '22:00' },
                    viernes: { abierto: true, apertura: '11:00', cierre: '23:00' },
                    sabado: { abierto: true, apertura: '12:00', cierre: '23:00' },
                    domingo: { abierto: false, apertura: '12:00', cierre: '21:00' }
                }
            },
            sistema: {
                moneda: 'BOB',
                simboloMoneda: 'Bs',
                idioma: 'es',
                timezone: 'America/La_Paz',
                formatoFecha: 'DD/MM/YYYY',
                iva: 13,
                backup: {
                    automatico: true,
                    frecuencia: 'diario',
                    hora: '02:00'
                }
            },
            ventas: {
                ticketInicial: 1000,
                impresora: 'Térmica 80mm',
                mostrarPrecios: true,
                descuentoMaximo: 20,
                propina: {
                    habilitada: true,
                    porcentajeSugerido: [10, 15, 20]
                }
            },
            inventario: {
                alertaStockBajo: true,
                diasVencimiento: 7,
                unidadesPorDefecto: 'kg',
                proveedorPorDefecto: ''
            },
            notificaciones: {
                email: true,
                sms: false,
                push: true,
                stockBajo: true,
                ventasDiarias: true,
                reportesSemanal: true
            },
            seguridad: {
                sesionTimeout: 30,
                intentosLogin: 3,
                cambioPasswordObligatorio: 90,
                auditoria: true
            }
        };
    }

    loadConfiguracion() {
        this.renderConfiguracionContent();
        this.setupEventListeners();
        this.loadCurrentSettings();
    }

    renderConfiguracionContent() {
        const configuracionContent = document.getElementById('configuracion-content');
        configuracionContent.innerHTML = `
            <!-- Configuration Tabs -->
            <div class="config-tabs">
                <button class="tab-btn active" data-tab="restaurante">
                    <i class="fas fa-store"></i> Restaurante
                </button>
                <button class="tab-btn" data-tab="sistema">
                    <i class="fas fa-cogs"></i> Sistema
                </button>
                <button class="tab-btn" data-tab="inventario">
                    <i class="fas fa-boxes"></i> Inventario
                </button>
                <button class="tab-btn" data-tab="seguridad">
                    <i class="fas fa-shield-alt"></i> Seguridad
                </button>
                <button class="tab-btn" data-tab="backup">
                    <i class="fas fa-database"></i> Backup
                </button>
            </div>

            <!-- Configuration Content -->
            <div class="config-content">
                <!-- Restaurante Tab -->
                <div id="restaurante-tab" class="tab-content active">
                    <div class="config-section">
                        <h3>Información del Restaurante</h3>
                        <form id="restauranteForm">
                            <div class="form-row">
                                <div class="form-group">
                                    <label class="form-label">Nombre del Restaurante</label>
                                    <input type="text" class="form-control" name="nombre" value="${this.configuracion.restaurante.nombre}">
                                </div>
                                <div class="form-group">
                                    <label class="form-label">NIT</label>
                                    <input type="text" class="form-control" name="nit" value="${this.configuracion.restaurante.nit}">
                                </div>
                            </div>
                            
                            <div class="form-group">
                                <label class="form-label">Dirección</label>
                                <input type="text" class="form-control" name="direccion" value="${this.configuracion.restaurante.direccion}">
                            </div>
                            
                            <div class="form-row">
                                <div class="form-group">
                                    <label class="form-label">Teléfono</label>
                                    <input type="tel" class="form-control" name="telefono" value="${this.configuracion.restaurante.telefono}">
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Email</label>
                                    <input type="email" class="form-control" name="email" value="${this.configuracion.restaurante.email}">
                                </div>
                            </div>
                            
                            <div class="form-group">
                                <label class="form-label">Logo del Restaurante</label>
                                <div class="file-upload">
                                    <input type="file" id="logoUpload" accept="image/*">
                                    <label for="logoUpload" class="upload-btn">
                                        <i class="fas fa-upload"></i> Subir Logo
                                    </label>
                                </div>
                            </div>
                        </form>
                    </div>

                    <div class="config-section">
                        <h3>Horarios de Atención</h3>
                        <div class="horarios-grid">
                            ${this.renderHorarios()}
                        </div>
                    </div>
                </div>

                <!-- Sistema Tab -->
                <div id="sistema-tab" class="tab-content">
                    <div class="config-section">
                        <h3>Configuración del Sistema</h3>
                        <form id="sistemaForm">
                            <div class="form-row">
                                <div class="form-group">
                                    <label class="form-label">Moneda</label>
                                    <select class="form-control" name="moneda">
                                        <option value="BOB" ${this.configuracion.sistema.moneda === 'BOB' ? 'selected' : ''}>Boliviano (BOB)</option>
                                        <option value="USD" ${this.configuracion.sistema.moneda === 'USD' ? 'selected' : ''}>Dólar (USD)</option>
                                        <option value="EUR" ${this.configuracion.sistema.moneda === 'EUR' ? 'selected' : ''}>Euro (EUR)</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Símbolo de Moneda</label>
                                    <input type="text" class="form-control" name="simboloMoneda" value="${this.configuracion.sistema.simboloMoneda}">
                                </div>
                            </div>
                            
                            <div class="form-row">
                                <div class="form-group">
                                    <label class="form-label">Idioma</label>
                                    <select class="form-control" name="idioma">
                                        <option value="es" ${this.configuracion.sistema.idioma === 'es' ? 'selected' : ''}>Español</option>
                                        <option value="en" ${this.configuracion.sistema.idioma === 'en' ? 'selected' : ''}>English</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Zona Horaria</label>
                                    <select class="form-control" name="timezone">
                                        <option value="America/La_Paz" ${this.configuracion.sistema.timezone === 'America/La_Paz' ? 'selected' : ''}>La Paz</option>
                                        <option value="America/Santa_Cruz" ${this.configuracion.sistema.timezone === 'America/Santa_Cruz' ? 'selected' : ''}>Santa Cruz</option>
                                    </select>
                                </div>
                            </div>
                            
                            <div class="form-row">
                                <div class="form-group">
                                    <label class="form-label">Formato de Fecha</label>
                                    <select class="form-control" name="formatoFecha">
                                        <option value="DD/MM/YYYY" ${this.configuracion.sistema.formatoFecha === 'DD/MM/YYYY' ? 'selected' : ''}>DD/MM/YYYY</option>
                                        <option value="MM/DD/YYYY" ${this.configuracion.sistema.formatoFecha === 'MM/DD/YYYY' ? 'selected' : ''}>MM/DD/YYYY</option>
                                        <option value="YYYY-MM-DD" ${this.configuracion.sistema.formatoFecha === 'YYYY-MM-DD' ? 'selected' : ''}>YYYY-MM-DD</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label class="form-label">IVA (%)</label>
                                    <input type="number" class="form-control" name="iva" value="${this.configuracion.sistema.iva}" min="0" max="30">
                                </div>
                            </div>
                        </form>
                    </div>
                </div>

                <!-- Ventas Tab -->
                <div id="ventas-tab" class="tab-content">
                    <div class="config-section">
                        <h3>Configuración de Ventas</h3>
                        <form id="ventasForm">
                            <div class="form-row">
                                <div class="form-group">
                                    <label class="form-label">Número de Ticket Inicial</label>
                                    <input type="number" class="form-control" name="ticketInicial" value="${this.configuracion.ventas.ticketInicial}">
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Descuento Máximo (%)</label>
                                    <input type="number" class="form-control" name="descuentoMaximo" value="${this.configuracion.ventas.descuentoMaximo}" min="0" max="100">
                                </div>
                            </div>
                            
                            <div class="form-group">
                                <label class="form-label">Impresora</label>
                                <select class="form-control" name="impresora">
                                    <option value="Térmica 80mm" ${this.configuracion.ventas.impresora === 'Térmica 80mm' ? 'selected' : ''}>Térmica 80mm</option>
                                    <option value="Térmica 58mm" ${this.configuracion.ventas.impresora === 'Térmica 58mm' ? 'selected' : ''}>Térmica 58mm</option>
                                    <option value="Láser A4" ${this.configuracion.ventas.impresora === 'Láser A4' ? 'selected' : ''}>Láser A4</option>
                                </select>
                            </div>
                            
                            <div class="form-group">
                                <div class="checkbox-group">
                                    <label class="checkbox-label">
                                        <input type="checkbox" name="mostrarPrecios" ${this.configuracion.ventas.mostrarPrecios ? 'checked' : ''}>
                                        <span class="checkmark"></span>
                                        Mostrar precios en el menú
                                    </label>
                                </div>
                            </div>
                            
                            <div class="form-group">
                                <div class="checkbox-group">
                                    <label class="checkbox-label">
                                        <input type="checkbox" name="propinaHabilitada" ${this.configuracion.ventas.propina.habilitada ? 'checked' : ''}>
                                        <span class="checkmark"></span>
                                        Habilitar propinas
                                    </label>
                                </div>
                            </div>
                            
                            <div class="form-group">
                                <label class="form-label">Porcentajes de Propina Sugeridos</label>
                                <div class="propina-inputs">
                                    ${this.configuracion.ventas.propina.porcentajeSugerido.map((porcentaje, index) => `
                                        <input type="number" class="form-control propina-input" value="${porcentaje}" min="0" max="50" data-index="${index}">
                                    `).join('')}
                                    <span class="input-suffix">%</span>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>

                <!-- Inventario Tab -->
                <div id="inventario-tab" class="tab-content">
                    <div class="config-section">
                        <h3>Configuración de Inventario</h3>
                        <form id="inventarioForm">
                            <div class="form-group">
                                <div class="checkbox-group">
                                    <label class="checkbox-label">
                                        <input type="checkbox" name="alertaStockBajo" ${this.configuracion.inventario.alertaStockBajo ? 'checked' : ''}>
                                        <span class="checkmark"></span>
                                        Alertas de stock bajo
                                    </label>
                                </div>
                            </div>
                            
                            <div class="form-row">
                                <div class="form-group">
                                    <label class="form-label">Días para alerta de vencimiento</label>
                                    <input type="number" class="form-control" name="diasVencimiento" value="${this.configuracion.inventario.diasVencimiento}" min="1" max="30">
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Unidades por defecto</label>
                                    <select class="form-control" name="unidadesPorDefecto">
                                        <option value="kg" ${this.configuracion.inventario.unidadesPorDefecto === 'kg' ? 'selected' : ''}>Kilogramos</option>
                                        <option value="unidades" ${this.configuracion.inventario.unidadesPorDefecto === 'unidades' ? 'selected' : ''}>Unidades</option>
                                        <option value="litros" ${this.configuracion.inventario.unidadesPorDefecto === 'litros' ? 'selected' : ''}>Litros</option>
                                    </select>
                                </div>
                            </div>
                            
                            <div class="form-group">
                                <label class="form-label">Proveedor por defecto</label>
                                <input type="text" class="form-control" name="proveedorPorDefecto" value="${this.configuracion.inventario.proveedorPorDefecto}" placeholder="Nombre del proveedor">
                            </div>
                        </form>
                    </div>
                </div>

                <!-- Notificaciones Tab -->
                <div id="notificaciones-tab" class="tab-content">
                    <div class="config-section">
                        <h3>Configuración de Notificaciones</h3>
                        <form id="notificacionesForm">
                            <div class="notification-groups">
                                <div class="notification-group">
                                    <h4>Canales de Notificación</h4>
                                    <div class="checkbox-group">
                                        <label class="checkbox-label">
                                            <input type="checkbox" name="email" ${this.configuracion.notificaciones.email ? 'checked' : ''}>
                                            <span class="checkmark"></span>
                                            Email
                                        </label>
                                    </div>
                                    <div class="checkbox-group">
                                        <label class="checkbox-label">
                                            <input type="checkbox" name="sms" ${this.configuracion.notificaciones.sms ? 'checked' : ''}>
                                            <span class="checkmark"></span>
                                            SMS
                                        </label>
                                    </div>
                                    <div class="checkbox-group">
                                        <label class="checkbox-label">
                                            <input type="checkbox" name="push" ${this.configuracion.notificaciones.push ? 'checked' : ''}>
                                            <span class="checkmark"></span>
                                            Notificaciones Push
                                        </label>
                                    </div>
                                </div>
                                
                                <div class="notification-group">
                                    <h4>Tipos de Notificación</h4>
                                    <div class="checkbox-group">
                                        <label class="checkbox-label">
                                            <input type="checkbox" name="stockBajo" ${this.configuracion.notificaciones.stockBajo ? 'checked' : ''}>
                                            <span class="checkmark"></span>
                                            Stock bajo
                                        </label>
                                    </div>
                                    <div class="checkbox-group">
                                        <label class="checkbox-label">
                                            <input type="checkbox" name="ventasDiarias" ${this.configuracion.notificaciones.ventasDiarias ? 'checked' : ''}>
                                            <span class="checkmark"></span>
                                            Resumen de ventas diarias
                                        </label>
                                    </div>
                                    <div class="checkbox-group">
                                        <label class="checkbox-label">
                                            <input type="checkbox" name="reportesSemanal" ${this.configuracion.notificaciones.reportesSemanal ? 'checked' : ''}>
                                            <span class="checkmark"></span>
                                            Reportes semanales
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>

                <!-- Seguridad Tab -->
                <div id="seguridad-tab" class="tab-content">
                    <div class="config-section">
                        <h3>Configuración de Seguridad</h3>
                        <form id="seguridadForm">
                            <div class="form-row">
                                <div class="form-group">
                                    <label class="form-label">Timeout de sesión (minutos)</label>
                                    <input type="number" class="form-control" name="sesionTimeout" value="${this.configuracion.seguridad.sesionTimeout}" min="5" max="120">
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Intentos de login máximos</label>
                                    <input type="number" class="form-control" name="intentosLogin" value="${this.configuracion.seguridad.intentosLogin}" min="1" max="10">
                                </div>
                            </div>
                            
                            <div class="form-group">
                                <label class="form-label">Cambio de contraseña obligatorio (días)</label>
                                <input type="number" class="form-control" name="cambioPasswordObligatorio" value="${this.configuracion.seguridad.cambioPasswordObligatorio}" min="30" max="365">
                            </div>
                            
                            <div class="form-group">
                                <div class="checkbox-group">
                                    <label class="checkbox-label">
                                        <input type="checkbox" name="auditoria" ${this.configuracion.seguridad.auditoria ? 'checked' : ''}>
                                        <span class="checkmark"></span>
                                        Habilitar auditoría de acciones
                                    </label>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>

                <!-- Backup Tab -->
                <div id="backup-tab" class="tab-content">
                    <div class="config-section">
                        <h3>Configuración de Backup</h3>
                        <form id="backupForm">
                            <div class="form-group">
                                <div class="checkbox-group">
                                    <label class="checkbox-label">
                                        <input type="checkbox" name="automatico" ${this.configuracion.sistema.backup.automatico ? 'checked' : ''}>
                                        <span class="checkmark"></span>
                                        Backup automático
                                    </label>
                                </div>
                            </div>
                            
                            <div class="form-row">
                                <div class="form-group">
                                    <label class="form-label">Frecuencia</label>
                                    <select class="form-control" name="frecuencia">
                                        <option value="diario" ${this.configuracion.sistema.backup.frecuencia === 'diario' ? 'selected' : ''}>Diario</option>
                                        <option value="semanal" ${this.configuracion.sistema.backup.frecuencia === 'semanal' ? 'selected' : ''}>Semanal</option>
                                        <option value="mensual" ${this.configuracion.sistema.backup.frecuencia === 'mensual' ? 'selected' : ''}>Mensual</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Hora</label>
                                    <input type="time" class="form-control" name="hora" value="${this.configuracion.sistema.backup.hora}">
                                </div>
                            </div>
                            
                            <div class="backup-actions">
                                <button type="button" class="btn btn-primary" id="createBackup">
                                    <i class="fas fa-download"></i> Crear Backup Ahora
                                </button>
                                <button type="button" class="btn btn-secondary" id="restoreBackup">
                                    <i class="fas fa-upload"></i> Restaurar Backup
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <!-- Save Button -->
            <div class="config-actions">
                <button class="btn btn-success" id="saveConfiguration">
                    <i class="fas fa-save"></i> Guardar Configuración
                </button>
                <button class="btn btn-secondary" id="resetConfiguration">
                    <i class="fas fa-undo"></i> Restaurar Valores por Defecto
                </button>
            </div>
        `;

        this.setupEventListeners();
    }

    renderHorarios() {
        const dias = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];
        const nombresEspanol = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
        
        return dias.map((dia, index) => {
            const horario = this.configuracion.restaurante.horarios[dia];
            return `
                <div class="horario-item">
                    <div class="dia-header">
                        <label class="checkbox-label">
                            <input type="checkbox" name="${dia}_abierto" ${horario.abierto ? 'checked' : ''}>
                            <span class="checkmark"></span>
                            ${nombresEspanol[index]}
                        </label>
                    </div>
                    <div class="horario-inputs ${!horario.abierto ? 'disabled' : ''}">
                        <input type="time" name="${dia}_apertura" value="${horario.apertura}" ${!horario.abierto ? 'disabled' : ''}>
                        <span>-</span>
                        <input type="time" name="${dia}_cierre" value="${horario.cierre}" ${!horario.abierto ? 'disabled' : ''}>
                    </div>
                </div>
            `;
        }).join('');
    }

    setupEventListeners() {
        // Tab navigation
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tabName = e.target.dataset.tab;
                this.switchTab(tabName);
            });
        });

        // Save configuration
        document.getElementById('saveConfiguration')?.addEventListener('click', () => {
            this.saveConfiguration();
        });

        // Reset configuration
        document.getElementById('resetConfiguration')?.addEventListener('click', () => {
            this.resetConfiguration();
        });

        // Backup actions
        document.getElementById('createBackup')?.addEventListener('click', () => {
            this.createBackup();
        });

        document.getElementById('restoreBackup')?.addEventListener('click', () => {
            this.restoreBackup();
        });

        // Logo upload
        document.getElementById('logoUpload')?.addEventListener('change', (e) => {
            this.handleLogoUpload(e);
        });

        // Horarios checkboxes
        document.querySelectorAll('[name$="_abierto"]').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const dia = e.target.name.replace('_abierto', '');
                const inputs = document.querySelectorAll(`[name^="${dia}_"]`);
                inputs.forEach(input => {
                    if (input !== e.target) {
                        input.disabled = !e.target.checked;
                        input.parentElement.classList.toggle('disabled', !e.target.checked);
                    }
                });
            });
        });
    }

    switchTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(`${tabName}-tab`).classList.add('active');
    }

    loadCurrentSettings() {
        // Load settings from Firebase or localStorage
        const savedConfig = localStorage.getItem('sushibites_config');
        if (savedConfig) {
            this.configuracion = { ...this.configuracion, ...JSON.parse(savedConfig) };
        }
    }

    saveConfiguration() {
        // Collect all form data
        const forms = ['restaurante', 'sistema', 'ventas', 'inventario', 'notificaciones', 'seguridad', 'backup'];
        
        forms.forEach(formName => {
            const form = document.getElementById(`${formName}Form`);
            if (form) {
                const formData = new FormData(form);
                this.updateConfigFromForm(formName, formData);
            }
        });

        // Save horarios separately
        this.saveHorarios();

        // Save to localStorage and Firebase
        localStorage.setItem('sushibites_config', JSON.stringify(this.configuracion));
        this.saveToFirebase();

        // Show success message
        this.showSuccessMessage('Configuración guardada exitosamente');
    }

    updateConfigFromForm(section, formData) {
        for (let [key, value] of formData.entries()) {
            if (key.includes('_')) {
                // Handle nested properties like horarios
                continue;
            }
            
            // Convert checkbox values
            if (value === 'on') {
                value = true;
            } else if (document.querySelector(`[name="${key}"][type="checkbox"]`)) {
                value = false;
            }
            
            // Convert numbers
            if (!isNaN(value) && value !== '') {
                value = parseFloat(value);
            }

            if (this.configuracion[section]) {
                this.configuracion[section][key] = value;
            }
        }
    }

    saveHorarios() {
        const dias = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];
        
        dias.forEach(dia => {
            const abierto = document.querySelector(`[name="${dia}_abierto"]`).checked;
            const apertura = document.querySelector(`[name="${dia}_apertura"]`).value;
            const cierre = document.querySelector(`[name="${dia}_cierre"]`).value;
            
            this.configuracion.restaurante.horarios[dia] = {
                abierto,
                apertura,
                cierre
            };
        });
    }

    resetConfiguration() {
        if (confirm('¿Está seguro de restaurar la configuración por defecto? Se perderán todos los cambios.')) {
            localStorage.removeItem('sushibites_config');
            location.reload();
        }
    }

    handleLogoUpload(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                this.configuracion.restaurante.logo = e.target.result;
                this.showSuccessMessage('Logo cargado exitosamente');
            };
            reader.readAsDataURL(file);
        }
    }

    createBackup() {
        const backupData = {
            configuracion: this.configuracion,
            timestamp: new Date().toISOString(),
            version: '1.0'
        };

        const dataStr = JSON.stringify(backupData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `sushibites_backup_${new Date().toISOString().split('T')[0]}.json`;
        link.click();

        this.showSuccessMessage('Backup creado y descargado exitosamente');
    }

    restoreBackup() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    try {
                        const backupData = JSON.parse(event.target.result);
                        if (backupData.configuracion) {
                            this.configuracion = backupData.configuracion;
                            this.saveConfiguration();
                            this.showSuccessMessage('Backup restaurado exitosamente');
                            setTimeout(() => location.reload(), 1000);
                        } else {
                            throw new Error('Formato de backup inválido');
                        }
                    } catch (error) {
                        this.showErrorMessage('Error al restaurar backup: ' + error.message);
                    }
                };
                reader.readAsText(file);
            }
        };
        
        input.click();
    }

    showSuccessMessage(message) {
        const notification = document.createElement('div');
        notification.className = 'alert alert-success';
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    showErrorMessage(message) {
        const notification = document.createElement('div');
        notification.className = 'alert alert-error';
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    async saveToFirebase() {
        const user = window.authManager?.getCurrentUser();
        if (user && window.firebaseManager) {
            try {
                await window.firebaseManager.db.collection('configuracion').doc(user.uid).set({
                    configuracion: this.configuracion,
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                });
                console.log('✅ Configuración guardada en Firebase');
            } catch (error) {
                console.error('❌ Error guardando configuración:', error);
            }
        }
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.configuracionManager = new ConfiguracionManager();
});