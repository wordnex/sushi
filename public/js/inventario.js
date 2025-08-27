// Sistema de Inventario
class InventarioManager {
    constructor() {
        this.productos = [
            {
                id: 1,
                nombre: 'Arroz para Sushi',
                categoria: 'Granos',
                cantidad: 50,
                unidad: 'kg',
                minimo: 20,
                precio: 6,
                vencimiento: '15/09/2025',
                estado: 'normal',
                icon: '🌾'
            },
            {
                id: 2,
                nombre: 'Salmón Fresco',
                categoria: 'Pescado',
                cantidad: 2,
                unidad: 'kg',
                minimo: 3,
                precio: 65,
                vencimiento: '16/08/2025',
                estado: 'bajo',
                icon: '🐟'
            },
            {
                id: 3,
                nombre: 'Atún Fresco',
                categoria: 'Pescado',
                cantidad: 3,
                unidad: 'kg',
                minimo: 2,
                precio: 55,
                vencimiento: '27/08/2025',
                estado: 'normal',
                icon: '🐟'
            },
            {
                id: 4,
                nombre: 'Alga Nori',
                categoria: 'Vegetales',
                cantidad: 200,
                unidad: 'hojas',
                minimo: 50,
                precio: 0.5,
                vencimiento: '20/12/2025',
                estado: 'normal',
                icon: '🌿'
            }
        ];
        this.filtroActual = 'todos';
    }

    loadInventario() {
        // Render the inventory view. Event listeners will be
        // attached within `renderInventarioContent()` to avoid
        // registering duplicate handlers every time the user navigates
        // back to the inventory section.
        this.renderInventarioContent();
    }

    renderInventarioContent() {
        const inventarioContent = document.getElementById('inventario-content');
        inventarioContent.innerHTML = `
            <!-- Header Controls -->
            <div class="inventory-header">
                <div class="search-section">
                    <div class="search-bar">
                        <i class="fas fa-search"></i>
                        <input type="text" placeholder="Buscar productos..." id="searchInventory">
                    </div>
                </div>
                
                <div class="filter-section">
                    <button class="filter-btn active" data-filter="todos">Todos</button>
                    <button class="filter-btn" data-filter="bajo">Stock Bajo</button>
                    <button class="filter-btn" data-filter="vencen">Vencen Pronto</button>
                    <button class="filter-btn" data-filter="critico">Crítico</button>
                </div>

                <button class="btn btn-success" id="addProduct">
                    <i class="fas fa-plus"></i> Agregar Producto
                </button>
            </div>

            <!-- Inventory Grid -->
            <div class="inventory-grid" id="inventoryGrid">
                ${this.renderProductos()}
            </div>

            <!-- Add Product Modal -->
            <div id="addProductModal" class="modal hidden">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>Agregar Producto</h3>
                        <button class="close-modal">&times;</button>
                    </div>
                    <form id="addProductForm">
                        <div class="form-group">
                            <label class="form-label">Nombre del Producto</label>
                            <input type="text" class="form-control" name="nombre" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Categoría</label>
                            <select class="form-control" name="categoria" required>
                                <option value="">Seleccionar categoría</option>
                                <option value="Granos">Granos</option>
                                <option value="Pescado">Pescado</option>
                                <option value="Vegetales">Vegetales</option>
                                <option value="Condimentos">Condimentos</option>
                                <option value="Otros">Otros</option>
                            </select>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label class="form-label">Cantidad</label>
                                <input type="number" class="form-control" name="cantidad" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Unidad</label>
                                <select class="form-control" name="unidad" required>
                                    <option value="kg">kg</option>
                                    <option value="unidades">unidades</option>
                                    <option value="litros">litros</option>
                                    <option value="hojas">hojas</option>
                                </select>
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label class="form-label">Stock Mínimo</label>
                                <input type="number" class="form-control" name="minimo" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Precio Unitario (Bs)</label>
                                <input type="number" step="0.01" class="form-control" name="precio" required>
                            </div>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Fecha de Vencimiento</label>
                            <input type="date" class="form-control" name="vencimiento" required>
                        </div>
                        <div class="modal-actions">
                            <button type="button" class="btn btn-secondary" id="cancelAdd">Cancelar</button>
                            <button type="submit" class="btn btn-success">Agregar Producto</button>
                        </div>
                    </form>
                </div>
            </div>
        `;

        this.setupEventListeners();
    }

