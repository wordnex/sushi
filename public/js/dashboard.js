// Gestor del Dashboard - VERSIÓN LIMPIA SIN BUCLES
class DashboardManager {
    constructor() {
        this.financialData = {
            ingresosTotales: 4200,
            gastosTotales: 850,
            beneficioNeto: 3350,
            crecimientoMensual: 8.2,
            ventasHoy: 12,
            clientesHoy: 8,
            ticketPromedio: 52,
            productosVendidos: 45
        };
        this.isInitialized = false;
        this.contentRendered = false;
        this.updateInterval = null;
        this.currentTime = new Date();

        // Data for the financial chart (Ingresos vs Gastos)
        // Each element represents a month with incomes and expenses.
        this.chartData = {
            labels: [
                'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun',
                'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'
            ],
            ingresos: [4200, 4800, 5100, 5300, 5600, 6000, 6200, 6400, 6800, 7100, 7300, 7600],
            gastos:   [850,  900,  950,  1000, 1050, 1100, 1150, 1200, 1250, 1300, 1350, 1400]
        };

        // Data for expenses by category (torta de Gastos por Categoría)
        // The values represent the proportion of expenses by category.
        this.expensesData = {
            labels: ['Ingredientes', 'Personal', 'Servicios', 'Marketing', 'Renta'],
            valores: [40, 25, 15, 10, 10]
        };

        this.expensesChart = null;

        this.financialChart = null;

        // Current timeframe selection. Default to monthly view.
        this.currentTimeframe = 'mensual';

        // Total de gastos de personal (nómina). Este valor será
        // establecido por PersonalManager y se sumará a los gastos
        // totales al calcular las métricas financieras y la gráfica
        // de gastos por categoría. Se inicializa en 0.
        this.personalExpenses = 0;

        /*
         * Define multiple datasets for different timeframes. These data
         * structures will be used to update the line chart when the
         * corresponding filter button is selected. The values are
         * illustrative; in a real application they should be loaded
         * dynamically from the backend.
         */
        this.datasets = {
            diario: {
                labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
                ingresos: [500, 700, 650, 800, 900, 1100, 1050],
                gastos:   [300, 350, 325, 400, 420, 460, 430]
            },
            mensual: this.chartData,
            anual: {
                labels: ['2021', '2022', '2023', '2024', '2025'],
                ingresos: [48000, 52000, 58000, 60000, 63000],
                gastos:   [15000, 16000, 17000, 18000, 19000]
            },
            total: {
                labels: ['Total'],
                ingresos: [this.chartData.ingresos.reduce((a, b) => a + b, 0)],
                gastos:   [this.chartData.gastos.reduce((a, b) => a + b, 0)]
            }
        };
    }

    init() {
        console.log('Dashboard init - isInitialized:', this.isInitialized);
        if (this.isInitialized) {
            console.log('Dashboard already initialized, skipping...');
            return;
        }
        this.isInitialized = true;
        this.loadDashboard();
    }

    loadDashboard() {
        console.log('Loading dashboard - contentRendered:', this.contentRendered);
        const dashboardContent = document.getElementById('dashboard-content');
        if (!dashboardContent) {
            console.error('Dashboard content element not found');
            return;
        }
        
        // Only render content once
        if (!this.contentRendered) {
            this.renderDashboardContent();
            this.contentRendered = true;
        }
        
        this.updateFinancialCards();
        // Create charts if needed
        this.createCharts();

        // Attach event listeners to filter buttons after rendering
        this.attachFilterEvents();
        // Initialize data and charts based on the default timeframe
        this.updateDataForTimeframe(this.currentTimeframe);
    }

