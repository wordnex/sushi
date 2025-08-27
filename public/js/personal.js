// Sistema de Personal
class PersonalManager {
    constructor() {
        this.empleados = [
            {
                id: 1,
                nombre: 'Ana García',
                cargo: 'Gerente',
                telefono: '+591 7123-4567',
                email: 'ana.garcia@sushibites.com',
                salario: 4500,
                fechaIngreso: '2023-01-15',
                estado: 'activo',
                turno: 'tarde',
                ventasHoy: 4250,
                horasTrabajadas: 8,
                avatar: '👩‍💼'
            },
            {
                id: 2,
                nombre: 'Carlos Mendoza',
                cargo: 'Chef Principal',
                telefono: '+591 7234-5678',
                email: 'carlos.mendoza@sushibites.com',
                salario: 3800,
                fechaIngreso: '2023-03-20',
                estado: 'activo',
                turno: 'mañana',
                ventasHoy: 0,
                horasTrabajadas: 8,
                avatar: '👨‍🍳'
            },
            {
                id: 3,
                nombre: 'María López',
                cargo: 'Mesera',
                telefono: '+591 7345-6789',
                email: 'maria.lopez@sushibites.com',
                salario: 2200,
                fechaIngreso: '2023-06-10',
                estado: 'activo',
                turno: 'noche',
                ventasHoy: 1850,
                horasTrabajadas: 6,
                avatar: '👩‍🦰'
            },
            {
                id: 4,
                nombre: 'Roberto Silva',
                cargo: 'Ayudante de Cocina',
                telefono: '+591 7456-7890',
                email: 'roberto.silva@sushibites.com',
                salario: 1800,
                fechaIngreso: '2023-08-05',
                estado: 'vacaciones',
                turno: 'mañana',
                ventasHoy: 0,
                horasTrabajadas: 0,
                avatar: '👨‍🍳'
            }
        ];
        this.turnos = ['mañana', 'tarde', 'noche'];
        this.cargos = ['Gerente', 'Chef Principal', 'Mesera', 'Ayudante de Cocina', 'Cajero'];

        // Indicador para evitar adjuntar múltiples veces los mismos
        // manejadores de eventos. Las funciones de setup solo deben
        // ejecutarse una vez.
        this.listenersAttached = false;
    }

    loadPersonal() {
        this.renderPersonalContent();
        this.setupEventListeners();
        // Attach dynamic action events to the initial employee cards
        // so that view, edit and delete buttons work on first load
        this.attachEmployeeActionEvents();
        // Notificar al dashboard el total de gastos de personal (nómina)
        if (window.dashboardManager && typeof window.dashboardManager.setPersonalExpenses === 'function') {
            window.dashboardManager.setPersonalExpenses(this.calcularNominaTotal());
        }
        // Actualizar el dashboard para recomputar las categorías de gastos con la nueva nómina
        if (window.cajaManager && typeof window.cajaManager.updateDashboard === 'function') {
            window.cajaManager.updateDashboard();
        }
    }

