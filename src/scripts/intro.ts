import { logoSVG } from './logo-svg';
import dealer from '../data/logo-dealer.json';
import { u } from '../config';

// Duración total en ms. Los tiempos de cada paso están en src/styles/intro.css
const DURACION = 6000;

const dealerSVG = () => `<svg class="ld" viewBox="0 0 1360 360" aria-hidden="true">
  <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${dealer.letras.map((l, i) => `<path class="ld-letra" style="--i:${i}" pathLength="1" stroke-width="${l.w}" d="${l.d}"/>`).join('')}</g>
  <path class="ld-bajada" transform="scale(.5)" fill="currentColor" fill-rule="evenodd" d="${dealer.bajada}"/></svg>`;

export function abrirIntro() {
  if (document.querySelector('dialog.intro')) return;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const d = document.createElement('dialog');
  d.className = 'intro';
  d.setAttribute('aria-label', 'Ahora Dealer es Aqua Flow');
  // El logo de Dealer va dos veces: azul sobre blanco y, dentro del agua, blanco sobre azul
  d.innerHTML = `
    <div class="intro-centro">${dealerSVG()}</div>
    <div class="intro-agua"><div class="intro-centro intro-vieja">${dealerSVG()}</div></div>
    <div class="intro-centro intro-nueva">
      <div class="intro-logo">${logoSVG()}</div>
      <h2>Ahora Dealer es Aqua Flow</h2>
      <p>Una decisión estratégica para crecer en nuevos mercados. Mismos dueños, misma fábrica, misma calidad.</p>
      <a href="${u('nuestro-nuevo-nombre')}">Por qué cambiamos</a>
    </div>
    <button class="intro-saltar" type="button" autofocus>${quieto ? 'Entrar' : 'Saltar'}</button>`;
  document.body.append(d);

  let cerrando = false;
  const cerrar = () => {
    if (cerrando) return;
    cerrando = true;
    d.classList.add('sale');
    const url = new URL(location.href);
    url.searchParams.delete('desde');
    history.replaceState(null, '', url);
    setTimeout(() => { d.close(); d.remove(); document.body.style.overflow = ''; }, quieto ? 0 : 450);
  };
  d.querySelector('.intro-saltar')!.addEventListener('click', cerrar);
  d.addEventListener('cancel', e => { e.preventDefault(); cerrar(); });

  document.body.style.overflow = 'hidden';
  d.showModal();
  try { sessionStorage.setItem('af-anuncio', '1'); } catch {}
  document.documentElement.classList.remove('intro-on');
  // Con movimiento reducido queda la pantalla final fija hasta que la persona entra
  if (!quieto) setTimeout(cerrar, DURACION);
}
