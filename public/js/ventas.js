// Sistema de Ventas
class VentasManager {
    constructor() {
        this.ventasHoy = 2450;
        this.tickets = 47;
        this.promedio = 52;
        this.pedidoActual = [];
        this.menuItems = [
            {
                id: 1,
                nombre: 'Roll Tempura',
                precio: 25,
                categoria: 'Rolls',
                imagen: '🍣',
                vendidosHoy: 12
            },
            {
                id: 2,
                nombre: 'Sashimi Salmón',
                precio: 45,
                categoria: 'Sashimi',
                imagen: '🍣',
                vendidosHoy: 8
            },
            {
                id: 3,
                nombre: 'Nigiri Atún',
                precio: 35,
                categoria: 'Nigiri',
                imagen: '🍣',
                vendidosHoy: 15
            },
            {
                id: 4,
                nombre: 'Maki Pepino',
                precio: 20,
                categoria: 'Maki',
                imagen: '🥒',
                vendidosHoy: 6
            }
        ];
    }

    loadVentas() {
        // Render sales view. Event listeners are attached within
        // `renderVentasContent()` to avoid duplicate registrations
        this.renderVentasContent();
    }

    renderVentasContent() {
        const ventasContent = document.getElementById('ventas-content');
        ventasContent.innerHTML = `
            <!-- Stats Cards -->
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="icon green">
                        <i class="fas fa-cash-register"></i>
                    </div>
                    <div class="value">Bs ${this.ventasHoy.toLocaleString()}</div>
                    <div class="label">Ventas Hoy</div>
                </div>

                <div class="stat-card">
                    <div class="icon blue">
                        <i class="fas fa-receipt"></i>
                    </div>
                    <div class="value">${this.tickets}</div>
                    <div class="label">Tickets</div>
                </div>

                <div class="stat-card">
                    <div class="icon orange">
                        <i class="fas fa-chart-bar"></i>
                    </div>
                    <div class="value">Bs ${this.promedio}</div>
                    <div class="label">Promedio</div>
                </div>
            </div>

            <!-- Main Content -->
            <div class="ventas-layout">
                <!-- Menu Section -->
                <div class="menu-section">
                    <div class="section-header">
                        <h3>Menú del Día</h3>
                        <div class="search-bar">
                            <i class="fas fa-search"></i>
                            <input type="text" placeholder="Buscar platos..." id="searchMenu">
                        </div>
                    </div>
                    
                    <div class="menu-grid" id="menuGrid">
                        ${this.renderMenuItems()}
                    </div>
                </div>

                <!-- Order Section -->
                <div class="order-section">
                    <div class="section-header">
                        <h3>Pedido Actual</h3>
                        <button class="btn btn-secondary" id="clearOrder">Limpiar</button>
                    </div>
                    
                    <div class="order-items" id="orderItems">
                        <div class="empty-order">
                            <i class="fas fa-shopping-cart"></i>
                            <p>Selecciona platos para comenzar</p>
                        </div>
                    </div>

                    <div class="order-summary">
                        <div class="summary-row">
                            <span>Subtotal:</span>
                            <span id="subtotal">Bs 0</span>
                        </div>
                        <div class="summary-row">
                            <span>IVA (13%):</span>
                            <span id="iva">Bs 0</span>
                        </div>
                        <div class="summary-row total">
                            <span>Total:</span>
                            <span id="total">Bs 0</span>
                        </div>
                    </div>

                    <div class="payment-methods">
                        <h4>Método de Pago</h4>
                        <div class="payment-buttons">
                            <button class="payment-btn active" data-method="efectivo">
                                <i class="fas fa-money-bill"></i>
                                Efectivo
                            </button>
                            <button class="payment-btn" data-method="tarjeta">
                                <i class="fas fa-credit-card"></i>
                                Tarjeta
                            </button>
                            <button class="payment-btn" data-method="qr">
                                <i class="fas fa-qrcode"></i>
                                QR
                            </button>
                        </div>
                    </div>

                    <button class="btn btn-success btn-large" id="processOrder" disabled>
                        <i class="fas fa-check"></i>
                        Procesar Pedido
                    </button>
                </div>
            </div>
        `;

        this.updateOrderDisplay();
    }

    renderMenuItems() {
        return this.menuItems.map(item => `
            <div class="menu-item" data-id="${item.id}">
                <div class="item-image">${item.imagen}</div>
                <div class="item-info">
                    <h4>${item.nombre}</h4>
                    <p class="item-category">${item.categoria}</p>
                    <p class="item-sales">Vendidos hoy: ${item.vendidosHoy}</p>
                </div>
                <div class="item-price">Bs ${item.precio}</div>
                <button class="add-btn" data-id="${item.id}">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
        `).join('');
    }

