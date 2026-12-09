import productos from './productos.json';

export type Producto = (typeof productos)[number];
export const todos = productos as Producto[];
export const porCodigo = (c: string) => todos.find(p => p.codigo === c);

export const categorias = [
  { id: 'valvulas-descarga', nombre: 'Válvulas de descarga', corto: 'Descarga', resumen: 'La pieza que deja salir el agua cuando apretás el botón. Doble descarga para usar solo lo necesario.' },
  { id: 'valvulas-admision', nombre: 'Válvulas de carga', corto: 'Carga', resumen: 'Vuelven a llenar el depósito y cortan en el nivel justo. Compactas y silenciosas.' },
  { id: 'linea-aqua', nombre: 'Kits Línea Aqua', corto: 'Kits', resumen: 'Todo lo que necesita el depósito, en una sola caja.' },
  { id: 'accionamientos', nombre: 'Accionamientos', corto: 'Botones', resumen: 'Pulsadores superiores, laterales y palancas, en blanco y cromado.' },
  { id: 'mochilas-lavatorios', nombre: 'Depósitos y lavatorios', corto: 'Depósitos', resumen: 'Depósitos de polietileno para colgar y lavatorios.' },
  { id: 'conexiones-fijaciones', nombre: 'Conexiones y fijaciones', corto: 'Conexiones', resumen: 'Conexiones, fuelles, codos, desplazadores y fijaciones para inodoro.' },
  { id: 'bano', nombre: 'Otros productos para baño', corto: 'Baño', resumen: 'Canillas, duchas, sopapas y accesorios.' },
] as const;

// Líneas con nombre propio, en orden de importancia
export const lineas = ['Aqua Duo Plus', 'Aqua Duo', 'Aqua Stop', 'Eco Flush', 'Eco Plus', 'Aqua Viar', 'Aqua Kit'];

export const nombreCorto = (p: Producto) => {
  // "Válvula de Descarga Doble Accionamiento x 2" (Aqua Duo)" -> título limpio para tarjetas
  return p.nombre.replace(/\s*\((Aqua [^)]+)\)\s*$/, '').replace(/\s+Aqua Kit$/, '');
};
