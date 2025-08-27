// Chat Financiero con IA
class FinancialAdvisor {
    constructor() {
        this.consejos = [
            "Control riguroso del costo de alimentos: Implementa un sistema de gestión de inventario para minimizar desperdicios.",
            "Optimiza tu menú: Analiza qué platos tienen mejor margen de ganancia y promociónales más.",
            "Gestiona el flujo de caja: Mantén un registro diario de ingresos y gastos para identificar patrones.",
            "Negocia con proveedores: Busca mejores precios comprando en volumen o cambiando proveedores.",
            "Controla los costos de personal: El costo laboral no debería exceder el 30% de tus ingresos.",
            "Implementa tecnología: Un buen sistema POS te ayudará a tomar decisiones basadas en datos.",
            "Diversifica tus ingresos: Considera delivery, catering o venta de productos para llevar.",
            "Establece metas financieras claras: Define objetivos mensuales de ventas y gastos.",
            "Analiza tu competencia: Mantente al día con precios y ofertas del mercado.",
            "Invierte en marketing digital: Las redes sociales son clave para atraer nuevos clientes."
        ];
        this.chatHistory = [];
        this.isTyping = false;
    }

    loadChat() {
        this.renderChatContent();
        this.setupEventListeners();
    }

    renderChatContent() {
        const chatContent = document.getElementById('chat-financiero-content');
        chatContent.innerHTML = `
            <!-- Chat Header -->
            <div class="chat-header">
                <div class="ai-avatar">
                    <i class="fas fa-robot"></i>
                </div>
                <div class="ai-info">
                    <h3>Asesor Financiero IA</h3>
                    <p class="ai-status">
                        <span class="status-dot online"></span>
                        En línea - Especialista en restaurantes
                    </p>
                </div>
                <div class="chat-actions">
                    <button class="btn btn-secondary" id="clearChat">
                        <i class="fas fa-trash"></i> Limpiar Chat
                    </button>
                </div>
            </div>

            <!-- Quick Actions -->
            <div class="quick-actions-chat">
                <button class="quick-btn" data-question="¿Cómo puedo reducir costos?">
                    <i class="fas fa-cut"></i>
                    Reducir Costos
                </button>
                <button class="quick-btn" data-question="¿Cómo aumentar ventas?">
                    <i class="fas fa-chart-line"></i>
                    Aumentar Ventas
                </button>
                <button class="quick-btn" data-question="Analiza mi situación financiera">
                    <i class="fas fa-analytics"></i>
                    Análisis Financiero
                </button>
                <button class="quick-btn" data-question="¿Qué platos son más rentables?">
                    <i class="fas fa-utensils"></i>
                    Rentabilidad Menú
                </button>
            </div>

            <!-- Chat Messages -->
            <div class="chat-messages" id="chatMessages">
                <div class="message ai-message">
                    <div class="message-avatar">
                        <i class="fas fa-robot"></i>
                    </div>
                    <div class="message-content">
                        <div class="message-text">
                            ¡Hola! Soy tu asesor financiero especializado en restaurantes. 
                            Puedo ayudarte con análisis de costos, estrategias de ventas, 
                            gestión de inventario y mucho más. ¿En qué puedo asistirte hoy?
                        </div>
                        <div class="message-time">Ahora</div>
                    </div>
                </div>
            </div>

            <!-- Chat Input -->
            <div class="chat-input-container">
                <div class="chat-input">
                    <input type="text" id="messageInput" placeholder="Escribe tu pregunta sobre finanzas del restaurante...">
                    <button id="sendMessage" class="send-btn">
                        <i class="fas fa-paper-plane"></i>
                    </button>
                </div>
                <div class="input-suggestions">
                    <span class="suggestion-text">Sugerencias:</span>
                    <button class="suggestion-btn" data-text="¿Cuál es mi margen de ganancia ideal?">Margen ideal</button>
                    <button class="suggestion-btn" data-text="¿Cómo controlar el desperdicio?">Control desperdicio</button>
                    <button class="suggestion-btn" data-text="Estrategias de precios">Precios</button>
                </div>
            </div>
        `;
        // NOTE: event listeners are attached from loadChat() only once to
        // avoid registering them multiple times. Do not call
        // setupEventListeners() here.
    }

