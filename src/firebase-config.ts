// Configuración de Firebase (login con Google y guardado del progreso en la nube).
// Se copia de la consola de Firebase: Configuración del proyecto > Tus apps > App web > "firebaseConfig".
// Estos datos son públicos por diseño (van en el navegador); lo que protege la información de cada
// persona son las reglas de Firestore (firestore.rules). Mientras apiKey esté vacío, la app anda
// igual que siempre, sin cuentas.
export const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyD3BvyhMMT2KGcgQYgztfvzGqurbl6uJkM',
  authDomain: 'jaque-marto.firebaseapp.com',
  projectId: 'jaque-marto',
  storageBucket: 'jaque-marto.firebasestorage.app',
  messagingSenderId: '346839779536',
  appId: '1:346839779536:web:5bb6fe1b00820e8d34f6d5',
};
