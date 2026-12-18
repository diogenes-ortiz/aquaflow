// Genera src/data/productos.json a partir del relevamiento de dealersa.com.ar.
// Solo publica estado "publicar". Textos de demo marcados con validar: true.
import fs from 'node:fs';

const src = JSON.parse(fs.readFileSync(new URL('./fuente-productos.json', import.meta.url)));
const imgDir = new URL('../src/assets/productos/', import.meta.url);
const imgs = fs.readdirSync(imgDir);

// Info leída de los empaques actuales (fotos del sitio). Validar con el cliente.
const porLinea = {
  'Aqua Duo Plus': {
    descripcion: 'Válvula de descarga de doble accionamiento con cable: un botón para descarga corta y otro para descarga completa.',
    beneficios: ['Doble descarga (6 L / 3 L según empaque)', 'El botón puede ir al frente, al costado o en la tapa', 'Desborde regulable', 'Materiales libres de sarro'],
    compatibilidad: ['Compatible con la mayoría de los depósitos del mercado'],
  },
  'Aqua Duo': {
    descripcion: 'Válvula de descarga de doble accionamiento. Elegís descarga corta o completa y usás solo el agua que hace falta.',
    beneficios: ['Doble descarga', 'Ahorro de agua en cada uso', 'Materiales libres de sarro'],
    compatibilidad: ['Compatible con la mayoría de los depósitos del mercado'],
  },
  'Aqua Stop': {
    descripcion: 'Válvula de descarga interrumpible: apretás una vez para descargar y otra vez para cortar la descarga cuando quieras.',
    beneficios: ['Cortás la descarga en el momento justo', 'Accionamiento superior', 'Ahorro de agua'],
    compatibilidad: ['Depósitos con accionamiento superior'],
  },
  'Eco Flush': {
    descripcion: 'Válvula de descarga con flapper regulable. Ajustás cuánta agua sale en cada descarga.',
    beneficios: ['Flapper regulable', 'Repuesto simple', 'Ahorro de agua'],
    compatibilidad: [],
  },
  'Eco Plus': {
    descripcion: 'Válvula de carga (admisión) compacta y silenciosa que reemplaza al flotante tradicional.',
    beneficios: ['Llenado rápido', 'Silenciosa', 'Funciona con presión alta o baja'],
    compatibilidad: ['Apta para la mayoría de los depósitos'],
  },
  'Eco': {
    descripcion: 'Válvula de carga (admisión) compacta. Llena el depósito rápido y corta en el nivel justo.',
    beneficios: ['Compacta', 'Llenado rápido', 'Reemplaza al flotante tradicional'],
    compatibilidad: [],
  },
  'Aqua Viar': {
    descripcion: 'Válvula de carga integral de altura regulable. Se adapta a depósitos de distintas alturas.',
    beneficios: ['Altura regulable', 'Para presión alta y baja', 'Plástico de ingeniería, libre de sarro', 'Entrada de 1/2"'],
    compatibilidad: ['Compatible con la mayoría de los depósitos del mercado'],
  },
  'Aqua Kit': {
    descripcion: 'Conjunto completo para el depósito: válvula de carga, válvula de descarga, accionamiento y fijaciones en una sola caja.',
    beneficios: ['Todo lo que hace falta en una caja', 'Flapper regulable', 'Fijación y adaptador incluidos'],
    compatibilidad: ['Adaptable a la mayoría de los depósitos'],
  },
};