    renderDashboardContent() {
        console.log('Rendering dashboard content...');
        const dashboardContent = document.getElementById('dashboard-content');
        
        // Clear existing content first
        dashboardContent.innerHTML = '';
        
        dashboardContent.innerHTML = `
            <!-- Timeframe filter buttons placed above the stats cards -->
            <div class="filter-buttons">
                <button class="btn btn-secondary filter-btn" data-timeframe="diario">Diario</button>
                <button class="btn btn-secondary filter-btn" data-timeframe="mensual">Mensual</button>
                <button class="btn btn-secondary filter-btn" data-timeframe="anual">Anual</button>
                <button class="btn btn-secondary filter-btn" data-timeframe="total">Total</button>
            </div>

            <!-- Stats Cards -->
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="icon green">
                        <i class="fas fa-dollar-sign"></i>
                    </div>
                    <div class="value" id="ingresosTotales">Bs 4.200</div>
                    <div class="label">Ingresos Totales</div>
                    <div class="change positive">
                        <i class="fas fa-arrow-up"></i> +8.2%
                    </div>
                </div>

                <div class="stat-card">
                    <div class="icon red">
                        <i class="fas fa-credit-card"></i>
                    </div>
                    <div class="value" id="gastosTotales">Bs 850</div>
                    <div class="label">Gastos Totales</div>
                    <div class="change negative">
                        <i class="fas fa-arrow-down"></i> -3.1%
                    </div>
                </div>

                <div class="stat-card">
                    <div class="icon blue">
                        <i class="fas fa-chart-line"></i>
                    </div>
                    <div class="value" id="beneficioNeto">Bs 3.350</div>
                    <div class="label">Beneficio Neto</div>
                    <div class="change positive">
                        <i class="fas fa-arrow-up"></i> +12.8%
                    </div>
                </div>

                <div class="stat-card">
                    <div class="icon orange">
                        <i class="fas fa-percentage"></i>
                    </div>
                    <div class="value" id="crecimientoMensual">+8.2%</div>
                    <div class="label">Crecimiento Mensual</div>
                    <div class="change positive">vs mes anterior</div>
                </div>
            </div>

            <div class="charts-grid">
                <div class="chart-card">
                    <h3>Ingresos vs Gastos</h3>
                    <canvas id="financialChart"></canvas>
                </div>
                <div class="chart-card">
                    <h3>Gastos por Categoría</h3>
                    <canvas id="expensesChart"></canvas>
                </div>
            </div>

            <!-- Recent Transactions -->
            <div class="table-card">
                <div class="table-header">
                    <h3>Transacciones Recientes</h3>
                </div>
                <div class="table-content">
                    <table>
                        <thead>
                            <tr>
                                <th>Fecha</th>
                                <th>Descripción</th>
                                <th>Categoría</th>
                                <th>Monto</th>
                                <th>Estado</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>15/01/2024</td>
                                <td>Venta - Mesa 5</td>
                                <td>Ingresos</td>
                                <td class="positive">+Bs 125</td>
                                <td><span class="badge-success">Completado</span></td>
                            </tr>
                            <tr>
                                <td>15/01/2024</td>
                                <td>Compra Ingredientes</td>
                                <td>Gastos</td>
                                <td class="negative">-Bs 340</td>
                                <td><span class="badge-success">Completado</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        `;

        // No event listeners needed since charts are removed
    }

    // Event listeners removed - no charts to handle

    updateFinancialCards() {
        const elementos = {
            ingresosTotales: document.getElementById('ingresosTotales'),
            gastosTotales: document.getElementById('gastosTotales'),
            beneficioNeto: document.getElementById('beneficioNeto'),
            crecimientoMensual: document.getElementById('crecimientoMensual')
        };

        if (elementos.ingresosTotales) {
            elementos.ingresosTotales.textContent = `Bs ${this.financialData.ingresosTotales.toLocaleString()}`;
        }
        if (elementos.gastosTotales) {
            elementos.gastosTotales.textContent = `Bs ${this.financialData.gastosTotales.toLocaleString()}`;
        }
        if (elementos.beneficioNeto) {
            elementos.beneficioNeto.textContent = `Bs ${this.financialData.beneficioNeto.toLocaleString()}`;
        }
        if (elementos.crecimientoMensual) {
            elementos.crecimientoMensual.textContent = `+${this.financialData.crecimientoMensual}%`;
        }
    }

