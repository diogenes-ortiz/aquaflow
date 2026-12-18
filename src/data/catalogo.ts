import productos from './productos.json';

export type Producto = (typeof productos)[number];
export const todos = productos as Producto[];
export const porCodigo = (c: string) => todos.find(p => p.codigo === c);

export const categorias = [
  { id: 'valvulas-descarga', nombre: 'Válvulas de descarga', corto: 'Descarga', resumen: 'La pieza que deja salir el agua cuando apretás el botón. Doble descarga para usar solo lo necesario.' },
  { id: 'valvulas-admision', nombre: 'Válvulas de carga', corto: 'Carga', resumen: 'Vuelven a llenar el depósito y cortan en el nivel justo. Compactas y silenciosas.' },
  { id: 'conjuntos', nombre: 'Conjuntos completos', corto: 'Conjuntos', resumen: 'Todo lo que necesita el depósito, en una sola caja.' },
  { id: 'accionamientos', nombre: 'Accionamientos', corto: 'Botones', resumen: 'Pulsadores superiores, laterales y palancas, en blanco y cromado.' },
  { id: 'mochilas-lavatorios', nombre: 'Depósitos y lavatorios', corto: 'Depósitos', resumen: 'Depósitos de polietileno para colgar y lavatorios.' },
  { id: 'conexiones-fijaciones', nombre: 'Conexiones y fijaciones', corto: 'Conexiones', resumen: 'Conexiones, fuelles, codos, desplazadores y fijaciones para inodoro.' },
  { id: 'bano', nombre: 'Otros productos para baño', corto: 'Baño', resumen: 'Canillas, duchas, sopapas y accesorios.' },
] as const;

export const tipoLabel: Record<string, string> = { descarga: 'Válvula de descarga', carga: 'Válvula de carga', accionamiento: 'Accionamiento', kit: 'Conjunto completo', deposito: 'Depósito', conexion: 'Conexión / fijación', bano: 'Baño', repuesto: 'Repuesto' };
