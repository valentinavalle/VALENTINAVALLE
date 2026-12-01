# Portfolio · Valentina Valle

Sitio estático hecho con [Astro](https://astro.build). Español rioplatense, CSS propio, sin frameworks de UI.

## Dónde va cada cosa

| Qué                              | Dónde                                                        |
| -------------------------------- | ------------------------------------------------------------ |
| Mail, WhatsApp, LinkedIn, textos, servicios, marcas | `src/data/perfil.ts`                      |
| Los casos (proyectos)            | `src/data/proyectos.ts`                                      |
| Tu foto                          | `src/assets/perfil/` (cualquier `.jpg/.png/.webp`)           |
| Fotos de un caso                 | `src/assets/proyectos/<slug>/`                               |
| CV                               | `public/cv/CV_Valentina_Valle_2026_ES.pdf` y `_EN.pdf` (respetá esos nombres) |
| Colores y tipografías            | `src/styles/global.css` (variables al inicio)                |
| Imagen al compartir el link      | `public/og.png` (1200×630)                                   |

## Fotos (opcionales)

El sitio está pensado para verse completo **sin fotos**:

- Sin foto de perfil, en "Sobre mí" aparece una tarjeta con tu frase (`sobreMi.cita` en `perfil.ts`).
- Sin fotos de un caso, su tarjeta lleva una portada tipográfica de color, y la página del caso no muestra portada ni galería.

Si algún día querés sumar fotos:

- Copiá las fotos a la carpeta del caso y listo: **la primera (por orden alfabético) es la portada y el resto es la galería**. Nombralas `01.jpg`, `02.jpg`… para controlar el orden.
- Tu foto va en `src/assets/perfil/` (se usa la primera) y reemplaza la tarjeta con la frase.
- Formatos: jpg, jpeg, png, webp, avif. Astro las optimiza y las carga en lazy.
- Alt de las fotos: por defecto se arma con la marca y el título. Si querés uno propio, agregá `alts: ['Descripción foto 1', 'Descripción foto 2']` al caso en `proyectos.ts`.
- Al compartir un caso en redes se usa su portada; si no tiene foto, `og.png`.

## Sumar un proyecto nuevo

1. En `src/data/proyectos.ts` copiá un bloque de la lista y cambiá los textos. El `slug` va en la URL (`/proyectos/<slug>`): minúsculas, sin acentos ni espacios.
2. Creá la carpeta `src/assets/proyectos/<slug>/` y poné las fotos.
3. Listo: aparece en la grilla del home y tiene su propia página. El número (01, 02…) sale del orden en la lista.

Los campos con `?` en el archivo son opcionales (`desafio`, `resultado`, `cifras`, `destacado`, `eventos`…): si no los completás, esa sección no se muestra.

## Correrlo en tu compu

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera la carpeta dist/
```

## Publicarlo en Vercel (gratis)

1. Entrá a [vercel.com](https://vercel.com) → **Sign up** → **Continue with GitHub**.
2. **Add New… → Project** → elegí el repo `VALENTINAVALLE` → **Import**.
3. No toques nada más: Vercel detecta Astro solo (el sitio está en la raíz del repo).
4. En **Project Name** escribí `valentinavalle` (así queda `valentinavalle.vercel.app`). Si ya está tomado, elegí otro nombre y actualizá `site` en `astro.config.mjs` y la línea `Sitemap` de `public/robots.txt`.
5. **Deploy**. En un minuto tenés el link.

> Vercel publica la rama `main`. Cualquier otra rama recibe solo un link de vista previa.

### Actualizarlo

Cambiá lo que quieras (textos, fotos, un caso nuevo), subilo a GitHub (`git add . && git commit -m "…" && git push`, o desde la web de GitHub arrastrando archivos) y Vercel vuelve a publicar solo, en ~1 minuto.

### Conectar un dominio propio (opcional)

1. Comprá el dominio (ej. `valentinavalle.com.ar` en NIC.ar o `.com` en Namecheap/GoDaddy).
2. En Vercel: tu proyecto → **Settings → Domains → Add** → escribí el dominio.
3. Vercel te muestra 1 o 2 registros DNS (un `A` o un `CNAME`). Cargalos en el panel del lugar donde compraste el dominio.
4. Esperá unos minutos hasta que aparezca el tilde verde (el certificado HTTPS es automático).
5. Cambiá `site` en `astro.config.mjs` y la línea `Sitemap` de `public/robots.txt` por el dominio nuevo y volvé a subir.