// Definición del cliente (18/12/2026): los códigos se mantienen y los productos quedan solo con su descriptor,
// sin nombres de línea (Aqua Kit, Aqua Duo, Eco Plus, etc.). El nombre anterior se guarda para el buscador.
const aMano = {
  // Sin la línea quedaría igual que el 430552: se distingue por el cable (dato del empaque). Validar.
  '430562': 'Válvula de Descarga Doble Accionamiento con Cable x 2"',
  // "Aqua Duo" en el depósito indicaba doble accionamiento. Validar.
  '470552': 'Depósito de Polietileno para Colgar Doble Accionamiento',
};
const descriptor = p => {
  let n = aMano[p.codigo] ?? p.nombre
    .replace(/\s*\((Aqua [^)]+)\)/, '')
    .replace(/\s+(Aqua Duo Plus|Aqua Duo|Aqua Stop|Aqua Viar|Aqua Kit|Eco Flush|Eco Plus|Eco)\b/, '');
  if (p.categoria === 'linea-aqua') n = n.replace('Conjunto a codo', 'Conjunto a Codo').replace(' acc. ', ', Accionamiento ');
  return n.replace(/\s+/g, ' ').trim();
};
const aSlug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const porCategoria = {
  'valvulas-descarga': 'Válvula de descarga: la pieza que deja salir el agua del depósito cuando apretás el botón.',
  'valvulas-admision': 'Válvula de carga (admisión): vuelve a llenar el depósito y corta cuando llega al nivel justo.',
  'accionamientos': 'Accionamiento: el botón o la palanca con la que se activa la descarga.',
  'mochilas-lavatorios': 'Depósito de polietileno liviano, para colgar o para lavatorio.',
  'conexiones-fijaciones': 'Conexión o fijación para instalar el inodoro y el depósito sin pérdidas.',
  'linea-aqua': 'Conjunto completo para el depósito del inodoro.',
  'bano': 'Accesorio para baño.',
  'repuestos': 'Repuesto original.',
};

const tipoPorCategoria = {
  'valvulas-descarga': 'descarga', 'valvulas-admision': 'carga', 'accionamientos': 'accionamiento',
  'mochilas-lavatorios': 'deposito', 'conexiones-fijaciones': 'conexion', 'linea-aqua': 'kit', 'bano': 'bano', 'repuestos': 'repuesto',
};

// Mecanismo del depósito vs. accesorios de baño (fuera del core)
const core = c => c !== 'bano';

const productos = src.productos
  .filter(p => p.estado === 'publicar')
  .map(p => {
    const img = imgs.find(f => f.startsWith(p.codigo + '.'));
    const l = p.categoria === 'mochilas-lavatorios' ? undefined : porLinea[p.linea];
    const nombre = descriptor(p);
    return {
      slug: nombre === p.nombre ? p.slug : aSlug(nombre),
      nombre,
      nombreAnterior: nombre === p.nombre ? null : p.nombre,
      categoria: p.categoria === 'linea-aqua' ? 'conjuntos' : p.categoria,
      categoriaNombre: p.categoria === 'linea-aqua' ? 'Conjuntos completos' : p.categoriaNombre,
      tipo: tipoPorCategoria[p.categoria],
      core: core(p.categoria),
      destacado: p.destacado,
      codigo: p.codigo,
      descripcion: l?.descripcion ?? porCategoria[p.categoria],
      beneficios: l?.beneficios ?? [],
      compatibilidad: l?.compatibilidad ?? [],
      medidas: null,
      validar: true,
      imagen: img ?? null,
      manualPdf: p.manualPdf,
      videoUrl: null,
      dondeComprar: [],
    };
  });

for (const k of ['slug', 'nombre']) {
  const rep = productos.map(p => p[k]).filter((v, i, a) => a.indexOf(v) !== i);
  if (rep.length) throw new Error(`${k} repetido: ${rep}`);
}

fs.writeFileSync(new URL('../src/data/productos.json', import.meta.url), JSON.stringify(productos, null, 2));
console.log('productos', productos.length, 'destacados', productos.filter(p => p.destacado).length, 'core', productos.filter(p => p.core).length);

// Redirecciones 301 desde el sitio viejo (para configurar en el hosting final)
const filas = [['origen', 'destino'],
  ['/', '/'], ['/shop', '/productos'], ['/contactus', '/contacto'], ['/aboutus', '/fabricacion']];
src.productos.filter(p => p.estado !== 'excluir').forEach(p => {
  const viejo = new URL(p.urlOrigen).pathname;
  filas.push([viejo, p.estado === 'publicar' ? `/productos/${productos.find(x => x.codigo === p.codigo).slug}` : '/productos']);
});
fs.mkdirSync(new URL('../redirecciones/', import.meta.url), { recursive: true });
fs.writeFileSync(new URL('../redirecciones/dealersa-301.csv', import.meta.url), filas.map(f => f.join(',')).join('\n') + '\n');
console.log('redirecciones', filas.length - 1);
