// Cuenta y guardado en la nube con Firebase (gratis, plan Spark).
// - Entrar con Google (ventana emergente).
// - Al entrar, junta el progreso de este navegador con el de la nube (fusionarProgreso) y lo sube.
// - Después, cada cambio se sube solo a los 2 segundos, y si cambia en otro dispositivo se junta acá.
// - Sin configuración (src/firebase-config.ts vacío) no hace nada: la app anda sin cuentas.
// Firebase se carga recién al arrancar y solo si está configurado, para no agrandar la app.
import { useSyncExternalStore } from 'react';
import { FIREBASE_CONFIG } from '../firebase-config';
import {
  borrarProgreso,
  cambiarProgreso,
  fusionarProgreso,
  leerProgreso,
  normalizarProgreso,
  reemplazarProgreso,
  suscribirProgreso,
  type Progreso,
} from './progreso';

export interface EstadoCuenta {
  configurada: boolean;
  cargando: boolean;
  usuario: { nombre: string; email: string; foto: string | null } | null;
  /** 'ok' = todo subido; 'guardando'; 'error' (sin conexión o sin permiso). */
  sincro: 'ok' | 'guardando' | 'error';
}

export const NUBE_CONFIGURADA = !!FIREBASE_CONFIG.apiKey;

let cuenta: EstadoCuenta = { configurada: NUBE_CONFIGURADA, cargando: NUBE_CONFIGURADA, usuario: null, sincro: 'ok' };
const oyentes = new Set<() => void>();
function poner(c: Partial<EstadoCuenta>) {
  cuenta = { ...cuenta, ...c };
  oyentes.forEach((o) => o());
}

export function useCuenta(): EstadoCuenta {
  return useSyncExternalStore(
    (o) => {
      oyentes.add(o);
      return () => void oyentes.delete(o);
    },
    () => cuenta,
  );
}

type Modulos = {
  auth: typeof import('firebase/auth');
  fs: typeof import('firebase/firestore');
  authInst: import('firebase/auth').Auth;
  db: import('firebase/firestore').Firestore;
};
let mods: Promise<Modulos> | null = null;

function cargarFirebase(): Promise<Modulos> {
  mods ??= (async () => {
    const [{ initializeApp }, auth, fs] = await Promise.all([import('firebase/app'), import('firebase/auth'), import('firebase/firestore')]);
    const app = initializeApp(FIREBASE_CONFIG);
    return { auth, fs, authInst: auth.getAuth(app), db: fs.getFirestore(app) };
  })();
  return mods;
}

let dejarDeEscuchar: (() => void) | null = null;
let uidActual: string | null = null;
let ultimoSubido = '';
let temporizador: ReturnType<typeof setTimeout> | undefined;

async function subir(uid: string) {
  const { fs, db } = await cargarFirebase();
  const datos = JSON.stringify(leerProgreso());
  if (datos === ultimoSubido) return poner({ sincro: 'ok' });
  poner({ sincro: 'guardando' });
  try {
    await fs.setDoc(fs.doc(db, 'usuarios', uid), { datos, actualizado: fs.serverTimestamp() });
    ultimoSubido = datos;
    poner({ sincro: 'ok' });
  } catch {
    poner({ sincro: 'error' });
  }
}

async function empezarSincro(uid: string) {
  const { fs, db } = await cargarFirebase();
  const ref = fs.doc(db, 'usuarios', uid);
  // 1) Juntar lo de la nube con lo de este navegador y subir el resultado.
  try {
    const snap = await fs.getDoc(ref);
    if (snap.exists()) {
      const remoto = normalizarProgreso(JSON.parse(snap.get('datos')) as Partial<Progreso>);
      // Los ajustes (tema, tablero…) quedan los de la nube; el progreso se suma.
      reemplazarProgreso(fusionarProgreso(remoto, leerProgreso()));
    }
    await subir(uid);
  } catch {
    poner({ sincro: 'error' });
  }
  // 2) Cada cambio local se sube a los 2 segundos.
  const quitarLocal = suscribirProgreso(() => {
    clearTimeout(temporizador);
    poner({ sincro: 'guardando' });
    temporizador = setTimeout(() => void subir(uid), 2000);
  });
  // 3) Si cambia en otro dispositivo, se junta acá.
  const quitarRemoto = fs.onSnapshot(ref, (snap) => {
    if (!snap.exists() || snap.metadata.hasPendingWrites) return;
    const datos = snap.get('datos') as string;
    if (datos === ultimoSubido) return;
    const remoto = normalizarProgreso(JSON.parse(datos));
    const junto = fusionarProgreso(leerProgreso(), remoto);
    ultimoSubido = datos;
    if (JSON.stringify(junto) !== JSON.stringify(leerProgreso())) reemplazarProgreso(junto);
  });
  dejarDeEscuchar = () => {
    quitarLocal();
    quitarRemoto();
    clearTimeout(temporizador);
  };
}

/** Arranca Firebase (si está configurado) y recupera la sesión guardada. */
export async function iniciarNube() {
  if (!NUBE_CONFIGURADA) return;
  try {
    const { auth, authInst } = await cargarFirebase();
    auth.onAuthStateChanged(authInst, (u) => {
      dejarDeEscuchar?.();
      dejarDeEscuchar = null;
      ultimoSubido = '';
      uidActual = u?.uid ?? null;
      if (u) {
        poner({ cargando: false, usuario: { nombre: u.displayName ?? '', email: u.email ?? '', foto: u.photoURL }, sincro: 'guardando' });
        void empezarSincro(u.uid);
      } else {
        poner({ cargando: false, usuario: null, sincro: 'ok' });
      }
    });
  } catch {
    poner({ cargando: false, sincro: 'error' });
  }
}

export async function entrarConGoogle() {
  const { auth, authInst } = await cargarFirebase();
  const proveedor = new auth.GoogleAuthProvider();
  proveedor.setCustomParameters({ prompt: 'select_account' });
  try {
    await auth.signInWithPopup(authInst, proveedor);
  } catch (e) {
    // Si el navegador bloquea la ventana emergente, se entra redirigiendo la página.
    if ((e as { code?: string }).code === 'auth/popup-blocked') await auth.signInWithRedirect(authInst, proveedor);
    else if ((e as { code?: string }).code !== 'auth/popup-closed-by-user') throw e;
  }
}

/** Cierra la sesión y borra el progreso de este navegador (queda guardado en la cuenta),
 *  así otra persona que use la misma computadora no lo ve. Los ajustes visuales se mantienen. */
export async function salir() {
  const { auth, authInst } = await cargarFirebase();
  if (uidActual) await subir(uidActual); // que no quede nada sin subir
  dejarDeEscuchar?.();
  dejarDeEscuchar = null;
  await auth.signOut(authInst);
  const { ajustes } = leerProgreso();
  borrarProgreso();
  cambiarProgreso((p) => void (p.ajustes = ajustes));
}