    setupEventListeners() {
        // Add item to order
        document.querySelectorAll('.add-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const itemId = parseInt(e.target.closest('.add-btn').dataset.id);
                this.addToOrder(itemId);
            });
        });

        // Search functionality
        document.getElementById('searchMenu').addEventListener('input', (e) => {
            this.filterMenu(e.target.value);
        });

        // Clear order
        document.getElementById('clearOrder').addEventListener('click', () => {
            this.clearOrder();
        });

        // Payment method selection
        document.querySelectorAll('.payment-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.payment-btn').forEach(b => b.classList.remove('active'));
                e.target.closest('.payment-btn').classList.add('active');
            });
        });

        // Process order
        document.getElementById('processOrder').addEventListener('click', () => {
            this.processOrder();
        });
    }

    addToOrder(itemId) {
        const item = this.menuItems.find(i => i.id === itemId);
        if (!item) return;

        const existingItem = this.pedidoActual.find(i => i.id === itemId);
        if (existingItem) {
            existingItem.cantidad++;
        } else {
            this.pedidoActual.push({
                ...item,
                cantidad: 1
            });
        }

        this.updateOrderDisplay();
    }

    removeFromOrder(itemId) {
        const itemIndex = this.pedidoActual.findIndex(i => i.id === itemId);
        if (itemIndex > -1) {
            if (this.pedidoActual[itemIndex].cantidad > 1) {
                this.pedidoActual[itemIndex].cantidad--;
            } else {
                this.pedidoActual.splice(itemIndex, 1);
            }
        }
        this.updateOrderDisplay();
    }

    updateOrderDisplay() {
        const orderItems = document.getElementById('orderItems');
        
        if (this.pedidoActual.length === 0) {
            orderItems.innerHTML = `
                <div class="empty-order">
                    <i class="fas fa-shopping-cart"></i>
                    <p>Selecciona platos para comenzar</p>
                </div>
            `;
            document.getElementById('processOrder').disabled = true;
        } else {
            orderItems.innerHTML = this.pedidoActual.map(item => `
                <div class="order-item">
                    <div class="item-details">
                        <span class="item-name">${item.nombre}</span>
                        <span class="item-price">Bs ${item.precio}</span>
                    </div>
                    <div class="quantity-controls">
                        <button class="qty-btn minus" data-id="${item.id}">-</button>
                        <span class="quantity">${item.cantidad}</span>
                        <button class="qty-btn plus" data-id="${item.id}">+</button>
                    </div>
                    <div class="item-total">Bs ${(item.precio * item.cantidad).toFixed(2)}</div>
                </div>
            `).join('');

            // Add event listeners for quantity controls
            document.querySelectorAll('.qty-btn.minus').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const itemId = parseInt(e.target.dataset.id);
                    this.removeFromOrder(itemId);
                });
            });

            document.querySelectorAll('.qty-btn.plus').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const itemId = parseInt(e.target.dataset.id);
                    this.addToOrder(itemId);
                });
            });

            document.getElementById('processOrder').disabled = false;
        }

        this.updateOrderSummary();
    }

    updateOrderSummary() {
        const subtotal = this.pedidoActual.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
        const iva = subtotal * 0.13;
        const total = subtotal + iva;

        document.getElementById('subtotal').textContent = `Bs ${subtotal.toFixed(2)}`;
        document.getElementById('iva').textContent = `Bs ${iva.toFixed(2)}`;
        document.getElementById('total').textContent = `Bs ${total.toFixed(2)}`;
    }

    clearOrder() {
        this.pedidoActual = [];
        this.updateOrderDisplay();
    }

    filterMenu(searchTerm) {
        const menuItems = document.querySelectorAll('.menu-item');
        menuItems.forEach(item => {
            const itemName = item.querySelector('h4').textContent.toLowerCase();
            if (itemName.includes(searchTerm.toLowerCase())) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    }

    async processOrder() {
        if (this.pedidoActual.length === 0) return;

        const paymentMethod = document.querySelector('.payment-btn.active').dataset.method;
        const total = this.pedidoActual.reduce((sum, item) => sum + (item.precio * item.cantidad), 0) * 1.13;

        try {
            // Simulate order processing
            document.getElementById('processOrder').innerHTML = '<i class="fas fa-spinner fa-spin"></i> Procesando...';
            document.getElementById('processOrder').disabled = true;

            await new Promise(resolve => setTimeout(resolve, 2000));

            // Update stats
            this.ventasHoy += total;
            this.tickets++;
            this.promedio = this.ventasHoy / this.tickets;

            // Save to Firebase
            await this.saveOrder({
                items: this.pedidoActual,
                total: total,
                paymentMethod: paymentMethod,
                timestamp: new Date()
            });

            // Clear order
            this.clearOrder();

            // Update display
            this.updateStatsCards();

            // Show success message
            this.showSuccessMessage('Pedido procesado exitosamente');

        } catch (error) {
            console.error('Error procesando pedido:', error);
            this.showErrorMessage('Error al procesar el pedido');
        } finally {
            document.getElementById('processOrder').innerHTML = '<i class="fas fa-check"></i> Procesar Pedido';
            document.getElementById('processOrder').disabled = false;
        }
    }

    updateStatsCards() {
        const statsCards = document.querySelectorAll('.stat-card .value');
        if (statsCards[0]) statsCards[0].textContent = `Bs ${this.ventasHoy.toLocaleString()}`;
        if (statsCards[1]) statsCards[1].textContent = this.tickets.toString();
        if (statsCards[2]) statsCards[2].textContent = `Bs ${Math.round(this.promedio)}`;
    }

    async saveOrder(orderData) {
        const user = window.authManager?.getCurrentUser();
        if (user && window.firebaseManager) {
            try {
                await window.firebaseManager.db.collection('orders').add({
                    userId: user.uid,
                    ...orderData
                });
            } catch (error) {
                console.error('Error guardando pedido:', error);
            }
        }
    }

    showSuccessMessage(message) {
        // Create and show success notification
        const notification = document.createElement('div');
        notification.className = 'alert alert-success';
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    showErrorMessage(message) {
        // Create and show error notification
        const notification = document.createElement('div');
        notification.className = 'alert alert-error';
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.ventasManager = new VentasManager();
});