    renderProductos() {
        const productosFiltrados = this.filtrarProductos();
        
        return productosFiltrados.map(producto => `
            <div class="product-card ${producto.estado}" data-id="${producto.id}">
                <div class="product-header">
                    <div class="product-icon">${producto.icon}</div>
                    <div class="product-status ${producto.estado}">
                        ${this.getStatusIcon(producto.estado)}
                    </div>
                </div>
                
                <div class="product-info">
                    <h4>${producto.nombre}</h4>
                    <p class="product-category">${producto.categoria}</p>
                    
                    <div class="quantity-info">
                        <span class="current-stock">${producto.cantidad} ${producto.unidad}</span>
                        <span class="min-stock">/ ${producto.minimo} min</span>
                    </div>
                    
                    <div class="product-details">
                        <div class="detail-row">
                            <span>Precio:</span>
                            <span>Bs ${producto.precio}/${producto.unidad}</span>
                        </div>
                        <div class="detail-row">
                            <span>Vence:</span>
                            <span>${producto.vencimiento}</span>
                        </div>
                    </div>
                </div>
                
                <div class="product-actions">
                    <button class="action-btn edit" data-id="${producto.id}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn add-stock" data-id="${producto.id}">
                        <i class="fas fa-plus"></i>
                    </button>
                    <button class="action-btn remove-stock" data-id="${producto.id}">
                        <i class="fas fa-minus"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    getStatusIcon(estado) {
        switch(estado) {
            case 'bajo':
                return '<i class="fas fa-exclamation-triangle"></i>';
            case 'critico':
                return '<i class="fas fa-exclamation-circle"></i>';
            case 'vence':
                return '<i class="fas fa-clock"></i>';
            default:
                return '<i class="fas fa-check-circle"></i>';
        }
    }

    setupEventListeners() {
        // Search functionality
        const searchInput = document.getElementById('searchInventory');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.filtrarPorTexto(e.target.value);
            });
        }

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.filtroActual = e.target.dataset.filter;
                this.actualizarGrid();
            });
        });

        // Add product button
        const addProductBtn = document.getElementById('addProduct');
        if (addProductBtn) {
            addProductBtn.addEventListener('click', () => {
                this.showAddProductModal();
            });
        }

        // Product actions
        document.querySelectorAll('.action-btn.edit').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.target.closest('.action-btn').dataset.id);
                this.editProduct(productId);
            });
        });

        document.querySelectorAll('.action-btn.add-stock').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.target.closest('.action-btn').dataset.id);
                this.adjustStock(productId, 'add');
            });
        });

        document.querySelectorAll('.action-btn.remove-stock').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.target.closest('.action-btn').dataset.id);
                this.adjustStock(productId, 'remove');
            });
        });

        // Modal events
        const modal = document.getElementById('addProductModal');
        const closeModal = document.querySelector('.close-modal');
        const cancelBtn = document.getElementById('cancelAdd');

        if (closeModal) {
            closeModal.addEventListener('click', () => {
                this.hideAddProductModal();
            });
        }

        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => {
                this.hideAddProductModal();
            });
        }

        // Form submission
        const addProductForm = document.getElementById('addProductForm');
        if (addProductForm) {
            addProductForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addNewProduct(new FormData(e.target));
            });
        }
    }

    filtrarProductos() {
        let productos = [...this.productos];

        switch(this.filtroActual) {
            case 'bajo':
                productos = productos.filter(p => p.cantidad <= p.minimo);
                break;
            case 'vencen':
                productos = productos.filter(p => this.vencePronto(p.vencimiento));
                break;
            case 'critico':
                productos = productos.filter(p => p.cantidad < p.minimo * 0.5);
                break;
        }

        return productos;
    }

    vencePronto(fechaVencimiento) {
        const hoy = new Date();
        const vencimiento = new Date(fechaVencimiento.split('/').reverse().join('-'));
        const diasDiferencia = (vencimiento - hoy) / (1000 * 60 * 60 * 24);
        return diasDiferencia <= 30;
    }

    filtrarPorTexto(texto) {
        const productos = document.querySelectorAll('.product-card');
        productos.forEach(producto => {
            const nombre = producto.querySelector('h4').textContent.toLowerCase();
            if (nombre.includes(texto.toLowerCase())) {
                producto.style.display = 'block';
            } else {
                producto.style.display = 'none';
            }
        });
    }

    actualizarGrid() {
        const grid = document.getElementById('inventoryGrid');
        if (grid) {
            grid.innerHTML = this.renderProductos();
            this.setupEventListeners();
        }
    }

    showAddProductModal() {
        const modal = document.getElementById('addProductModal');
        if (modal) {
            modal.classList.remove('hidden');
        }
    }

    hideAddProductModal() {
        const modal = document.getElementById('addProductModal');
        if (modal) {
            modal.classList.add('hidden');
            document.getElementById('addProductForm').reset();
        }
    }

    addNewProduct(formData) {
        const newProduct = {
            id: this.productos.length + 1,
            nombre: formData.get('nombre'),
            categoria: formData.get('categoria'),
            cantidad: parseInt(formData.get('cantidad')),
            unidad: formData.get('unidad'),
            minimo: parseInt(formData.get('minimo')),
            precio: parseFloat(formData.get('precio')),
            vencimiento: new Date(formData.get('vencimiento')).toLocaleDateString('es-ES'),
            estado: 'normal',
            icon: this.getCategoryIcon(formData.get('categoria'))
        };

        // Determinar estado
        if (newProduct.cantidad <= newProduct.minimo) {
            newProduct.estado = 'bajo';
        }
        if (this.vencePronto(newProduct.vencimiento)) {
            newProduct.estado = 'vence';
        }

        this.productos.push(newProduct);
        this.hideAddProductModal();
        this.actualizarGrid();
        this.saveToFirebase();
    }

    getCategoryIcon(categoria) {
        const icons = {
            'Granos': '🌾',
            'Pescado': '🐟',
            'Vegetales': '🌿',
            'Condimentos': '🧂',
            'Otros': '📦'
        };
        return icons[categoria] || '📦';
    }

    adjustStock(productId, action) {
        const producto = this.productos.find(p => p.id === productId);
        if (!producto) return;

        const cantidad = prompt(`¿Cuánto ${action === 'add' ? 'agregar' : 'quitar'}?`, '1');
        if (!cantidad || isNaN(cantidad)) return;

        const cantidadNum = parseInt(cantidad);
        
        if (action === 'add') {
            producto.cantidad += cantidadNum;
        } else {
            producto.cantidad = Math.max(0, producto.cantidad - cantidadNum);
        }

        // Actualizar estado
        if (producto.cantidad <= producto.minimo) {
            producto.estado = 'bajo';
        } else if (producto.cantidad < producto.minimo * 0.5) {
            producto.estado = 'critico';
        } else {
            producto.estado = 'normal';
        }

        this.actualizarGrid();
        this.saveToFirebase();
    }

    editProduct(productId) {
        const producto = this.productos.find(p => p.id === productId);
        if (!producto) return;

        // Implementar modal de edición
        console.log('Editando producto:', producto);
    }

    async saveToFirebase() {
        const user = window.authManager?.getCurrentUser();
        if (user && window.firebaseManager) {
            try {
                await window.firebaseManager.db.collection('inventory').doc(user.uid).set({
                    productos: this.productos,
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                });
                console.log('✅ Inventario guardado en Firebase');
            } catch (error) {
                console.error('❌ Error guardando inventario:', error);
            }
        }
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.inventarioManager = new InventarioManager();
});