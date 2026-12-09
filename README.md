# Aqua Flow (antes Dealer) — demo web

Demo de la nueva web de Aqua Flow. Astro estático, publicado en GitHub Pages.

**Ver online:** https://diogenes-ortiz.github.io/aquaflow/

## Desarrollo

```
npm install
npm run dev
```

## Estructura

- `src/pages` — home (6 bloques), cómo funciona, ayuda (diagnóstico + guías), productos (catálogo + fichas), dónde comprar, profesionales, comercios, fabricación, nuestro nuevo nombre, contacto.
- `src/data/productos.json` — catálogo (67 productos publicables, relevado de dealersa.com.ar el 9/12/2026). Se genera con `node scripts/preparar-datos.mjs`.
- `src/data/guias.ts` — guías de ayuda por síntoma.
- `src/config.ts` — datos de contacto, `ENABLE_CART` (apagado).
- `redirecciones/dealersa-301.csv` — redirecciones desde el sitio viejo.

Las etiquetas amarillas **[VALIDAR]** marcan contenido a confirmar con el cliente (se ocultan desde el botón del footer).

## Publicar

```
bash deploy.sh
```

Genera el build y lo sube a la rama `gh-pages`.