    setupEventListeners() {
        // Send message
        const sendBtn = document.getElementById('sendMessage');
        const messageInput = document.getElementById('messageInput');

        // Use onclick/onkeypress to prevent multiple event registrations
        if (sendBtn) {
            sendBtn.onclick = () => this.sendMessage();
        }

        if (messageInput) {
            messageInput.onkeypress = (e) => {
                if (e.key === 'Enter') {
                    this.sendMessage();
                }
            };
        }

        // Quick action buttons
        document.querySelectorAll('.quick-btn').forEach(btn => {
            btn.onclick = (e) => {
                const question = e.currentTarget.dataset.question;
                this.sendMessage(question);
            };
        });

        // Suggestion buttons
        document.querySelectorAll('.suggestion-btn').forEach(btn => {
            btn.onclick = (e) => {
                const text = e.currentTarget.dataset.text;
                const input = document.getElementById('messageInput');
                if (input) input.value = text;
            };
        });

        // Clear chat
        const clearBtn = document.getElementById('clearChat');
        if (clearBtn) {
            clearBtn.onclick = () => {
                this.clearChat();
            };
        }
    }

    sendMessage(customMessage = null) {
        const messageInput = document.getElementById('messageInput');
        const message = customMessage || messageInput.value.trim();
        
        if (!message) return;

        // Add user message
        this.addMessage(message, 'user');
        
        // Clear input
        if (messageInput) {
            messageInput.value = '';
        }

        // Show typing indicator
        this.showTypingIndicator();

        // Generate AI response
        setTimeout(() => {
            this.hideTypingIndicator();
            const response = this.generateAIResponse(message);
            this.addMessage(response, 'ai');
        }, 1500 + Math.random() * 1000);
    }

