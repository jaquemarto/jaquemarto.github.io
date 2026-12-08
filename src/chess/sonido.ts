// Sonidos cortos generados en el navegador (no hacen falta archivos de audio).
import { leerProgreso } from '../store/progreso';

let ctx: AudioContext | null = null;

export function sonar(tipo: 'jugada' | 'captura' | 'bien' | 'mal' | 'fin') {
  if (!leerProgreso().ajustes.sonido) return;
  try {
    ctx ??= new AudioContext();
    const t = ctx.currentTime;
    const tono = (freq: number, inicio: number, dur: number, vol = 0.12, forma: OscillatorType = 'sine') => {
      const o = ctx!.createOscillator();
      const g = ctx!.createGain();
      o.type = forma;
      o.frequency.value = freq;
      g.gain.setValueAtTime(vol, t + inicio);
      g.gain.exponentialRampToValueAtTime(0.0001, t + inicio + dur);
      o.connect(g).connect(ctx!.destination);
      o.start(t + inicio);
      o.stop(t + inicio + dur);
    };
    if (tipo === 'jugada') tono(520, 0, 0.06, 0.08, 'triangle');
    if (tipo === 'captura') { tono(330, 0, 0.08, 0.12, 'triangle'); tono(220, 0.03, 0.08, 0.08, 'triangle'); }
    if (tipo === 'bien') { tono(660, 0, 0.12); tono(880, 0.1, 0.18); }
    if (tipo === 'mal') { tono(260, 0, 0.18, 0.1, 'sawtooth'); }
    if (tipo === 'fin') { tono(523, 0, 0.15); tono(659, 0.12, 0.15); tono(784, 0.24, 0.3); }
  } catch {
    /* sin audio */
  }
}
