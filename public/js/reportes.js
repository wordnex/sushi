// Sistema de Reportes
class ReportesManager {
    constructor() {
        this.dateRange = {
            desde: '01/08/2025',
            hasta: '13/08/2025'
        };
        this.currentPeriod = 'semana';
        this.charts = {};
        this.reportData = {
            ventasTotales: 12450,
            gastosTotales: 2180,
            gananciaNeta: 10270,
            ticketsPromedio: 47,
            platoMasVendido: 'Roll Tempura',
            empleadoDestacado: 'Ana García'
        };
    }

    loadReportes() {
        // Render the reports view. Event listeners are attached within
        // `renderReportesContent()` to avoid duplicates. Charts are created
        // after rendering the view.
        this.renderReportesContent();
        this.createCharts();
    }

    renderReportesContent() {
        const reportesContent = document.getElementById('reportes-content');
        reportesContent.innerHTML = `
            <!-- Report Header -->
            <div class="report-header">
                <div class="date-range">
                    <label>Desde:</label>
                    <input type="date" id="fechaDesde" value="2025-08-01">
                    <label>Hasta:</label>
                    <input type="date" id="fechaHasta" value="2025-08-13">
                </div>
                
                <div class="period-selector">
                    <button class="period-btn" data-period="hoy">Hoy</button>
                    <button class="period-btn active" data-period="semana">Semana</button>
                    <button class="period-btn" data-period="mes">Mes</button>
                    <button class="period-btn" data-period="año">Año</button>
                </div>

                <button class="btn btn-primary" id="generateReport">
                    <i class="fas fa-download"></i> Generar Reporte
                </button>
            </div>

            <!-- Stats Overview -->
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="icon green">
                        <i class="fas fa-dollar-sign"></i>
                    </div>
                    <div class="value">Bs ${this.reportData.ventasTotales.toLocaleString()}</div>
                    <div class="label">Ventas Totales</div>
                    <div class="change positive">
                        <i class="fas fa-arrow-up"></i> +18.5%
                    </div>
                </div>

                <div class="stat-card">
                    <div class="icon red">
                        <i class="fas fa-credit-card"></i>
                    </div>
                    <div class="value">Bs ${this.reportData.gastosTotales.toLocaleString()}</div>
                    <div class="label">Gastos Totales</div>
                    <div class="change negative">
                        <i class="fas fa-arrow-down"></i> -5.2%
                    </div>
                </div>

                <div class="stat-card">
                    <div class="icon blue">
                        <i class="fas fa-chart-line"></i>
                    </div>
                    <div class="value">Bs ${this.reportData.gananciaNeta.toLocaleString()}</div>
                    <div class="label">Ganancia Neta</div>
                    <div class="change positive">
                        <i class="fas fa-arrow-up"></i> +22.1%
                    </div>
                </div>

                <div class="stat-card">
                    <div class="icon orange">
                        <i class="fas fa-receipt"></i>
                    </div>
                    <div class="value">Bs ${this.reportData.ticketsPromedio}</div>
                    <div class="label">Tickets Promedio</div>
                    <div class="change positive">
                        <i class="fas fa-arrow-up"></i> +3.8%
                    </div>
                </div>
            </div>

            <!-- Highlights Section -->
            <div class="highlights-section">
                <div class="highlight-card">
                    <div class="highlight-icon">
                        <i class="fas fa-star"></i>
                    </div>
                    <div class="highlight-info">
                        <h4>Plato Más Vendido</h4>
                        <p>${this.reportData.platoMasVendido}</p>
                        <span class="highlight-stat">19 unidades</span>
                    </div>
                </div>

                <div class="highlight-card">
                    <div class="highlight-icon">
                        <i class="fas fa-user-star"></i>
                    </div>
                    <div class="highlight-info">
                        <h4>Empleado Destacado</h4>
                        <p>${this.reportData.empleadoDestacado}</p>
                        <span class="highlight-stat">Bs 4.250 en ventas</span>
                    </div>
                </div>
            </div>

            <!-- Charts Section -->
            <div class="charts-section">
                <!-- Top 10 Platos -->
                <div class="chart-card">
                    <h3>Top 10 Platos</h3>
                    <div class="top-items-list">
                        <div class="top-item">
                            <div class="item-info">
                                <span class="item-name">Roll Tempura</span>
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: 100%"></div>
                                </div>
                            </div>
                            <span class="item-value">19</span>
                        </div>
                        <div class="top-item">
                            <div class="item-info">
                                <span class="item-name">Sashimi Salmón</span>
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: 85%"></div>
                                </div>
                            </div>
                            <span class="item-value">16</span>
                        </div>
                        <div class="top-item">
                            <div class="item-info">
                                <span class="item-name">Nigiri Atún</span>
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: 70%"></div>
                                </div>
                            </div>
                            <span class="item-value">13</span>
                        </div>
                        <div class="top-item">
                            <div class="item-info">
                                <span class="item-name">Roll California</span>
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: 55%"></div>
                                </div>
                            </div>
                            <span class="item-value">10</span>
                        </div>
                    </div>
                </div>

                <!-- Charts removed for better performance -->
            </div>

            <!-- Detailed Tables -->
            <div class="tables-section">
                <!-- Ventas Detalladas -->
                <div class="table-card">
                    <div class="table-header">
                        <h3>Ventas Detalladas</h3>
                        <button class="btn btn-secondary">
                            <i class="fas fa-download"></i> Exportar
                        </button>
                    </div>
                    <div class="table-content">
                        <table>
                            <thead>
                                <tr>
                                    <th>Fecha</th>
                                    <th>Ticket</th>
                                    <th>Cliente</th>
                                    <th>Items</th>
                                    <th>Total</th>
                                    <th>Método Pago</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>13/08/2025</td>
                                    <td>#001234</td>
                                    <td>Mesa 5</td>
                                    <td>3 items</td>
                                    <td>Bs 125</td>
                                    <td>Efectivo</td>
                                </tr>
                                <tr>
                                    <td>13/08/2025</td>
                                    <td>#001233</td>
                                    <td>Delivery</td>
                                    <td>2 items</td>
                                    <td>Bs 85</td>
                                    <td>QR</td>
                                </tr>
                                <tr>
                                    <td>12/08/2025</td>
                                    <td>#001232</td>
                                    <td>Mesa 2</td>
                                    <td>4 items</td>
                                    <td>Bs 180</td>
                                    <td>Tarjeta</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Análisis de Productos -->
                <div class="table-card">
                    <div class="table-header">
                        <h3>Análisis de Productos</h3>
                        <button class="btn btn-secondary">
                            <i class="fas fa-download"></i> Exportar
                        </button>
                    </div>
                    <div class="table-content">
                        <table>
                            <thead>
                                <tr>
                                    <th>Producto</th>
                                    <th>Vendidos</th>
                                    <th>Ingresos</th>
                                    <th>% del Total</th>
                                    <th>Tendencia</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Roll Tempura</td>
                                    <td>19</td>
                                    <td>Bs 475</td>
                                    <td>23.5%</td>
                                    <td><span class="trend positive">↗ +15%</span></td>
                                </tr>
                                <tr>
                                    <td>Sashimi Salmón</td>
                                    <td>16</td>
                                    <td>Bs 720</td>
                                    <td>35.6%</td>
                                    <td><span class="trend positive">↗ +8%</span></td>
                                </tr>
                                <tr>
                                    <td>Nigiri Atún</td>
                                    <td>13</td>
                                    <td>Bs 455</td>
                                    <td>22.5%</td>
                                    <td><span class="trend negative">↘ -3%</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;

        this.setupEventListeners();
    }

    setupEventListeners() {
        // Period selector
        document.querySelectorAll('.period-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentPeriod = e.target.dataset.period;
                this.updateReportData();
            });
        });

        // Date range inputs
        document.getElementById('fechaDesde')?.addEventListener('change', (e) => {
            this.dateRange.desde = e.target.value;
            this.updateReportData();
        });

        document.getElementById('fechaHasta')?.addEventListener('change', (e) => {
            this.dateRange.hasta = e.target.value;
            this.updateReportData();
        });

        // Generate report button
        document.getElementById('generateReport')?.addEventListener('click', () => {
            this.generatePDFReport();
        });

        // Export buttons
        document.querySelectorAll('.btn-secondary').forEach(btn => {
            if (btn.textContent.includes('Exportar')) {
                btn.addEventListener('click', () => {
                    this.exportTableData(btn);
                });
            }
        });
    }

    createCharts() {
        // Charts removed for better performance
        console.log('Charts disabled');
    }

    createVentasPorDiaChart() {
        const ctx = document.getElementById('ventasPorDiaChart');
        if (!ctx) return;

        this.charts.ventasPorDia = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
                datasets: [{
                    label: 'Ventas (Bs)',
                    data: [1200, 1800, 1500, 2100, 2500, 1900, 1800],
                    backgroundColor: '#28a745',
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return 'Bs ' + value.toLocaleString();
                            }
                        }
                    }
                }
            }
        });
    }

    createMetodosPagoChart() {
        const ctx = document.getElementById('metodosPagoChart');
        if (!ctx) return;

        this.charts.metodosPago = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Efectivo', 'Tarjeta', 'QR'],
                datasets: [{
                    data: [60, 25, 15],
                    backgroundColor: ['#28a745', '#007bff', '#fd7e14'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    createTendenciaMensualChart() {
        const ctx = document.getElementById('tendenciaMensualChart');
        if (!ctx) return;

        this.charts.tendenciaMensual = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
                datasets: [{
                    label: 'Ventas',
                    data: [8000, 8500, 9200, 8800, 10500, 12000],
                    borderColor: '#dc3545',
                    backgroundColor: 'rgba(220, 53, 69, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return 'Bs ' + (value / 1000) + 'k';
                            }
                        }
                    }
                }
            }
        });
    }

    updateReportData() {
        // Simulate data update based on period/date range
        console.log(`Updating report data for period: ${this.currentPeriod}`);
        console.log(`Date range: ${this.dateRange.desde} - ${this.dateRange.hasta}`);
        
        // Update charts with new data
        Object.values(this.charts).forEach(chart => {
            if (chart && chart.update) {
                chart.update();
            }
        });
    }

    generatePDFReport() {
        // Simulate PDF generation
        const reportData = {
            period: this.currentPeriod,
            dateRange: this.dateRange,
            stats: this.reportData,
            generatedAt: new Date().toLocaleString('es-ES')
        };

        console.log('Generating PDF report:', reportData);
        
        // Show loading state
        const btn = document.getElementById('generateReport');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generando...';
        btn.disabled = true;

        // Simulate PDF generation delay
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
            alert('Reporte PDF generado exitosamente');
        }, 2000);
    }

    exportTableData(button) {
        const tableCard = button.closest('.table-card');
        const tableName = tableCard.querySelector('h3').textContent;
        
        console.log(`Exporting table: ${tableName}`);
        
        // Show loading state
        const originalText = button.innerHTML;
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Exportando...';
        button.disabled = true;

        // Simulate export delay
        setTimeout(() => {
            button.innerHTML = originalText;
            button.disabled = false;
            alert(`Datos de "${tableName}" exportados a Excel`);
        }, 1500);
    }

    async saveReportData() {
        const user = window.authManager?.getCurrentUser();
        if (user && window.firebaseManager) {
            try {
                await window.firebaseManager.db.collection('reports').doc(user.uid).set({
                    reportData: this.reportData,
                    dateRange: this.dateRange,
                    currentPeriod: this.currentPeriod,
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                });
                console.log('✅ Datos de reportes guardados en Firebase');
            } catch (error) {
                console.error('❌ Error guardando datos de reportes:', error);
            }
        }
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.reportesManager = new ReportesManager();
});