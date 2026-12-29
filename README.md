# delaidea.com

Sitio y portfolio de De La Idea. React, TypeScript y Vite, sin backend.

```
npm install
npm run dev      # desarrollo
npm run build    # genera build/ con un HTML por página
npm run preview  # sirve build/ localmente
```

## Editar contenido

- **Proyectos:** `src/data/projects.ts`. El orden del archivo es el orden del sitio y los 6 primeros salen en el inicio.
- **Imágenes:** `public/work/<slug>-1.webp`, `-2.webp`… más `<slug>-thumb.webp` (720 px de ancho) para la tarjeta. Los tamaños van en `src/data/media.json`.
- **Contacto:** `src/data/contact.ts`.
- **Textos:** cada componente lleva su versión `es` y `en`.

## Publicar

`npm run build` incluye Google Analytics y registra como `generate_lead` cada clic a WhatsApp o email (`scripts/prerender.mjs`).

Subir el contenido de `build/` a la raíz del hosting. El `.htaccess` incluido redirige la vieja `trabajos.html`.
