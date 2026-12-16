# PyWeekend XIX · Leyendas del Ecuador en Godot

Vitrina web de los juegos creados desde cero en Godot por estudiantes de Fundamentos de Programación de la ESPOL
durante las 3 semanas de la 19.ª edición de PyWeekend.
Sitio estático hecho con [Astro](https://astro.build), listo para publicar gratis en Vercel.

## Probar en tu computadora

```bash
npm install
npm run dev      # http://localhost:4321
```

## Actualizar el contenido

Todo sale de dos archivos:

| Archivo | Qué contiene |
|---|---|
| `src/data/juegos.csv` | Un juego por fila: título, equipo, leyenda, link del juego, **link del reel**, integrantes, premio y peso en MB |
| `src/data/leyendas.ts` | Nombre, lugar, resumen, color e ícono pixel art de cada leyenda |

### Agregar los reels de Instagram

Pega en la columna `link_reel` el enlace del reel (en Instagram: menú ··· → *Copiar enlace*), por ejemplo
`https://www.instagram.com/reel/ABC123xyz/`. La ficha del juego mostrará el video incrustado automáticamente.

### Marcar ganadores

Escribe el premio en la columna `premio` (por ejemplo `Favorito del público`). Aparece como insignia dorada
en la tarjeta y en la ficha del juego.

### Columnas de `juegos.csv`

- `leyenda`: el `slug` de una leyenda de `leyendas.ts` (`cantuna`, `el-tintin`, `dama-tapada`, `llanganates`,
  `etsa-iwia`, `descabezado`, `chuzalongo`, `maria-angula`, `la-tunda`, `por-revelar`).
- `integrantes`: usuarios de Instagram separados por `;`. Los que no parecen usuarios válidos se muestran como texto sin enlace.
- `descarga_mb`: tamaño aproximado del juego (se muestra para avisar antes de cargarlo).

> La carpeta `datos/` (la hoja original con nombres de ayudantes y profesores) está en `.gitignore` y **no se publica**.

## Publicar en Vercel (gratis)

1. Sube esta carpeta a un repositorio **público** de GitHub.
2. En [vercel.com](https://vercel.com) → *Add New… → Project* → importa el repositorio.
   Vercel detecta Astro solo; no hay que configurar nada.
3. Cada `git push` vuelve a publicar el sitio.
4. Cuando tengas la URL final, actualiza `site` en `astro.config.mjs` (sirve para las vistas previas en redes).

## Cómo se juegan los juegos

Los juegos siguen alojados en el GitHub Pages de cada equipo. La ficha de cada juego los carga dentro de un
`iframe` solo cuando la persona pulsa **Start game** (algunos pesan más de 100 MB). Todos se exportaron sin
hilos (*threads*), por eso funcionan incrustados; si algún equipo exporta una versión nueva con hilos, el botón
**Abrir en pestaña nueva** sigue funcionando siempre.
