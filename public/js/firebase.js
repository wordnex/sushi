// Configuración de Firebase
// REEMPLAZA ESTA CONFIGURACIÓN CON LA TUYA DE FIREBASE CONSOLE

const firebaseConfig = {
    apiKey: "AIzaSyCWa7ot9q2--5vGD2dszhOjaBLcDbM2KxE",
    authDomain: "sushi-bites.firebaseapp.com",
    projectId: "sushi-bites",
    storageBucket: "sushi-bites.firebasestorage.app",
    messagingSenderId: "584800940841",
    appId: "1:584800940841:web:e5daeb157dfbe170427d38"
};

// Clase para manejar Firebase
class FirebaseManager {
    constructor() {
        this.app = null;
        this.auth = null;
        this.db = null;
        this.isInitialized = false;
    }

    // Inicializar Firebase
    async init() {
        try {
            // Verificar si la configuración está actualizada
            if (firebaseConfig.apiKey === "REEMPLAZA-CON-TU-API-KEY") {
                console.log('⚠️ Firebase no configurado - usando modo demo');
                console.log('📝 Actualiza la configuración en js/firebase.js');
                return;
            }

            this.app = firebase.initializeApp(firebaseConfig);
            this.auth = firebase.auth();
            this.db = firebase.firestore();
            this.isInitialized = true;
            console.log('✅ Firebase inicializado correctamente');
            
            // Escuchar cambios de autenticación
            this.auth.onAuthStateChanged((user) => {
                if (window.authManager) {
                    window.authManager.handleAuthStateChange(user);
                }
            });
            
        } catch (error) {
            console.error('❌ Error inicializando Firebase:', error);
        }
    }

    // Métodos para autenticación
    async signIn(email, password) {
        if (!this.isInitialized) {
            console.log('Modo demo - login simulado');
            return { user: { email, uid: 'demo-user' } };
        }
        
        return await this.auth.signInWithEmailAndPassword(email, password);
    }

    async signUp(email, password) {
        if (!this.isInitialized) {
            console.log('Modo demo - registro simulado');
            return { user: { email, uid: 'demo-user' } };
        }
        
        return await this.auth.createUserWithEmailAndPassword(email, password);
    }

    async signOut() {
        if (!this.isInitialized) {
            console.log('Modo demo - logout simulado');
            return;
        }
        
        return await this.auth.signOut();
    }

    getCurrentUser() {
        return this.isInitialized ? this.auth.currentUser : null;
    }

    // Métodos para Firestore
    async saveFinancialData(userId, data) {
        if (!this.isInitialized) {
            console.log('Modo demo - guardado simulado:', data);
            return;
        }
        
        return await this.db.collection('users').doc(userId).set({
            ...data,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
    }

    async getFinancialData(userId) {
        if (!this.isInitialized) {
            console.log('Modo demo - datos simulados');
            return {
                ingresos: 15000,
                gastos: 12000,
                balance: 3000
            };
        }
        
        const doc = await this.db.collection('users').doc(userId).get();
        return doc.exists ? doc.data() : null;
    }

    async saveConsejo(userId, consejo) {
        if (!this.isInitialized) return;
        
        return await this.db.collection('users').doc(userId).collection('consejos').add({
            texto: consejo,
            fecha: firebase.firestore.FieldValue.serverTimestamp()
        });
    }
}

// Inicializar Firebase Manager
document.addEventListener('DOMContentLoaded', () => {
    window.firebaseManager = new FirebaseManager();
    window.firebaseManager.init();
});