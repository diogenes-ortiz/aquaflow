// Baja las fotos (1024 px) del sitio actual de Dealer a src/assets/productos/{codigo}.(png|jpg)
import fs from 'node:fs';
const src = JSON.parse(fs.readFileSync(new URL('./fuente-productos.json', import.meta.url)));
const dir = new URL('../src/assets/productos/', import.meta.url);
fs.mkdirSync(dir, { recursive: true });
const items = src.productos.filter(p => p.estado === 'publicar');
let ok = 0, fail = [];
await Promise.all(items.map(async (p, i) => {
  await new Promise(r => setTimeout(r, i * 120));
  const out = new URL(`${p.codigo}.jpg`, dir);
  if (fs.existsSync(out)) { ok++; return; }
  try {
    const res = await fetch(p.imagen);
    if (!res.ok) throw new Error(res.status);
    fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
    ok++;
  } catch (e) { fail.push(p.codigo + ' ' + e.message); }
}));
console.log('ok', ok, 'fallas', fail);
