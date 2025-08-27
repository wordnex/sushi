// Sistema de Caja
class CajaManager {
    constructor() {
        /*
         * En lugar de manejar una única caja, definimos un objeto
         * `sucursales` donde cada clave representa una sucursal con
         * su propio estado de caja, turno y movimientos. De esta
         * forma la aplicación puede adaptarse a múltiples locales o
         * cajas (por ejemplo "Hupermall" y "Centro"). Para añadir
         * nuevas sucursales sólo hay que crear otra entrada en este
         * objeto con los valores iniciales correspondientes.
         */
        this.sucursales = {
            'Hupermall': {
                cajaActual: 1250,
                cajaAbierta: true,
                turnoActual: {
                    usuario: 'Ana García',
                    inicio: '14:30',
                    ultimoMovimiento: '5 minutos'
                },
                movimientos: [
                    {
                        id: 1,
                        tipo: 'entrada',
                        descripcion: 'Venta - Mesa 5',
                        categoria: 'Roll Tempura x2, Sashimi Salmón x1',
                        monto: 95,
                        hora: '14:30',
                        usuario: 'Ana García'
                    },
                    {
                        id: 2,
                        tipo: 'salida',
                        descripcion: 'Compra Ingredientes',
                        categoria: 'Salmón fresco 2kg',
                        monto: -340,
                        hora: '13:45',
                        usuario: 'Ana García'
                    }
                ]
            },
            'Centro': {
                cajaActual: 800,
                cajaAbierta: true,
                turnoActual: {
                    usuario: 'Luis Pérez',
                    inicio: '09:00',
                    ultimoMovimiento: '10 minutos'
                },
                movimientos: [
                    {
                        id: 1,
                        tipo: 'entrada',
                        descripcion: 'Venta - Mesa 1',
                        categoria: 'Nigiri Atún x2',
                        monto: 50,
                        hora: '09:30',
                        usuario: 'Luis Pérez'
                    },
                    {
                        id: 2,
                        tipo: 'salida',
                        descripcion: 'Pago proveedores',
                        categoria: 'Renta',
                        monto: -500,
                        hora: '08:45',
                        usuario: 'Luis Pérez'
                    }
                ]
            }
        };

        // Sucursal actualmente seleccionada. Por defecto usamos la primera
        // clave del objeto sucursales. Se actualizará al cambiar la
        // selección en la interfaz.
        this.sucursalActual = Object.keys(this.sucursales)[0];
    }

    /**
     * Devuelve los datos de la sucursal actualmente seleccionada. Se utiliza
     * para evitar repetición de código al acceder a cajaActual, movimientos,
     * turnoActual o cajaAbierta.
     */
    get currentSucursal() {
        return this.sucursales[this.sucursalActual];
    }

    loadCaja() {
        // Render selector de sucursal y luego el contenido de la caja
        this.renderCajaContent();
        this.setupEventListeners();
        // Actualizar el dashboard al cargar la sección de caja para que
        // refleje los datos agregados de todas las sucursales.
        this.updateDashboard();
    }

