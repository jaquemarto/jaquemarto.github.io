// Cuenta de Google: botón para entrar (Inicio), sección "Tu cuenta" (Ajustes) y avatar del menú.
// Todo se oculta si Firebase no está configurado (src/firebase-config.ts).
import { useState } from 'react';
import { entrarConGoogle, salir, useCuenta } from '../store/nube';

function LogoGoogle() {
  return (
    <svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.9 6.1C12.5 13.6 17.8 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z" />
      <path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.8-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.2 0-11.5-4.2-13.4-9.9l-7.9 6.1C6.6 42.6 14.6 48 24 48z" />
    </svg>
  );
}

function useEntrar() {
  const [error, setError] = useState('');
  const entrar = () => {
    setError('');
    entrarConGoogle().catch(() => setError('No se pudo entrar. Probá de nuevo en un rato.'));
  };
  return { entrar, error };
}

/** Botón chico para Inicio: solo aparece si hay cuentas y no entraste. */
export function BotonEntrar() {
  const c = useCuenta();
  const { entrar } = useEntrar();
  if (!c.configurada || c.cargando || c.usuario) return null;
  return (
    <button className="boton boton-google" onClick={entrar} title="Guardá tu progreso en tu cuenta de Google">
      <LogoGoogle /> Entrar
    </button>
  );
}

function Avatar({ foto, nombre, tam = 40 }: { foto: string | null; nombre: string; tam?: number }) {
  return foto ? (
    <img className="avatar-cuenta" src={foto} alt="" width={tam} height={tam} referrerPolicy="no-referrer" />
  ) : (
    <span className="avatar-cuenta" style={{ width: tam, height: tam }}>
      {(nombre || '?').slice(0, 1).toUpperCase()}
    </span>
  );
}

/** Sección de Ajustes. */
export function SeccionCuenta() {
  const c = useCuenta();
  const { entrar, error } = useEntrar();
  if (!c.configurada) return null;
  const estado = { ok: 'Todo guardado en tu cuenta.', guardando: 'Guardando…', error: 'Sin conexión: se guarda cuando vuelva.' }[c.sincro];
  return (
    <section className="grupo-flujo">
      <header>
        <div>
          <h2>Tu cuenta</h2>
          <p>Entrá con Google y tu progreso queda guardado en la nube: lo seguís desde cualquier compu o celular.</p>
        </div>
      </header>
      {c.cargando ? (
        <p className="suave chico" style={{ padding: '4px 12px' }}>Cargando…</p>
      ) : c.usuario ? (
        <div className="fila-cuenta">
          <Avatar foto={c.usuario.foto} nombre={c.usuario.nombre} />
          <span>
            <b>{c.usuario.nombre || c.usuario.email}</b>
            <small>
              {c.usuario.email} · <span className={c.sincro === 'error' ? 'mal' : ''}>{estado}</span>
            </small>
          </span>
          <button className="boton" onClick={() => void salir()}>
            Cerrar sesión
          </button>
        </div>
      ) : (
        <div className="fila-cuenta">
          <button className="boton boton-google" onClick={entrar}>
            <LogoGoogle /> Entrar con Google
          </button>
          {error && <small className="mal">{error}</small>}
        </div>
      )}
    </section>
  );
}

/** Avatar del menú (lleva a Ajustes). Solo si entraste. */
export function AvatarMenu() {
  const c = useCuenta();
  if (!c.usuario) return null;
  return (
    <a href="#/ajustes" aria-label="Tu cuenta" data-nombre="Tu cuenta" className="enlace-avatar">
      <Avatar foto={c.usuario.foto} nombre={c.usuario.nombre} tam={32} />
      <span className="nombre-menu">Tu cuenta</span>
    </a>
  );
}
