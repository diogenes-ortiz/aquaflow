import logo from '../data/logo.json';

/** Logo oficial (Propuesta 03) separado en partes para animarlo. Los trazos no se modifican. */
export function logoSVG() {
  const clip = 'sq' + Math.random().toString(36).slice(2, 8);
  const p = (d: string, cls: string, i: number) => `<path class="${cls}" style="--i:${i}" d="${d}"/>`;
  return `<svg class="la" viewBox="643 280 616 589" role="img" aria-label="Aqua Flow, water saving, eco friendly" fill="currentColor">
    <defs><clipPath id="${clip}"><rect x="654" y="289" width="263" height="263"/></clipPath></defs>
    <g clip-path="url(#${clip})">${logo.olas.map((d, i) => p(d, 'la-ola', i)).join('')}</g>
    ${logo.letras.slice(0, 8).map((d, i) => p(d, 'la-letra', i)).join('')}
    ${p(logo.letras[8], 'la-fin', 0)}
    <g class="la-fin">${logo.bajada.map(d => `<path d="${d}"/>`).join('')}</g>
  </svg>`;
}
