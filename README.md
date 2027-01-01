# alexlopez.net

Web estática hecha con [Astro](https://astro.build). No necesita servidor ni base de datos.

## Uso

```sh
npm install
npm run dev      # desarrollo en http://localhost:4321
npm run build    # genera la web en dist/
```

Necesita Node 22.12 o posterior.

- **Textos:** `src/data/profile.ts`
- **Proyectos:** añádelos a la lista `software` de ese mismo archivo. La sección «Software» aparece sola en cuanto hay uno.
- **Colores y estilos:** `src/styles/global.css`
- **Foto:** `src/assets/alex.jpg`. Si la cambias, regenera el retrato de la portada con `scripts/portrait.py`.

## Publicar en Cloudflare

**Desde GitHub (se publica sola con cada push):** en Cloudflare, Workers & Pages, crea una aplicación a partir de este repositorio. Comando de build: `npm run build`. Comando de deploy: `npx wrangler deploy`.

**Desde tu ordenador:** `npm run deploy` y acepta el inicio de sesión.

Después añade `alexlopez.net` como dominio personalizado en los ajustes del proyecto en Cloudflare.