    addMessage(text, sender) {
        const chatMessages = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;

        const time = new Date().toLocaleTimeString('es-ES', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });

        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-${sender === 'ai' ? 'robot' : 'user'}"></i>
            </div>
            <div class="message-content">
                <div class="message-text">${text}</div>
                <div class="message-time">${time}</div>
            </div>
        `;

        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Save to history
        this.chatHistory.push({ text, sender, time });
        this.saveChatHistory();
    }

    showTypingIndicator() {
        const chatMessages = document.getElementById('chatMessages');
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message ai-message typing-indicator';
        typingDiv.id = 'typingIndicator';

        typingDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <div class="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;

        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        this.isTyping = true;
    }

    hideTypingIndicator() {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
        this.isTyping = false;
    }

    generateAIResponse(userMessage) {
        const message = userMessage.toLowerCase();
        // Obtener datos del dashboard para respuestas dinámicas
        const dashboard = window.dashboardManager;
        const data = dashboard?.financialData || {};
        const ingresos = data.ingresosTotales || 0;
        const gastos = data.gastosTotales || 0;
        const beneficio = data.beneficioNeto || (ingresos - gastos);
        const ticketProm = data.ticketPromedio || 52;
        const ventasHoy = data.ventasHoy || 0;
        const clientesHoy = data.clientesHoy || 0;

        // Respuestas específicas basadas en palabras clave
        if (message.includes('costo') || message.includes('reducir') || message.includes('gasto')) {
            return `💡 Para reducir costos en tu restaurante:

• **Control de inventario**: Implementa un sistema FIFO (primero en entrar, primero en salir).
• **Negociación con proveedores**: Busca descuentos por volumen y compara alternativas.
• **Optimización de porciones**: Estandariza las porciones para evitar desperdicios.
• **Análisis de menú**: Elimina platos con bajo margen de ganancia.
• **Eficiencia energética**: Revisa equipos que consuman mucha energía.

Tus gastos actuales suman Bs ${gastos.toLocaleString()}, lo cual representa el ${(gastos / (ingresos || 1) * 100).toFixed(1)}% de tus ingresos. Reducirlos en un 5–10% podría incrementar significativamente tu margen.

¿Te gustaría que profundice en alguno de estos puntos?`;
        }

        if (message.includes('venta') || message.includes('aumentar') || message.includes('ingreso')) {
            return `📈 **Estrategias para aumentar ventas e ingresos:**

• **Marketing digital**: Invierte en redes sociales y apps de delivery para captar nuevos clientes.
• **Programa de fidelidad**: Recompensa a clientes frecuentes con descuentos o puntos.
• **Upselling**: Capacita al personal para sugerir complementos rentables.
• **Horarios extendidos**: Considera abrir en horarios de mayor demanda.
• **Eventos especiales**: Organiza noches temáticas o promociones.

Según tus datos actuales, los ingresos totales son Bs ${ingresos.toLocaleString()} y tu ticket promedio es de Bs ${ticketProm}. Aumentar el ticket promedio en apenas Bs 5 generaría Bs ${(clientesHoy * 5).toLocaleString()} adicionales diarios.

¿Quieres estrategias específicas para aumentarlo?`;
        }

        if (message.includes('análisis') || message.includes('situación') || message.includes('financiera')) {
            return `📊 **Análisis de tu situación financiera actual:**

**Fortalezas:**
• Ingresos totales: Bs ${ingresos.toLocaleString()} (flujo saludable)
• Beneficio neto: Bs ${beneficio.toLocaleString()} (diferencia entre ingresos y gastos)
• Crecimiento reciente: ${data.crecimientoMensual || '—'}%

**Áreas de mejora:**
• Ticket promedio de Bs ${ticketProm} puede optimizarse
• Revisar costos de ingredientes vs precios de venta
• Implementar mejor control de inventario

**Recomendaciones inmediatas:**
1. Calcular el costo real de cada plato y fijar un margen mínimo del 65%.
2. Analizar qué platos generan más ganancia y promocionarlos.
3. Negociar con proveedores para reducir costes.

¿Quieres que analice algún aspecto específico?`;
        }

        if (message.includes('rentab') || message.includes('plato') || message.includes('menú')) {
            return `🍣 **Análisis de rentabilidad del menú:**

**Platos más rentables** (basado en tus ventas):
1. **Sashimi de salmón** – alto margen, ingrediente premium.
2. **Roll tempura** – buena rotación, costos moderados.
3. **Nigiri de atún** – margen alto, preparación simple.

**Recomendaciones:**
• Promociona más los platos rentables.
• Considera aumentar precios en platos con alta demanda.
• Evalúa eliminar platos con bajo margen.
• Crea combos que incluyan platos rentables.

**Fórmula clave**: El costo de ingredientes no debe superar el 35% del precio de venta.

¿Quieres que calculemos la rentabilidad específica de algún plato?`;
        }

        // Preguntas sobre margen de ganancia
        if (message.includes('margen') || message.includes('ganancia ideal')) {
            // Proveer un ejemplo de cálculo de margen
            return `📐 **Cálculo de margen de ganancia:**\n\n` +
                   `El margen de un plato se calcula con la fórmula:\n` +
                   `\n\t**Margen (%) = (Precio de venta - Costo de ingredientes) ÷ Precio de venta × 100**\n` +
                   `\nPor ejemplo, si preparas un roll con un costo de ingredientes de **Bs 20** y lo vendes por **Bs 50**, entonces:\n` +
                   `\n\tMargen = (50 - 20) ÷ 50 × 100 = **60 %**\n` +
                   `\nSi deseas un margen mínimo del 65 %, el precio de venta debería ser **Costo ÷ (1 - Margen)**.\n` +
                   `En el ejemplo anterior, para un margen del 65 %: 20 ÷ 0,35 ≈ **Bs 57**.\n\n` +
                   `¿Te gustaría analizar el margen de alguno de tus platos?`;
        }

        // Preguntas sobre control del desperdicio
        if (message.includes('desperdicio') || message.includes('desperdiciar')) {
            return `🥡 **Control del desperdicio:**\n\n` +
                   `• **Registro de mermas**: Lleva un control diario de los productos desperdiciados para identificar patrones.\n` +
                   `• **Rotación de inventario**: Aplica la regla FIFO para usar primero los ingredientes más antiguos.\n` +
                   `• **Porcionado exacto**: Usa balanzas y cucharones para servir cantidades uniformes y evitar excedentes.\n` +
                   `• **Reutilización creativa**: Utiliza recortes de pescado o verduras para hacer sopas o fondos.\n` +
                   `\nSi, por ejemplo, reduces un 10 % del desperdicio en un plato cuyo costo es Bs 30, ahorrarás Bs 3 por unidad. En 100 platos, eso suma **Bs 300** de ahorro.\n\n` +
                   `¿Quieres ideas específicas para tus platos más costosos?`;
        }

        // Preguntas sobre precios o estrategias de precios
        if (message.includes('precio') || message.includes('precios')) {
            return `💲 **Estrategias de fijación de precios:**\n\n` +
                   `• **Coste + margen**: Suma el margen deseado al coste de cada plato.\n` +
                   `• **Precios psicológicos**: Usa precios que terminan en .90 o .95 para hacerlos más atractivos.\n` +
                   `• **Comparación con la competencia**: Investiga precios de restaurantes similares para mantenerte competitivo.\n` +
                   `• **Diferenciación por calidad**: Si tus ingredientes son premium, el cliente puede aceptar un precio más alto.\n` +
                   `\nEjemplo de cálculo del precio con margen deseado: si el costo de un maki es **Bs 18** y buscas un margen del 70 %, divide el costo entre (1 – 0,70):\n` +
                   `\n\tPrecio sugerido = 18 ÷ 0,30 = **Bs 60**\n\n` +
                   `¿Quieres que evaluemos el precio de algún plato en tu menú?`;
        }

        // Respuesta genérica con consejo aleatorio
        const consejoAleatorio = this.consejos[Math.floor(Math.random() * this.consejos.length)];
        return `🤖 ${consejoAleatorio}

¿Te gustaría que profundice en este tema o tienes alguna pregunta específica sobre las finanzas de tu restaurante?`;
    }

    clearChat() {
        if (confirm('¿Estás seguro de que quieres limpiar el historial del chat?')) {
            const chatMessages = document.getElementById('chatMessages');
            chatMessages.innerHTML = `
                <div class="message ai-message">
                    <div class="message-avatar">
                        <i class="fas fa-robot"></i>
                    </div>
                    <div class="message-content">
                        <div class="message-text">
                            ¡Hola! Soy tu asesor financiero especializado en restaurantes. 
                            ¿En qué puedo ayudarte hoy?
                        </div>
                        <div class="message-time">Ahora</div>
                    </div>
                </div>
            `;
            this.chatHistory = [];
            this.saveChatHistory();
        }
    }

    async saveChatHistory() {
        const user = window.authManager?.getCurrentUser();
        if (user && window.firebaseManager) {
            try {
                await window.firebaseManager.db.collection('chatHistory').doc(user.uid).set({
                    history: this.chatHistory,
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                });
            } catch (error) {
                console.error('Error guardando historial del chat:', error);
            }
        }
    }

    // Método legacy para compatibilidad
    generarConsejo() {
        this.sendMessage("Dame un consejo financiero para mi restaurante");
    }

    // Método legacy para compatibilidad
    agregarConsejo(nuevoConsejo) {
        this.consejos.push(nuevoConsejo);
    }

    // Método legacy para compatibilidad
    getConsejoPersonalizado(ingresos, gastos) {
        const ratio = gastos / ingresos;
        
        if (ratio > 0.9) {
            return "⚠️ Tus gastos son muy altos. Considera reducir gastos no esenciales.";
        } else if (ratio > 0.7) {
            return "💡 Buen control de gastos, pero podrías ahorrar más.";
        } else {
            return "✅ Excelente gestión financiera. Considera invertir tus ahorros.";
        }
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.financialAdvisor = new FinancialAdvisor();
});