// Guías de ayuda por síntoma. Textos generales de demo: validar con el equipo técnico.
export type Pieza = 'descarga' | 'carga' | 'boton';
export interface Guia {
  slug: string;
  sintoma: string;        // como lo dice el usuario
  titulo: string;
  resumen: string;
  pieza: Pieza;
  piezaNombre: string;
  causa: string;
  tiempo: string;
  dificultad: 'Fácil' | 'Media';
  herramientas: string[];
  pasos: { titulo: string; texto: string }[];
  productos: string[];    // códigos
  home?: boolean;
}

export const guias: Guia[] = [
  {
    slug: 'pierde-agua',
    sintoma: 'Pierde agua',
    titulo: 'El inodoro pierde agua hacia la taza',
    resumen: 'Ves un hilo de agua que corre por la taza todo el tiempo.',
    pieza: 'descarga',
    piezaNombre: 'Válvula de descarga',
    causa: 'La válvula de descarga no cierra bien: el sello de goma está gastado o tiene sarro.',
    tiempo: '20 min',
    dificultad: 'Fácil',
    herramientas: ['Un trapo', 'Colorante de comida (opcional)'],
    pasos: [
      { titulo: 'Cerrá la llave de paso', texto: 'Está en la pared, cerca del inodoro. Después descargá para vaciar el depósito.' },
      { titulo: 'Mirá el sello', texto: 'Sacá la tapa y revisá la goma en la base de la válvula de descarga.' },
      { titulo: 'Limpiá o cambiá', texto: 'Si tiene sarro, limpiala. Si está dura o deformada, cambiá el sello o la válvula completa.' },
      { titulo: 'Revisá el nivel', texto: 'El agua tiene que quedar por debajo del tubo de rebalse.' },
      { titulo: 'Probá', texto: 'Abrí la llave y dejá cargar. Poné unas gotas de colorante en el depósito: si en 15 minutos no aparece color en la taza, quedó listo.' },
    ],
    productos: ['430222', '430552', '430562'],
    home: true,
  },
  {
    slug: 'no-para-de-cargar',
    sintoma: 'No para de cargar',
    titulo: 'El depósito no para de cargar',
    resumen: 'Se escucha el agua entrando aunque el depósito ya está lleno.',
    pieza: 'carga',
    piezaNombre: 'Válvula de carga',
    causa: 'La válvula de carga no corta: el nivel está mal regulado o la pieza está gastada.',
    tiempo: '20 min',
    dificultad: 'Fácil',
    herramientas: ['Destornillador', 'Un trapo'],
    pasos: [
      { titulo: 'Cerrá la llave de paso', texto: 'Así el depósito deja de cargar mientras trabajás.' },
      { titulo: 'Bajá el nivel', texto: 'Regulá la válvula de carga para que corte un poco más abajo del tubo de rebalse.' },
      { titulo: 'Revisá que se mueva libre', texto: 'El flotante tiene que subir y bajar sin trabarse con otras piezas.' },
      { titulo: 'Si sigue cargando, cambiala', texto: 'Una válvula de carga nueva se instala en minutos y corta en el nivel justo.' },
      { titulo: 'Probá', texto: 'Abrí la llave, descargá dos o tres veces y verificá que corte siempre.' },
    ],
    productos: ['417023', '412020', '417022'],
    home: true,
  },
  {
    slug: 'descarga-debil',
    sintoma: 'Descarga débil',
    titulo: 'La descarga es débil',
    resumen: 'Apretás el botón y el agua sale con poca fuerza o no alcanza.',
    pieza: 'descarga',
    piezaNombre: 'Válvula de descarga y accionamiento',
    causa: 'Hay poca agua en el depósito, o el cable o la cadena del botón no abren del todo la válvula.',
    tiempo: '15 min',
    dificultad: 'Fácil',
    herramientas: ['Ninguna'],
    pasos: [
      { titulo: 'Mirá el nivel de agua', texto: 'Si el depósito no se llena lo suficiente, subí el nivel en la válvula de carga.' },
      { titulo: 'Revisá el cable o la cadena', texto: 'Tiene que tener un poco de juego, ni tirante ni muy flojo.' },
      { titulo: 'Probá el botón', texto: 'Apretá y mirá si la válvula sube completa. Si no, ajustá o cambiá el accionamiento.' },
      { titulo: 'Si es doble descarga, usá el botón grande', texto: 'El botón chico larga menos agua a propósito, para ahorrar.' },
    ],
    productos: ['430562', '420232', '420152'],
    home: true,
  },
  {
    slug: 'hace-ruido',
    sintoma: 'Hace ruido',
    titulo: 'El depósito hace ruido al cargar',
    resumen: 'Silbidos, vibraciones o golpes mientras se llena.',
    pieza: 'carga',
    piezaNombre: 'Válvula de carga',
    causa: 'Suele pasar con válvulas viejas tipo flotante o con mucha presión de agua.',
    tiempo: '20 min',
    dificultad: 'Fácil',
    herramientas: ['Destornillador', 'Un trapo'],
    pasos: [
      { titulo: 'Cerrá un poco la llave de paso', texto: 'Si el ruido baja, el problema es la presión.' },
      { titulo: 'Revisá la válvula de carga', texto: 'Las válvulas viejas de flotante con brazo suelen silbar al final del llenado.' },
      { titulo: 'Cambiala por una silenciosa', texto: 'Las válvulas de carga compactas llenan rápido y sin ruido, con presión alta o baja.' },
      { titulo: 'Probá', texto: 'Abrí la llave del todo y descargá: tiene que cargar en silencio.' },
    ],
    productos: ['417023', '412020'],
    home: true,
  },
  {
    slug: 'tarda-en-cargar',
    sintoma: 'Tarda en cargar',
    titulo: 'El depósito tarda mucho en cargar',
    resumen: 'Después de descargar, pasan varios minutos hasta que se llena.',
    pieza: 'carga',
    piezaNombre: 'Válvula de carga',
    causa: 'La llave de paso está medio cerrada, la entrada tiene suciedad o hay poca presión.',
    tiempo: '15 min',
    dificultad: 'Fácil',
    herramientas: ['Destornillador'],
    pasos: [
      { titulo: 'Abrí del todo la llave de paso', texto: 'Parece obvio, pero es la causa más común.' },
      { titulo: 'Limpiá la entrada', texto: 'Con la llave cerrada, desenroscá la conexión y sacá la suciedad que pueda haber.' },
      { titulo: 'Si tenés poca presión', texto: 'Elegí una válvula de carga apta para baja presión.' },
    ],
    productos: ['412020', '417023'],
  },
  {
    slug: 'boton-no-funciona',
    sintoma: 'El botón no responde',
    titulo: 'El botón no responde o queda hundido',
    resumen: 'Apretás y no pasa nada, o el botón no vuelve a su lugar.',
    pieza: 'boton',
    piezaNombre: 'Accionamiento',
    causa: 'El accionamiento está roto o el cable que lo une a la válvula se desajustó.',
    tiempo: '15 min',
    dificultad: 'Fácil',
    herramientas: ['Ninguna'],
    pasos: [
      { titulo: 'Sacá la tapa', texto: 'Con cuidado: en muchos depósitos el botón está unido a la tapa.' },
      { titulo: 'Revisá la unión', texto: 'Mirá si el cable o la varilla siguen conectados a la válvula de descarga.' },
      { titulo: 'Ajustá o cambiá', texto: 'Si el botón está roto, cambialo por uno de la misma posición: arriba, al costado o palanca.' },
    ],
    productos: ['420232', '420152', '420362'],
  },
];
