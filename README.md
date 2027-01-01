# alexlopez.net

Web estática hecha con [Astro](https://astro.build). No necesita servidor ni base de datos.

## Uso

```sh
npm install
npm run dev      # desarrollo en http://localhost:4321
npm run build    # genera la web en dist/
```

Necesita Node 22.12 o posterior.

- **Textos:** `src/i18n/en.ts` y un archivo igual por idioma (`es`, `de`, `zh`, `ar`). Si falta un texto en alguno, TypeScript avisa.
- **Datos comunes:** `src/data/profile.ts` (enlaces, empresas y proyectos).
- **Proyectos:** añádelos a la lista `software` de `src/data/profile.ts`. La sección «Software» aparece sola en cuanto hay uno.
- **Currículum:** sustituye `public/alex-lopez-cv.pdf` por la versión nueva, sin el teléfono.
- **Colores y estilos:** `src/styles/global.css`
- **Foto de «About»:** `src/assets/alex.jpg`.
- **Retrato de la portada:** se genera a partir de otra foto con `scripts/portrait.py`, que explica los pasos.
- **Idiomas:** la web empieza siempre en inglés. El idioma elegido se guarda en `sessionStorage` hasta cerrar la pestaña. Cada idioma tiene su propia página, pero el menú solo cambia los textos, sin recargar (`src/client/main.ts`).

## Publicar en Cloudflare

**Desde GitHub (se publica sola con cada push):** en Cloudflare, Workers & Pages, crea una aplicación a partir de este repositorio. Comando de build: `npm run build`. Comando de deploy: `npx wrangler deploy`.

**Desde tu ordenador:** `npm run deploy` y acepta el inicio de sesión.

Después añade `alexlopez.net` como dominio personalizado en los ajustes del proyecto en Cloudflare.

## Descargas y abuso

La web y el PDF son archivos estáticos: no se ejecuta ningún Worker (`wrangler.jsonc` no tiene `main`), y Cloudflare no cobra por sus peticiones ni por el tráfico. No añadas `run_worker_first`, porque haría que las descargas consumieran la cuota de Workers.
