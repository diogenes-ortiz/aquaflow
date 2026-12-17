import { logoSVG } from './logo-svg';

// Duración de cada escena en ms. La última cierra el anuncio y deja a la persona en la página que buscaba.
const DUR = [3200, 3800, 5000, 7000];
const NIVEL = ['0%', '24%', '50%', '0%'];
const IGUAL = ['Misma fábrica', 'Mismo equipo', 'Mismos dueños', 'Mismos productos', 'Misma calidad'];

export function abrirIntro() {
  if (document.querySelector('dialog.intro')) return;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const d = document.createElement('dialog');
  d.className = 'intro';
  d.setAttribute('aria-label', 'Ahora Dealer es Aqua Flow');
  d.innerHTML = `
    <div class="intro-agua" aria-hidden="true"><svg viewBox="0 0 800 34" preserveAspectRatio="none" fill="currentColor"><path d="M0 34V17C50 0 50 0 100 17S150 34 200 17 250 0 300 17 350 34 400 17 450 0 500 17 550 34 600 17 650 0 700 17 750 34 800 17V34Z"/></svg></div>
    <section class="intro-esc"><h2>Por más de 30 años fuimos Dealer.</h2></section>
    <section class="intro-esc"><h2>Llegó el momento de crecer.</h2><p>Nos comprometemos con nuevos desafíos y nuevos mercados.</p></section>
    <section class="intro-esc"><h2>Lo importante sigue igual.</h2><ul class="intro-igual">${IGUAL.map((t, i) => `<li style="--i:${i}">${t}</li>`).join('')}</ul></section>
    <section class="intro-esc"><div class="intro-logo">${logoSVG()}</div><p><strong>Ahora Dealer es Aqua Flow.</strong><br>Diseño, desarrollo y fabricación nacional.</p><button class="btn btn--agua" type="button" data-cerrar>Entrar a Aqua Flow</button></section>
    <div class="intro-ctrl"><button type="button" data-pausa aria-pressed="false">Pausar</button><button type="button" data-cerrar autofocus>Saltar</button></div>`;
  document.body.append(d);

  const esc = [...d.querySelectorAll<HTMLElement>('.intro-esc')];
  const pausa = d.querySelector<HTMLButtonElement>('[data-pausa]')!;
  let n = 0, timer = 0, desde = 0, resta = 0, cerrando = false;

  const correr = (ms: number) => { resta = ms; desde = performance.now(); timer = window.setTimeout(sigue, ms); };
  const mostrar = (i: number) => {
    n = i;
    esc.forEach((e, k) => e.classList.toggle('activa', k === i));
    d.style.setProperty('--nivel', NIVEL[i]);
  };
  const sigue = () => { if (n < esc.length - 1) { mostrar(n + 1); correr(DUR[n]); } else cerrar(); };
  const cerrar = () => {
    if (cerrando) return;
    cerrando = true;
    clearTimeout(timer);
    d.classList.add('sale');
    const url = new URL(location.href);
    url.searchParams.delete('desde');
    history.replaceState(null, '', url);
    setTimeout(() => { d.close(); d.remove(); document.body.style.overflow = ''; }, quieto ? 0 : 700);
  };

  pausa.addEventListener('click', () => {
    const on = d.classList.toggle('pausa');
    pausa.textContent = on ? 'Seguir' : 'Pausar';
    if (on) { clearTimeout(timer); resta -= performance.now() - desde; } else correr(Math.max(resta, 300));
  });
  pausa.removeAttribute('aria-pressed');
  d.querySelectorAll('[data-cerrar]').forEach(b => b.addEventListener('click', cerrar));
  d.addEventListener('cancel', e => { e.preventDefault(); cerrar(); });

  document.body.style.overflow = 'hidden';
  d.showModal();
  try { sessionStorage.setItem('af-anuncio', '1'); } catch {}
  document.documentElement.classList.remove('intro-on');
  // Con movimiento reducido: solo el mensaje final, sin cierre automático
  if (quieto) { pausa.hidden = true; mostrar(esc.length - 1); }
  else { mostrar(0); correr(DUR[0]); }
}