    renderPersonalContent() {
        const personalContent = document.getElementById('personal-content');
        personalContent.innerHTML = `
            <!-- Personal Header -->
            <div class="personal-header">
                <div class="header-stats">
                <div class="stat-item">
                        <span class="stat-number" id="totalEmpleadosStat">${this.empleados.length}</span>
                        <span class="stat-label">Total Empleados</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number" id="activosHoyStat">${this.empleados.filter(e => e.estado === 'activo').length}</span>
                        <span class="stat-label">Activos Hoy</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number" id="nominaMensualStat">Bs ${this.calcularNominaTotal().toLocaleString()}</span>
                        <span class="stat-label">Nómina Mensual</span>
                    </div>
                </div>
                
                <div class="header-actions">
                    <button class="btn btn-secondary" id="exportPersonal">
                        <i class="fas fa-download"></i> Exportar
                    </button>
                    <button class="btn btn-success" id="addEmployee">
                        <i class="fas fa-user-plus"></i> Agregar Empleado
                    </button>
                </div>
            </div>

            <!-- Filters -->
            <div class="filters-section">
                <div class="filter-group">
                    <label>Estado:</label>
                    <select id="filterEstado" class="form-control">
                        <option value="todos">Todos</option>
                        <option value="activo">Activos</option>
                        <option value="vacaciones">En Vacaciones</option>
                        <option value="licencia">En Licencia</option>
                        <option value="inactivo">Inactivos</option>
                    </select>
                </div>
                
                <div class="filter-group">
                    <label>Turno:</label>
                    <select id="filterTurno" class="form-control">
                        <option value="todos">Todos</option>
                        <option value="mañana">Mañana</option>
                        <option value="tarde">Tarde</option>
                        <option value="noche">Noche</option>
                    </select>
                </div>
                
                <div class="filter-group">
                    <label>Cargo:</label>
                    <select id="filterCargo" class="form-control">
                        <option value="todos">Todos</option>
                        ${this.cargos.map(cargo => `<option value="${cargo}">${cargo}</option>`).join('')}
                    </select>
                </div>
                
                <div class="search-group">
                    <input type="text" id="searchEmployee" class="form-control" placeholder="Buscar empleado...">
                    <i class="fas fa-search"></i>
                </div>
            </div>

            <!-- Employee Cards -->
            <div class="employees-grid" id="employeesGrid">
                ${this.renderEmpleados()}
            </div>

            <!-- Performance Section -->
            <div class="performance-section">
                <h3>Rendimiento del Día</h3>
                <div class="performance-cards">
                    ${this.renderPerformanceCards()}
                </div>
            </div>

            <!-- Schedule Section -->
            <div class="schedule-section">
                <div class="section-header">
                    <h3>Horarios de la Semana</h3>
                    <button class="btn btn-primary" id="editSchedule">
                        <i class="fas fa-calendar-alt"></i> Editar Horarios
                    </button>
                </div>
                <div class="schedule-table">
                    ${this.renderScheduleTable()}
                </div>
            </div>

            <!-- Add Employee Modal -->
            <div id="addEmployeeModal" class="modal hidden">
                <div class="modal-content large">
                    <div class="modal-header">
                        <h3>Agregar Nuevo Empleado</h3>
                        <button class="close-modal">&times;</button>
                    </div>
                    <form id="addEmployeeForm">
                        <div class="form-row">
                            <div class="form-group">
                                <label class="form-label">Nombre Completo</label>
                                <input type="text" class="form-control" name="nombre" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Cargo</label>
                                <select class="form-control" name="cargo" required>
                                    <option value="">Seleccionar cargo</option>
                                    ${this.cargos.map(cargo => `<option value="${cargo}">${cargo}</option>`).join('')}
                                </select>
                            </div>
                        </div>
                        
                        <div class="form-row">
                            <div class="form-group">
                                <label class="form-label">Teléfono</label>
                                <input type="tel" class="form-control" name="telefono" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Email</label>
                                <input type="email" class="form-control" name="email" required>
                            </div>
                        </div>
                        
                        <div class="form-row">
                            <div class="form-group">
                                <label class="form-label">Salario Mensual (Bs)</label>
                                <input type="number" class="form-control" name="salario" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Fecha de Ingreso</label>
                                <input type="date" class="form-control" name="fechaIngreso" required>
                            </div>
                        </div>
                        
                        <div class="form-row">
                            <div class="form-group">
                                <label class="form-label">Turno Principal</label>
                                <select class="form-control" name="turno" required>
                                    <option value="">Seleccionar turno</option>
                                    <option value="mañana">Mañana (8:00 - 16:00)</option>
                                    <option value="tarde">Tarde (14:00 - 22:00)</option>
                                    <option value="noche">Noche (18:00 - 02:00)</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Estado</label>
                                <select class="form-control" name="estado" required>
                                    <option value="activo">Activo</option>
                                    <option value="vacaciones">En Vacaciones</option>
                                    <option value="licencia">En Licencia</option>
                                    <option value="inactivo">Inactivo</option>
                                </select>
                            </div>
                        </div>
                        
                        <div class="modal-actions">
                            <button type="button" class="btn btn-secondary" id="cancelAddEmployee">Cancelar</button>
                            <button type="submit" class="btn btn-success">Agregar Empleado</button>
                        </div>
                    </form>
                </div>
            </div>

            <!-- Employee Detail Modal -->
            <div id="employeeDetailModal" class="modal hidden">
                <div class="modal-content large">
                    <div class="modal-header">
                        <h3 id="employeeDetailTitle">Detalles del Empleado</h3>
                        <button class="close-modal">&times;</button>
                    </div>
                    <div id="employeeDetailContent">
                        <!-- Content will be loaded dynamically -->
                    </div>
                </div>
            </div>
        `;
    }

