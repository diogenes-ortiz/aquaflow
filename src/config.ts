// Ajustes generales de la demo.
export const ENABLE_CART = false; // El cliente no definió si mantiene tienda online.

// Mientras sea demo no se indexa: el cambio de marca todavía no es público. Pasar a true en el lanzamiento.
export const INDEXAR = false;

export const SITE = {
  nombre: 'Aqua Flow',
  antes: 'Dealer',
  descripcion:
    'Mecanismos para el depósito del inodoro, hechos en Argentina hace más de 30 años. Hasta 50 % menos agua en cada descarga.',
  ciudad: 'Berazategui, Buenos Aires',
  // [VALIDAR] datos de contacto reales
  email: 'hola@aquaflow.com.ar',
  telefono: '+54 11 0000-0000',
  whatsapp: '5491100000000',
  mercadoLibre: 'https://listado.mercadolibre.com.ar/dealer-valvula-inodoro',
};

export const base = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : import.meta.env.BASE_URL + '/';

/** Ruta interna respetando el base de GitHub Pages */
export const u = (path = '') => base + path.replace(/^\//, '');
