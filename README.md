# Los 2 Amigos Tequila Museum & Tasting Gallery

Sitio web del museo del tequila en La Cruz de Huanacaxtle, Nayarit. Inglés en `/` y español en `/es/`.

- [NEGOCIO.md](NEGOCIO.md): toda la información del negocio y los pendientes por confirmar.
- [PLAN.md](PLAN.md): qué se construyó y por qué.

## Uso

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # genera el sitio estático en /out
```

`/out` se puede subir tal cual a cualquier hosting (Vercel, Hostinger, etc.).

## Dónde cambiar las cosas

| Qué | Dónde |
|---|---|
| Teléfono, links, horario, dirección | `content/site.ts` |
| Textos en inglés / español | `content/en.ts`, `content/es.ts` |
| Fotos | `public/img` (cada foto en 1600 px y `-sm` de 800 px) y el registro en `content/site.ts` |
| Colores y tipografía | `app/globals.css` (variables al inicio) |
| Botellas ilustradas | `components/Bottle.tsx` |

## Antes de publicar

1. Definir el dominio: variable `NEXT_PUBLIC_SITE_URL` (hoy usa `https://example.com` para el mapa del sitio y las etiquetas sociales).
2. Resolver los pendientes de NEGOCIO.md §9 (fotos de producto, notas de cata, recetas de la casa).