    /**
     * Actualiza los datos financieros del dashboard a partir de los datos
     * agregados de las distintas cajas (sucursales). Recibe un objeto
     * con los totales de ingresos, gastos, beneficio neto y crecimiento
     * porcentual. Tras asignar los valores, actualiza las tarjetas.
     * @param {{ingresosTotales:number,gastosTotales:number,beneficioNeto:number,crecimientoMensual:number|string}} data 
     */
    updateFromCajas(data) {
        if (!data) return;
        // Ingresos totales provenientes de las cajas
        const ingresosTotales = data.ingresosTotales || 0;
        // Gastos de caja (no incluyen nómina)
        const gastosCaja = data.gastosTotales || 0;
        // Sumar los gastos de personal
        const gastosTotales = gastosCaja + this.personalExpenses;
        // Calcular beneficio neto
        const beneficio = ingresosTotales - gastosTotales;
        // El crecimiento mensual puede venir calculado desde caja;
        // si no existe, utilizamos el valor actual
        const crecimiento = data.crecimientoMensual || this.financialData.crecimientoMensual || 0;

        // Actualizar financialData
        this.financialData.ingresosTotales = ingresosTotales;
        this.financialData.gastosTotales = gastosTotales;
        this.financialData.beneficioNeto = beneficio;
        this.financialData.crecimientoMensual = crecimiento;

        // Actualizar la categoría "Personal" en el gráfico de gastos por categoría
        const idx = this.expensesData.labels.indexOf('Personal');
        if (idx !== -1) {
            this.expensesData.valores[idx] = this.personalExpenses;
        }
        // Actualizar tarjetas y gráficas
        this.updateFinancialCards();
        this.createCharts();
    }