    renderCajaContent() {
        const cajaContent = document.getElementById('caja-content');
        // Obtener la sucursal actual
        const sucursal = this.currentSucursal;
        // Generar las opciones para el selector de sucursales
        const options = Object.keys(this.sucursales)
            .map(suc => `<option value="${suc}" ${suc === this.sucursalActual ? 'selected' : ''}>${suc}</option>`) 
            .join('');

        cajaContent.innerHTML = `
            <!-- Selector de sucursal -->
            <div class="sucursal-selector">
                <label for="sucursalSelect">Sucursal:</label>
                <select id="sucursalSelect">${options}</select>
            </div>
            
            <!-- Estado de Caja -->
            <div class="caja-status">
                <div class="status-card">
                    <div class="status-header">
                        <h2>Caja Actual</h2>
                        <div class="status-indicator ${sucursal.cajaAbierta ? 'open' : 'closed'}">
                            <i class="fas fa-circle"></i>
                            ${sucursal.cajaAbierta ? 'Abierta' : 'Cerrada'}
                        </div>
                    </div>
                    
                    <div class="caja-amount">
                        <span class="currency">Bs</span>
                        <span class="amount">${sucursal.cajaActual.toLocaleString()}</span>
                    </div>
                    
                    <div class="turno-info">
                        <div class="info-row">
                            <i class="fas fa-user"></i>
                            <span>${sucursal.turnoActual.usuario} - Turno Tarde</span>
                        </div>
                        <div class="info-row">
                            <i class="fas fa-clock"></i>
                            <span>Último movimiento hace ${sucursal.turnoActual.ultimoMovimiento}</span>
                        </div>
                    </div>
                    
                    <div class="caja-actions">
                        <button class="btn btn-success" id="abrirCaja" ${sucursal.cajaAbierta ? 'disabled' : ''}>
                            <i class="fas fa-unlock"></i> Abrir Caja
                        </button>
                        <button class="btn btn-danger" id="cerrarTurno" ${!sucursal.cajaAbierta ? 'disabled' : ''}>
                            <i class="fas fa-lock"></i> Cerrar Turno
                        </button>
                    </div>
                </div>
            </div>

            <!-- Acciones rápidas -->
            <div class="quick-actions">
                <!-- Ingreso -->
                <div class="action-card" id="ingresoRapido">
                    <div class="action-icon green">
                        <i class="fas fa-plus"></i>
                    </div>
                    <h3>Ingreso Rápido</h3>
                    <p>Registrar entrada de dinero</p>
                </div>
                
                <!-- Gasto general -->
                <div class="action-card" id="gastoRapido">
                    <div class="action-icon red">
                        <i class="fas fa-minus"></i>
                    </div>
                    <h3>Gasto Rápido</h3>
                    <p>Registrar salida de dinero</p>
                </div>

                <!-- Gastos por categoría específica -->
                <div class="action-card" id="gastoServicios">
                    <div class="action-icon blue">
                        <i class="fas fa-concierge-bell"></i>
                    </div>
                    <h3>Gasto Servicios</h3>
                    <p>Registrar servicios</p>
                </div>
                
                <div class="action-card" id="gastoMarketing">
                    <div class="action-icon orange">
                        <i class="fas fa-bullhorn"></i>
                    </div>
                    <h3>Gasto Marketing</h3>
                    <p>Registrar marketing</p>
                </div>
                
                <div class="action-card" id="gastoRenta">
                    <div class="action-icon green">
                        <i class="fas fa-home"></i>
                    </div>
                    <h3>Gasto Renta</h3>
                    <p>Registrar renta</p>
                </div>
                
                <!-- Arqueo de caja -->
                <div class="action-card" id="arqueosCaja">
                    <div class="action-icon blue">
                        <i class="fas fa-calculator"></i>
                    </div>
                    <h3>Arqueo de Caja</h3>
                    <p>Contar efectivo actual</p>
                </div>
                
                <!-- Reporte de turno -->
                <div class="action-card" id="reporteTurno">
                    <div class="action-icon orange">
                        <i class="fas fa-file-alt"></i>
                    </div>
                    <h3>Reporte Turno</h3>
                    <p>Generar reporte del turno</p>
                </div>
            </div>

            <!-- Movimientos del Día -->
            <div class="movimientos-section">
                <div class="section-header">
                    <h3>Movimientos del Día</h3>
                    <div class="filter-tabs">
                        <button class="tab-btn active" data-filter="todo">Todo</button>
                        <button class="tab-btn" data-filter="entradas">Entradas</button>
                        <button class="tab-btn" data-filter="salidas">Salidas</button>
                    </div>
                </div>
                
                <div class="movimientos-list" id="movimientosList">
                    ${this.renderMovimientos()}
                </div>
            </div>

            <!-- Modal Ingreso/Gasto -->
            <div id="movimientoModal" class="modal hidden">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3 id="modalTitle">Registrar Movimiento</h3>
                        <button class="close-modal">&times;</button>
                    </div>
                    <form id="movimientoForm">
                        <input type="hidden" id="tipoMovimiento" name="tipo">
                        
                        <div class="form-group">
                            <label class="form-label">Descripción</label>
                            <input type="text" class="form-control" name="descripcion" required>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Categoría/Detalle</label>
                            <input type="text" class="form-control" name="categoria" placeholder="Ej: Venta Mesa 3, Compra ingredientes, etc.">
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Monto (Bs)</label>
                            <input type="number" step="0.01" class="form-control" name="monto" required>
                        </div>
                        
                        <div class="modal-actions">
                            <button type="button" class="btn btn-secondary" id="cancelMovimiento">Cancelar</button>
                            <button type="submit" class="btn btn-success" id="confirmarMovimiento">Registrar</button>
                        </div>
                    </form>
                </div>
            </div>

            <!-- Modal Arqueo -->
            <div id="arqueoModal" class="modal hidden">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>Arqueo de Caja</h3>
                        <button class="close-modal">&times;</button>
                    </div>
                    <div class="arqueo-content">
                        <div class="arqueo-section">
                            <h4>Conteo de Billetes</h4>
                            <div class="denominaciones">
                                <div class="denominacion">
                                    <label>Bs 200:</label>
                                    <input type="number" class="denom-input" data-value="200" min="0">
                                    <span class="subtotal">Bs 0</span>
                                </div>
                                <div class="denominacion">
                                    <label>Bs 100:</label>
                                    <input type="number" class="denom-input" data-value="100" min="0">
                                    <span class="subtotal">Bs 0</span>
                                </div>
                                <div class="denominacion">
                                    <label>Bs 50:</label>
                                    <input type="number" class="denom-input" data-value="50" min="0">
                                    <span class="subtotal">Bs 0</span>
                                </div>
                                <div class="denominacion">
                                    <label>Bs 20:</label>
                                    <input type="number" class="denom-input" data-value="20" min="0">
                                    <span class="subtotal">Bs 0</span>
                                </div>
                                <div class="denominacion">
                                    <label>Bs 10:</label>
                                    <input type="number" class="denom-input" data-value="10" min="0">
                                    <span class="subtotal">Bs 0</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="arqueo-summary">
                            <div class="summary-row">
                                <span>Total Contado:</span>
                                <span id="totalContado">Bs 0</span>
                            </div>
                            <div class="summary-row">
                                <span>Caja Sistema:</span>
                                <span id="cajaSistema">Bs ${sucursal.cajaActual.toLocaleString()}</span>
                            </div>
                            <div class="summary-row difference">
                                <span>Diferencia:</span>
                                <span id="diferencia">Bs 0</span>
                            </div>
                        </div>
                        
                        <div class="modal-actions">
                            <button type="button" class="btn btn-secondary close-modal">Cancelar</button>
                            <button type="button" class="btn btn-success" id="confirmarArqueo">Confirmar Arqueo</button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // La asignación de eventos se realiza en loadCaja() para evitar duplicaciones
    }

    renderMovimientos() {
        const movimientos = this.currentSucursal.movimientos;
        return movimientos.map(mov => `
            <div class="movimiento-item ${mov.tipo}">
                <div class="movimiento-icon">
                    <i class="fas fa-${mov.tipo === 'entrada' ? 'arrow-up' : 'arrow-down'}"></i>
                </div>
                <div class="movimiento-info">
                    <div class="movimiento-main">
                        <span class="descripcion">${mov.descripcion}</span>
                        <span class="monto ${mov.tipo}">${mov.monto > 0 ? '+' : ''}Bs ${Math.abs(mov.monto)}</span>
                    </div>
                    <div class="movimiento-details">
                        <span class="categoria">${mov.categoria}</span>
                        <span class="hora">${mov.hora} - ${mov.usuario}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    setupEventListeners() {
        // Quick actions
        document.getElementById('ingresoRapido')?.addEventListener('click', () => {
            this.showMovimientoModal('entrada');
        });

        document.getElementById('gastoRapido')?.addEventListener('click', () => {
            this.showMovimientoModal('salida');
        });

        // Gasto por servicios
        document.getElementById('gastoServicios')?.addEventListener('click', () => {
            this.showMovimientoModal('salida');
            // Prefijar la categoría como Servicios
            const catInput = document.querySelector('#movimientoForm input[name="categoria"]');
            if (catInput) catInput.value = 'Servicios';
        });

        // Gasto por marketing
        document.getElementById('gastoMarketing')?.addEventListener('click', () => {
            this.showMovimientoModal('salida');
            // Prefijar la categoría como Marketing
            const catInput = document.querySelector('#movimientoForm input[name="categoria"]');
            if (catInput) catInput.value = 'Marketing';
        });

        // Gasto por renta
        document.getElementById('gastoRenta')?.addEventListener('click', () => {
            this.showMovimientoModal('salida');
            // Prefijar la categoría como Renta
            const catInput = document.querySelector('#movimientoForm input[name="categoria"]');
            if (catInput) catInput.value = 'Renta';
        });

        document.getElementById('arqueosCaja')?.addEventListener('click', () => {
            this.showArqueoModal();
        });

        document.getElementById('reporteTurno')?.addEventListener('click', () => {
            this.generarReporteTurno();
        });

        // Caja actions
        document.getElementById('abrirCaja')?.addEventListener('click', () => {
            this.abrirCaja();
        });

        document.getElementById('cerrarTurno')?.addEventListener('click', () => {
            this.cerrarTurno();
        });

        // Filter tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.filtrarMovimientos(e.target.dataset.filter);
            });
        });

        // Modal events
        document.querySelectorAll('.close-modal').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.target.closest('.modal').classList.add('hidden');
            });
        });

        document.getElementById('cancelMovimiento')?.addEventListener('click', () => {
            document.getElementById('movimientoModal').classList.add('hidden');
        });

        // Form submission
        document.getElementById('movimientoForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.registrarMovimiento(new FormData(e.target));
        });

        // Arqueo calculations
        document.querySelectorAll('.denom-input').forEach(input => {
            input.addEventListener('input', () => {
                this.calcularArqueo();
            });
        });

        document.getElementById('confirmarArqueo')?.addEventListener('click', () => {
            this.confirmarArqueo();
        });

        // Cambio de sucursal
        const sucursalSelect = document.getElementById('sucursalSelect');
        if (sucursalSelect) {
            sucursalSelect.addEventListener('change', (e) => {
                this.sucursalActual = e.target.value;
                // Volver a renderizar la interfaz de caja para la nueva sucursal
                this.renderCajaContent();
                // Reasignar eventos a los nuevos elementos para evitar duplicados
                this.setupEventListeners();
                // Actualizar el dashboard con los nuevos datos agregados
                this.updateDashboard();
            });
        }
    }

    showMovimientoModal(tipo) {
        const modal = document.getElementById('movimientoModal');
        const title = document.getElementById('modalTitle');
        const tipoInput = document.getElementById('tipoMovimiento');
        const confirmBtn = document.getElementById('confirmarMovimiento');

        title.textContent = tipo === 'entrada' ? 'Registrar Ingreso' : 'Registrar Gasto';
        tipoInput.value = tipo;
        confirmBtn.className = `btn ${tipo === 'entrada' ? 'btn-success' : 'btn-danger'}`;
        confirmBtn.textContent = tipo === 'entrada' ? 'Registrar Ingreso' : 'Registrar Gasto';

        modal.classList.remove('hidden');
    }

    showArqueoModal() {
        const modal = document.getElementById('arqueoModal');
        modal.classList.remove('hidden');
        
        // Reset inputs
        document.querySelectorAll('.denom-input').forEach(input => {
            input.value = '';
        });
        this.calcularArqueo();
    }

    registrarMovimiento(formData) {
        const tipo = formData.get('tipo');
        const descripcion = formData.get('descripcion');
        const categoria = formData.get('categoria');
        // Parsear monto como número. Si no es un número válido, tratar como 0 para evitar NaN
        let monto = parseFloat(formData.get('monto'));
        if (isNaN(monto)) {
            monto = 0;
        }
        if (tipo === 'salida') {
            // Para salidas, el monto debe ser negativo
            monto = -Math.abs(monto);
        }
        const sucursal = this.currentSucursal;
        const nuevoMovimiento = {
            id: sucursal.movimientos.length + 1,
            tipo: tipo,
            descripcion: descripcion,
            categoria: categoria || 'Sin categoría',
            monto: monto,
            hora: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
            usuario: sucursal.turnoActual.usuario
        };

        sucursal.movimientos.unshift(nuevoMovimiento);
        // Actualizar caja actual asegurando que no se convierta en NaN
        const nuevaCaja = sucursal.cajaActual + monto;
        sucursal.cajaActual = isNaN(nuevaCaja) ? 0 : nuevaCaja;

        // Update display for current branch
        this.actualizarCaja();
        this.actualizarMovimientos();

        // Close modal
        document.getElementById('movimientoModal').classList.add('hidden');
        document.getElementById('movimientoForm').reset();

        // Actualizar dashboard con información agregada de todas las cajas
        this.updateDashboard();

        // Save to Firebase
        this.saveToFirebase();
    }

    calcularArqueo() {
        let total = 0;
        document.querySelectorAll('.denom-input').forEach(input => {
            const cantidad = parseInt(input.value) || 0;
            const valor = parseInt(input.dataset.value);
            const subtotal = cantidad * valor;
            
            input.parentElement.querySelector('.subtotal').textContent = `Bs ${subtotal}`;
            total += subtotal;
        });
        document.getElementById('totalContado').textContent = `Bs ${total.toLocaleString()}`;
        const sucursal = this.currentSucursal;
        const diferencia = total - sucursal.cajaActual;
        const diferenciaEl = document.getElementById('diferencia');
        diferenciaEl.textContent = `Bs ${diferencia.toLocaleString()}`;
        diferenciaEl.className = diferencia === 0 ? 'exact' : (diferencia > 0 ? 'positive' : 'negative');
    }

    confirmarArqueo() {
        const totalContado = parseInt(document.getElementById('totalContado').textContent.replace(/[^\d]/g, ''));
        const sucursal = this.currentSucursal;
        const diferencia = totalContado - sucursal.cajaActual;

        if (Math.abs(diferencia) > 0) {
            const confirmar = confirm(`Hay una diferencia de Bs ${diferencia}. ¿Desea ajustar la caja?`);
            if (confirmar) {
                sucursal.cajaActual = totalContado;
                // Registrar movimiento de ajuste en la sucursal seleccionada
                const ajuste = {
                    id: sucursal.movimientos.length + 1,
                    tipo: diferencia > 0 ? 'entrada' : 'salida',
                    descripcion: 'Ajuste por arqueo',
                    categoria: 'Diferencia en conteo',
                    monto: diferencia,
                    hora: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
                    usuario: sucursal.turnoActual.usuario
                };
                sucursal.movimientos.unshift(ajuste);
            }
        }

        this.actualizarCaja();
        // Después de ajuste, actualizar el dashboard con datos agregados
        this.updateDashboard();
        document.getElementById('arqueoModal').classList.add('hidden');
        this.saveToFirebase();
    }

    filtrarMovimientos(filtro) {
        const movimientos = document.querySelectorAll('.movimiento-item');
        movimientos.forEach(mov => {
            if (filtro === 'todo') {
                mov.style.display = 'flex';
            } else if (filtro === 'entradas' && mov.classList.contains('entrada')) {
                mov.style.display = 'flex';
            } else if (filtro === 'salidas' && mov.classList.contains('salida')) {
                mov.style.display = 'flex';
            } else {
                mov.style.display = 'none';
            }
        });
    }

    actualizarCaja() {
        const amountEl = document.querySelector('.amount');
        const sucursal = this.currentSucursal;
        if (amountEl) {
            amountEl.textContent = sucursal.cajaActual.toLocaleString();
        }
        const cajaSistemaEl = document.getElementById('cajaSistema');
        if (cajaSistemaEl) {
            cajaSistemaEl.textContent = `Bs ${sucursal.cajaActual.toLocaleString()}`;
        }
    }

    actualizarMovimientos() {
        const movimientosList = document.getElementById('movimientosList');
        if (movimientosList) {
            movimientosList.innerHTML = this.renderMovimientos();
        }
    }

    abrirCaja() {
        const montoInicial = prompt('Ingrese el monto inicial de caja:', '0');
        if (montoInicial !== null) {
            const monto = parseFloat(montoInicial);
            if (!isNaN(monto)) {
                const sucursal = this.currentSucursal;
                sucursal.cajaActual = monto;
                sucursal.cajaAbierta = true;
                this.loadCaja();
                // Actualizar dashboard
                this.updateDashboard();
            } else {
                alert('Por favor, ingrese un número válido para el monto inicial.');
            }
        }
    }

    cerrarTurno() {
        if (confirm('¿Está seguro de cerrar el turno? Esta acción no se puede deshacer.')) {
            this.generarReporteTurno();
            const sucursal = this.currentSucursal;
            sucursal.cajaAbierta = false;
            this.loadCaja();
            this.updateDashboard();
        }
    }

    generarReporteTurno() {
        const sucursal = this.currentSucursal;
        const entradas = sucursal.movimientos
            .filter(m => m.tipo === 'entrada')
            .reduce((sum, m) => sum + m.monto, 0);
        const salidas = sucursal.movimientos
            .filter(m => m.tipo === 'salida')
            .reduce((sum, m) => sum + Math.abs(m.monto), 0);
        const reporte = {
            sucursal: this.sucursalActual,
            turno: sucursal.turnoActual,
            cajaInicial: sucursal.cajaActual - entradas + salidas,
            entradas: entradas,
            salidas: salidas,
            cajaFinal: sucursal.cajaActual,
            movimientos: sucursal.movimientos.length,
            fecha: new Date().toLocaleDateString('es-ES')
        };
        console.log('Reporte de turno:', reporte);
        alert('Reporte generado. Ver consola para detalles.');
    }

    async saveToFirebase() {
        const user = window.authManager?.getCurrentUser();
        if (user && window.firebaseManager) {
            try {
                await window.firebaseManager.db.collection('caja').doc(user.uid).set({
                    sucursales: this.sucursales,
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                });
                console.log('✅ Datos de caja guardados en Firebase');
            } catch (error) {
                console.error('❌ Error guardando datos de caja:', error);
            }
        }
    }

    /**
     * Calcula los ingresos y gastos agregados de todas las sucursales y
     * actualiza el dashboard. Esta función recorre cada sucursal y suma
     * los montos de entradas y salidas. Posteriormente calcula el
     * beneficio neto y delega la actualización al DashboardManager si
     * existe una función disponible.
     */
    updateDashboard() {
        if (!window.dashboardManager || !window.dashboardManager.updateFromCajas) {
            return;
        }
        let totalIngresos = 0;
        let totalGastosCaja = 0;
        // Preparar acumuladores de categorías
        const categoryTotals = {
            'Ingredientes': 0,
            'Servicios': 0,
            'Marketing': 0,
            'Renta': 0
        };
        // Recorrer sucursales para sumar ingresos y gastos y clasificar gastos
        Object.values(this.sucursales).forEach(suc => {
            suc.movimientos.forEach(mov => {
                if (mov.tipo === 'entrada') {
                    totalIngresos += mov.monto;
                } else if (mov.tipo === 'salida') {
                    const montoAbs = Math.abs(mov.monto);
                    totalGastosCaja += montoAbs;
                    // Clasificar por categoría basándose en descripción y categoría
                    const texto = `${mov.descripcion} ${mov.categoria}`.toLowerCase();
                    if (texto.includes('ingrediente') || texto.includes('compra') || texto.includes('salmón') || texto.includes('roll') || texto.includes('nigiri')) {
                        categoryTotals['Ingredientes'] += montoAbs;
                    } else if (texto.includes('renta') || texto.includes('alquiler')) {
                        categoryTotals['Renta'] += montoAbs;
                    } else if (texto.includes('marketing') || texto.includes('publicidad') || texto.includes('promo')) {
                        categoryTotals['Marketing'] += montoAbs;
                    } else if (texto.includes('servicio') || texto.includes('pago') || texto.includes('proveedor')) {
                        categoryTotals['Servicios'] += montoAbs;
                    } else {
                        // Si no coincide con ninguna categoría, agrupar en Servicios como predeterminado
                        categoryTotals['Servicios'] += montoAbs;
                    }
                }
            });
        });
        // Añadir gastos de personal al total de la categoría Personal
        const personalExpenses = (window.dashboardManager && window.dashboardManager.personalExpenses) || 0;
        // Preparar objeto de categorías completo
        const allCategoryTotals = {
            'Ingredientes': categoryTotals['Ingredientes'],
            'Personal': personalExpenses,
            'Servicios': categoryTotals['Servicios'],
            'Marketing': categoryTotals['Marketing'],
            'Renta': categoryTotals['Renta']
        };
        // Enviar las categorías al dashboard para actualizar la gráfica
        if (window.dashboardManager && typeof window.dashboardManager.setCategoryExpenses === 'function') {
            window.dashboardManager.setCategoryExpenses(allCategoryTotals);
        }
        // Calcular beneficio y crecimiento usando sólo los gastos de caja; la nómina se suma en updateFromCajas
        const beneficio = totalIngresos - totalGastosCaja;
        const crecimiento = totalIngresos > 0 ? ((totalIngresos - totalGastosCaja) / totalIngresos) * 100 : 0;
        const data = {
            ingresosTotales: totalIngresos,
            gastosTotales: totalGastosCaja,
            beneficioNeto: beneficio,
            crecimientoMensual: crecimiento.toFixed(1)
        };
        window.dashboardManager.updateFromCajas(data);
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.cajaManager = new CajaManager();
});