    renderEmpleados() {
        return this.empleados.map(empleado => `
            <div class="employee-card ${empleado.estado}" data-id="${empleado.id}">
                <div class="employee-header">
                    <div class="employee-avatar">${empleado.avatar}</div>
                    <div class="employee-status ${empleado.estado}">
                        ${this.getStatusIcon(empleado.estado)}
                    </div>
                </div>
                
                <div class="employee-info">
                    <h4>${empleado.nombre}</h4>
                    <p class="employee-role">${empleado.cargo}</p>
                    <p class="employee-turno">Turno: ${empleado.turno}</p>
                    
                    <div class="employee-stats">
                        <div class="stat">
                            <span class="stat-label">Salario:</span>
                            <span class="stat-value">Bs ${empleado.salario.toLocaleString()}</span>
                        </div>
                        <div class="stat">
                            <span class="stat-label">Ventas Hoy:</span>
                            <span class="stat-value">Bs ${empleado.ventasHoy.toLocaleString()}</span>
                        </div>
                        <div class="stat">
                            <span class="stat-label">Horas:</span>
                            <span class="stat-value">${empleado.horasTrabajadas}h</span>
                        </div>
                    </div>
                </div>
                
                <div class="employee-actions">
                    <button class="action-btn view" data-id="${empleado.id}" title="Ver detalles">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn edit" data-id="${empleado.id}" title="Editar">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" data-id="${empleado.id}" title="Eliminar">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    renderPerformanceCards() {
        const empleadosActivos = this.empleados.filter(e => e.estado === 'activo' && e.ventasHoy > 0);
        empleadosActivos.sort((a, b) => b.ventasHoy - a.ventasHoy);

        return empleadosActivos.slice(0, 3).map((empleado, index) => `
            <div class="performance-card rank-${index + 1}">
                <div class="rank-badge">#${index + 1}</div>
                <div class="employee-avatar">${empleado.avatar}</div>
                <div class="performance-info">
                    <h4>${empleado.nombre}</h4>
                    <p>${empleado.cargo}</p>
                    <div class="performance-stats">
                        <span class="sales">Bs ${empleado.ventasHoy.toLocaleString()}</span>
                        <span class="hours">${empleado.horasTrabajadas}h trabajadas</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    renderScheduleTable() {
        const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
        
        return `
            <table class="schedule-table-content">
                <thead>
                    <tr>
                        <th>Empleado</th>
                        ${dias.map(dia => `<th>${dia}</th>`).join('')}
                    </tr>
                </thead>
                <tbody>
                    ${this.empleados.filter(e => e.estado === 'activo').map(empleado => `
                        <tr>
                            <td class="employee-name">
                                <span class="avatar">${empleado.avatar}</span>
                                ${empleado.nombre}
                            </td>
                            ${dias.map(() => `
                                <td class="schedule-cell">
                                    <span class="schedule-time">${this.getTurnoHorario(empleado.turno)}</span>
                                </td>
                            `).join('')}
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    getStatusIcon(estado) {
        const icons = {
            'activo': '<i class="fas fa-check-circle"></i>',
            'vacaciones': '<i class="fas fa-umbrella-beach"></i>',
            'licencia': '<i class="fas fa-user-clock"></i>',
            'inactivo': '<i class="fas fa-times-circle"></i>'
        };
        return icons[estado] || '<i class="fas fa-question-circle"></i>';
    }

    getTurnoHorario(turno) {
        const horarios = {
            'mañana': '8:00-16:00',
            'tarde': '14:00-22:00',
            'noche': '18:00-02:00'
        };
        return horarios[turno] || '';
    }

    calcularNominaTotal() {
        return this.empleados.reduce((total, empleado) => total + empleado.salario, 0);
    }

    setupEventListeners() {
        // Evitar adjuntar múltiples veces los mismos manejadores
        if (this.listenersAttached) {
            return;
        }
        this.listenersAttached = true;

        // Add employee button
        document.getElementById('addEmployee')?.addEventListener('click', () => {
            this.showAddEmployeeModal();
        });

        // Filters
        document.getElementById('filterEstado')?.addEventListener('change', () => {
            this.applyFilters();
        });

        document.getElementById('filterTurno')?.addEventListener('change', () => {
            this.applyFilters();
        });

        document.getElementById('filterCargo')?.addEventListener('change', () => {
            this.applyFilters();
        });

        // Search
        document.getElementById('searchEmployee')?.addEventListener('input', (e) => {
            this.searchEmployees(e.target.value);
        });

        // Las acciones de cada empleado se adjuntan por separado para poder ser
        // reejecutadas cada vez que se refresca la grilla. Ver
        // attachEmployeeActionEvents().

        // Modal events
        document.querySelectorAll('.close-modal').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.target.closest('.modal').classList.add('hidden');
            });
        });