    /**
     * Crea las gráficas del dashboard usando Chart.js. Si una gráfica
     * ya existe se destruye antes de volverla a crear para evitar fugas
     * de memoria. La gráfica compara los ingresos y gastos mensuales.
     */
    createCharts() {
        // Esperar a que el contenedor canvas exista en el DOM
        const canvas = document.getElementById('financialChart');
        if (!canvas) {
            return;
        }

        // Destruir gráfica existente si fuera necesario
        if (this.financialChart) {
            this.financialChart.destroy();
            this.financialChart = null;
        }

        const ctx = canvas.getContext('2d');
        this.financialChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: this.chartData.labels,
                datasets: [
                    {
                        label: 'Ingresos',
                        data: this.chartData.ingresos,
                        borderColor: 'rgba(40, 167, 69, 1)',
                        backgroundColor: 'rgba(40, 167, 69, 0.1)',
                        tension: 0.3,
                        fill: true
                    },
                    {
                        label: 'Gastos',
                        data: this.chartData.gastos,
                        borderColor: 'rgba(220, 53, 69, 1)',
                        backgroundColor: 'rgba(220, 53, 69, 0.1)',
                        tension: 0.3,
                        fill: true
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Bolivianos (Bs)'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Mes'
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return `${context.dataset.label}: Bs ${context.parsed.y.toLocaleString()}`;
                            }
                        }
                    }
                }
            }
        });

        // Crear el gráfico de gastos por categoría
        this.createExpensesChart();
    }

    /**
     * Crea el gráfico de tipo doughnut para mostrar la distribución
     * de los gastos por categoría. Si la gráfica ya existe se destruye
     * antes de volver a crearla. Utiliza la información de
     * this.expensesData para poblar las etiquetas y valores.
     */
    createExpensesChart() {
        const canvas = document.getElementById('expensesChart');
        if (!canvas) return;

        // Destruir la gráfica previa si existe
        if (this.expensesChart) {
            this.expensesChart.destroy();
            this.expensesChart = null;
        }

        const ctx = canvas.getContext('2d');
        this.expensesChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: this.expensesData.labels,
                datasets: [
                    {
                        data: this.expensesData.valores,
                        backgroundColor: [
                            'rgba(220, 53, 69, 0.8)',  // Ingredientes
                            'rgba(255, 193, 7, 0.8)',  // Personal
                            'rgba(23, 162, 184, 0.8)', // Servicios
                            'rgba(40, 167, 69, 0.8)',  // Marketing
                            'rgba(108, 117, 125, 0.8)' // Renta
                        ],
                        borderColor: '#fff',
                        borderWidth: 2
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    },
                    tooltip: {
                        callbacks: {
                            label: (context) => {
                                const label = context.label || '';
                                const value = context.parsed;
                                const data = context.chart.data.datasets[0].data;
                                const total = data.reduce((a, b) => a + b, 0);
                                const percentage = total ? ((value / total) * 100).toFixed(1) : 0;
                                return `${label}: Bs ${value.toLocaleString()} (${percentage}%)`;
                            }
                        }
                    }
                }
            }
        });
    }

    // Charts functionality completely removed

    updateFinancialData(newData) {
        this.financialData = { ...this.financialData, ...newData };
        this.updateFinancialCards();
    }

    /**
     * Attach click handlers to the timeframe filter buttons. When a button
     * is clicked, update the charts and financial cards to reflect the
     * chosen timeframe and visually highlight the active button.
     */
    attachFilterEvents() {
        const buttons = document.querySelectorAll('.filter-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const timeframe = btn.getAttribute('data-timeframe');
                if (!timeframe || timeframe === this.currentTimeframe) return;
                this.currentTimeframe = timeframe;
                this.updateDataForTimeframe(timeframe);
                // Update button active state
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
        // Set initial active button
        const initialBtn = document.querySelector(`.filter-btn[data-timeframe="${this.currentTimeframe}"]`);
        if (initialBtn) initialBtn.classList.add('active');
    }

    /**
     * Given a timeframe key (diario, mensual, anual, total), update
     * internal chartData, financial cards and redraw the charts.
     */
    updateDataForTimeframe(timeframe) {
        const data = this.datasets[timeframe] || this.chartData;
        // Update chartData for the line chart
        this.chartData = {
            labels: [...data.labels],
            ingresos: [...data.ingresos],
            gastos:   [...data.gastos]
        };
        // Compute totals and growth for financial cards
        const totalIngresos = data.ingresos.reduce((a, b) => a + b, 0);
        // Incluir la nómina en los gastos totales
        const totalGastos   = data.gastos.reduce((a, b) => a + b, 0) + this.personalExpenses;
        this.financialData.ingresosTotales = totalIngresos;
        this.financialData.gastosTotales   = totalGastos;
        this.financialData.beneficioNeto   = totalIngresos - totalGastos;
        // Growth calculation: compare last point with the previous one if possible
        if (data.ingresos.length > 1) {
            const prev = data.ingresos[data.ingresos.length - 2];
            const curr = data.ingresos[data.ingresos.length - 1];
            this.financialData.crecimientoMensual = prev ? (((curr - prev) / prev) * 100).toFixed(1) : 0;
        } else {
            this.financialData.crecimientoMensual = 0;
        }
        // Update cards and charts
        this.updateFinancialCards();
        this.createCharts();
    }

    /**
     * Establece el total de gastos de personal (nómina) y actualiza
     * automáticamente las métricas financieras y la gráfica de
     * gastos por categoría. Este método debe ser invocado por
     * PersonalManager después de calcular la nómina.
     *
     * @param {number} amount - Total de salarios del personal
     */
    setPersonalExpenses(amount) {
        this.personalExpenses = Number(amount) || 0;
        // Recalcular para el timeframe actual con los nuevos gastos de personal
        this.updateDataForTimeframe(this.currentTimeframe);
    }

    /**
     * Actualiza la distribución de gastos por categoría. Recibe un
     * objeto donde cada clave es una categoría y su valor es el total
     * gastado en esa categoría. Se mantendrá el orden predefinido de
     * categorías para que la gráfica sea consistente. Después de
     * actualizar los datos se redibuja el gráfico de gastos.
     * @param {Object<string,number>} totals Totales de gastos por categoría
     */
    setCategoryExpenses(totals) {
        const categoriasOrdenadas = ['Ingredientes', 'Personal', 'Servicios', 'Marketing', 'Renta'];
        this.expensesData.labels = categoriasOrdenadas;
        this.expensesData.valores = categoriasOrdenadas.map(cat => totals[cat] || 0);
        // Redibujar la gráfica de gastos
        this.createCharts();
    }
}

// INICIALIZACIÓN ÚNICA Y SEGURA
(function() {
    if (window.dashboardManagerCreated) return;
    window.dashboardManagerCreated = true;
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initDashboard);
    } else {
        initDashboard();
    }
    
    function initDashboard() {
        if (!window.dashboardManager) {
            window.dashboardManager = new DashboardManager();
            console.log('Dashboard manager created');
        }
    }
})();