        document.getElementById('cancelAddEmployee')?.addEventListener('click', () => {
            this.hideAddEmployeeModal();
        });

        // Form submission
        document.getElementById('addEmployeeForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const form = e.target;
            const editingId = form.dataset.editingId;
            const formData = new FormData(form);
            if (editingId) {
                // Actualizar empleado existente
                this.updateEmployee(parseInt(editingId), formData);
                delete form.dataset.editingId;
            } else {
                // Crear nuevo empleado
                this.addNewEmployee(formData);
            }
        });

        // Export button
        document.getElementById('exportPersonal')?.addEventListener('click', () => {
            this.exportEmployeeData();
        });

        // Edit schedule button
        document.getElementById('editSchedule')?.addEventListener('click', () => {
            this.editSchedule();
        });
    }

    applyFilters() {
        const estadoFilter = document.getElementById('filterEstado').value;
        const turnoFilter = document.getElementById('filterTurno').value;
        const cargoFilter = document.getElementById('filterCargo').value;

        const employeeCards = document.querySelectorAll('.employee-card');
        
        employeeCards.forEach(card => {
            const employeeId = parseInt(card.dataset.id);
            const empleado = this.empleados.find(e => e.id === employeeId);
            
            let show = true;
            
            if (estadoFilter !== 'todos' && empleado.estado !== estadoFilter) {
                show = false;
            }
            
            if (turnoFilter !== 'todos' && empleado.turno !== turnoFilter) {
                show = false;
            }
            
            if (cargoFilter !== 'todos' && empleado.cargo !== cargoFilter) {
                show = false;
            }
            
            card.style.display = show ? 'block' : 'none';
        });
    }

    searchEmployees(searchTerm) {
        const employeeCards = document.querySelectorAll('.employee-card');
        
        employeeCards.forEach(card => {
            const employeeId = parseInt(card.dataset.id);
            const empleado = this.empleados.find(e => e.id === employeeId);
            
            const matchesSearch = empleado.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                empleado.cargo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                empleado.email.toLowerCase().includes(searchTerm.toLowerCase());
            
            card.style.display = matchesSearch ? 'block' : 'none';
        });
    }

    showAddEmployeeModal() {
        document.getElementById('addEmployeeModal').classList.remove('hidden');
    }

    hideAddEmployeeModal() {
        // Ocultar el modal
        const modal = document.getElementById('addEmployeeModal');
        if (modal) {
            modal.classList.add('hidden');
        }
        // Resetear el formulario y limpiar estado de edición
        const form = document.getElementById('addEmployeeForm');
        if (form) {
            form.reset();
            delete form.dataset.editingId;
        }
        // Restablecer el título y el texto del botón del formulario
        const titleEl = document.querySelector('#addEmployeeModal h3');
        if (titleEl) {
            titleEl.textContent = 'Agregar Nuevo Empleado';
        }
        const submitBtn = document.querySelector('#addEmployeeForm button[type="submit"]');
        if (submitBtn) {
            submitBtn.textContent = 'Agregar Empleado';
        }
    }

    addNewEmployee(formData) {
        const newEmployee = {
            id: this.empleados.length + 1,
            nombre: formData.get('nombre'),
            cargo: formData.get('cargo'),
            telefono: formData.get('telefono'),
            email: formData.get('email'),
            // Convertir salario a número. Si no se proporciona un valor
            // válido, se usa 0 para evitar NaN en la interfaz.
            salario: parseFloat(formData.get('salario')) || 0,
            fechaIngreso: formData.get('fechaIngreso'),
            estado: formData.get('estado'),
            turno: formData.get('turno'),
            ventasHoy: 0,
            horasTrabajadas: 0,
            avatar: this.getRandomAvatar()
        };

        this.empleados.push(newEmployee);
        // Ocultar el modal y refrescar la grilla
        this.hideAddEmployeeModal();
        this.refreshEmployeeGrid();
        // Notificar al dashboard el nuevo total de nómina para que se
        // actualicen las métricas financieras y la gráfica de gastos
        if (window.dashboardManager && typeof window.dashboardManager.setPersonalExpenses === 'function') {
            window.dashboardManager.setPersonalExpenses(this.calcularNominaTotal());
        }
        // También actualizar el dashboard para recomputar las categorías de gastos
        if (window.cajaManager && typeof window.cajaManager.updateDashboard === 'function') {
            window.cajaManager.updateDashboard();
        }
        // Guardar en Firebase (si está configurado)
        this.saveToFirebase();
    }

    /**
     * Elimina un empleado por su ID del arreglo de empleados. Tras
     * eliminarlo se actualiza la grilla, la nómina y se notifican
     * los cambios al dashboard y a la caja para recalcular las
     * categorías de gastos. También guarda los datos actualizados
     * en Firebase si está configurado.
     * @param {number} employeeId
     */
    deleteEmployee(employeeId) {
        const index = this.empleados.findIndex(e => e.id === employeeId);
        if (index === -1) return;
        this.empleados.splice(index, 1);
        // Actualizar interfaz y métricas
        this.refreshEmployeeGrid();
        // Actualizar nómina y dashboard
        if (window.dashboardManager && typeof window.dashboardManager.setPersonalExpenses === 'function') {
            window.dashboardManager.setPersonalExpenses(this.calcularNominaTotal());
        }
        if (window.cajaManager && typeof window.cajaManager.updateDashboard === 'function') {
            window.cajaManager.updateDashboard();
        }
        this.saveToFirebase();
    }

    /**
     * Actualiza los datos de un empleado existente usando un FormData
     * proveniente del formulario de edición. Conserva el ID y el
     * avatar del empleado. Tras actualizar, oculta el modal y
     * actualiza la interfaz, nómina y categorías.
     * @param {number} id
     * @param {FormData} formData
     */
    updateEmployee(id, formData) {
        const idx = this.empleados.findIndex(e => e.id === id);
        if (idx === -1) return;
        const emp = this.empleados[idx];
        emp.nombre = formData.get('nombre') || emp.nombre;
        emp.cargo = formData.get('cargo') || emp.cargo;
        emp.telefono = formData.get('telefono') || emp.telefono;
        emp.email = formData.get('email') || emp.email;
        emp.salario = parseFloat(formData.get('salario')) || 0;
        emp.fechaIngreso = formData.get('fechaIngreso') || emp.fechaIngreso;
        emp.estado = formData.get('estado') || emp.estado;
        emp.turno = formData.get('turno') || emp.turno;
        // Después de actualizar, ocultar el modal y refrescar
        this.hideAddEmployeeModal();
        this.refreshEmployeeGrid();
        // Notificar al dashboard y a caja de los nuevos totales
        if (window.dashboardManager && typeof window.dashboardManager.setPersonalExpenses === 'function') {
            window.dashboardManager.setPersonalExpenses(this.calcularNominaTotal());
        }
        if (window.cajaManager && typeof window.cajaManager.updateDashboard === 'function') {
            window.cajaManager.updateDashboard();
        }
        this.saveToFirebase();
    }

    /**
     * Adjunta manejadores de eventos a las acciones de cada tarjeta de
     * empleado. Este método debe llamarse cada vez que se vuelve a
     * renderizar la grilla de empleados para que los botones recién
     * generados respondan a los clics.
     */
    attachEmployeeActionEvents() {
        // Ver detalles
        document.querySelectorAll('.action-btn.view').forEach(btn => {
            btn.onclick = (e) => {
                const id = parseInt(e.target.closest('.action-btn').dataset.id);
                this.showEmployeeDetail(id);
            };
        });
        // Editar empleado
        document.querySelectorAll('.action-btn.edit').forEach(btn => {
            btn.onclick = (e) => {
                const id = parseInt(e.target.closest('.action-btn').dataset.id);
                this.editEmployee(id);
            };
        });
        // Eliminar empleado
        document.querySelectorAll('.action-btn.delete').forEach(btn => {
            btn.onclick = (e) => {
                const id = parseInt(e.target.closest('.action-btn').dataset.id);
                this.deleteEmployee(id);
            };
        });
    }

    getRandomAvatar() {
        const avatars = ['👨‍💼', '👩‍💼', '👨‍🍳', '👩‍🍳', '👨‍🦰', '👩‍🦰', '👨‍🦱', '👩‍🦱'];
        return avatars[Math.floor(Math.random() * avatars.length)];
    }

    /**
     * Actualiza las estadísticas del encabezado (total de empleados,
     * activos hoy y nómina mensual) con los valores actuales.
     */
    updateStats() {
        const totalEl = document.getElementById('totalEmpleadosStat');
        const activosEl = document.getElementById('activosHoyStat');
        const nominaEl = document.getElementById('nominaMensualStat');
        if (totalEl) totalEl.textContent = this.empleados.length;
        if (activosEl) activosEl.textContent = this.empleados.filter(e => e.estado === 'activo').length;
        if (nominaEl) nominaEl.textContent = 'Bs ' + this.calcularNominaTotal().toLocaleString();
    }

    showEmployeeDetail(employeeId) {
        const empleado = this.empleados.find(e => e.id === employeeId);
        if (!empleado) return;

        document.getElementById('employeeDetailTitle').textContent = `${empleado.nombre} - ${empleado.cargo}`;
        
        const detailContent = document.getElementById('employeeDetailContent');
        detailContent.innerHTML = `
            <div class="employee-detail-content">
                <div class="detail-section">
                    <h4>Información Personal</h4>
                    <div class="detail-grid">
                        <div class="detail-item">
                            <label>Nombre:</label>
                            <span>${empleado.nombre}</span>
                        </div>
                        <div class="detail-item">
                            <label>Cargo:</label>
                            <span>${empleado.cargo}</span>
                        </div>
                        <div class="detail-item">
                            <label>Teléfono:</label>
                            <span>${empleado.telefono}</span>
                        </div>
                        <div class="detail-item">
                            <label>Email:</label>
                            <span>${empleado.email}</span>
                        </div>
                        <div class="detail-item">
                            <label>Fecha de Ingreso:</label>
                            <span>${empleado.fechaIngreso}</span>
                        </div>
                        <div class="detail-item">
                            <label>Estado:</label>
                            <span class="status ${empleado.estado}">${empleado.estado}</span>
                        </div>
                    </div>
                </div>
                
                <div class="detail-section">
                    <h4>Información Laboral</h4>
                    <div class="detail-grid">
                        <div class="detail-item">
                            <label>Salario Mensual:</label>
                            <span>Bs ${empleado.salario.toLocaleString()}</span>
                        </div>
                        <div class="detail-item">
                            <label>Turno:</label>
                            <span>${empleado.turno} (${this.getTurnoHorario(empleado.turno)})</span>
                        </div>
                        <div class="detail-item">
                            <label>Ventas Hoy:</label>
                            <span>Bs ${empleado.ventasHoy.toLocaleString()}</span>
                        </div>
                        <div class="detail-item">
                            <label>Horas Trabajadas:</label>
                            <span>${empleado.horasTrabajadas}h</span>
                        </div>
                    </div>
                </div>
                
                <div class="detail-actions">
                    <button class="btn btn-primary" onclick="window.personalManager.editEmployee(${empleado.id})">
                        <i class="fas fa-edit"></i> Editar
                    </button>
                    <button class="btn btn-danger" onclick="window.personalManager.deleteEmployee(${empleado.id})">
                        <i class="fas fa-trash"></i> Eliminar
                    </button>
                </div>
            </div>
        `;

        document.getElementById('employeeDetailModal').classList.remove('hidden');
    }

    editEmployee(employeeId) {
        const empleado = this.empleados.find(e => e.id === employeeId);
        if (!empleado) return;

        // Close detail modal if open
        document.getElementById('employeeDetailModal').classList.add('hidden');
        
        // Pre-fill form with employee data
        const form = document.getElementById('addEmployeeForm');
        form.nombre.value = empleado.nombre;
        form.cargo.value = empleado.cargo;
        form.telefono.value = empleado.telefono;
        form.email.value = empleado.email;
        form.salario.value = empleado.salario;
        form.fechaIngreso.value = empleado.fechaIngreso;
        form.estado.value = empleado.estado;
        form.turno.value = empleado.turno;

        // Change modal title and button
        document.querySelector('#addEmployeeModal h3').textContent = 'Editar Empleado';
        document.querySelector('#addEmployeeForm button[type="submit"]').textContent = 'Actualizar Empleado';

        // Store editing ID
        form.dataset.editingId = employeeId;

        this.showAddEmployeeModal();
    }

    contactEmployee(employeeId) {
        const empleado = this.empleados.find(e => e.id === employeeId);
        if (!empleado) return;

        const options = [
            `Llamar a ${empleado.telefono}`,
            `Enviar email a ${empleado.email}`,
            'Enviar mensaje WhatsApp'
        ];

        const choice = prompt(`Contactar a ${empleado.nombre}:\n\n1. ${options[0]}\n2. ${options[1]}\n3. ${options[2]}\n\nIngrese el número de opción:`);

        switch(choice) {
            case '1':
                window.open(`tel:${empleado.telefono}`);
                break;
            case '2':
                window.open(`mailto:${empleado.email}`);
                break;
            case '3':
                window.open(`https://wa.me/${empleado.telefono.replace(/[^\d]/g, '')}`);
                break;
            default:
                break;
        }
    }

    refreshEmployeeGrid() {
        const grid = document.getElementById('employeesGrid');
        if (grid) {
            grid.innerHTML = this.renderEmpleados();
            // Actualizar estadísticas del encabezado
            this.updateStats();
            // Actualizar secciones dependientes de la lista de empleados
            // Rendimiento del día (top vendedores)
            const perfContainer = document.querySelector('.performance-cards');
            if (perfContainer) {
                perfContainer.innerHTML = this.renderPerformanceCards();
            }
            // Horarios de la semana (tabla de horarios)
            const scheduleContainer = document.querySelector('.schedule-table');
            if (scheduleContainer) {
                scheduleContainer.innerHTML = this.renderScheduleTable();
            }
            // Reattach dynamic events each time the grid is refreshed
            this.attachEmployeeActionEvents();
            // Ensure static event listeners remain attached (no-op if already attached)
            this.setupEventListeners();
        }
    }

    exportEmployeeData() {
        const data = this.empleados.map(emp => ({
            Nombre: emp.nombre,
            Cargo: emp.cargo,
            Teléfono: emp.telefono,
            Email: emp.email,
            Salario: emp.salario,
            'Fecha Ingreso': emp.fechaIngreso,
            Estado: emp.estado,
            Turno: emp.turno
        }));

        console.log('Exportando datos de empleados:', data);
        alert('Datos de empleados exportados a Excel');
    }

    editSchedule() {
        alert('Función de edición de horarios en desarrollo');
    }

    async saveToFirebase() {
        const user = window.authManager?.getCurrentUser();
        if (user && window.firebaseManager) {
            try {
                await window.firebaseManager.db.collection('personal').doc(user.uid).set({
                    empleados: this.empleados,
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                });
                console.log('✅ Datos de personal guardados en Firebase');
            } catch (error) {
                console.error('❌ Error guardando datos de personal:', error);
            }
        }
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.personalManager = new PersonalManager();
});