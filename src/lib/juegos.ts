import { parse } from 'csv-parse/sync';
import csvTexto from '../data/juegos.csv?raw';
import { leyendaPorSlug, type Leyenda } from '../data/leyendas';

export interface Integrante {
  nombre: string;
  instagram?: string; // URL si el usuario parece un handle válido de Instagram
}

export interface Juego {
  id: number;
  slug: string;
  titulo: string;
  equipo: string;
  leyenda: Leyenda;
  linkJuego: string;
  linkReel?: string;
  reelEmbed?: string;
  integrantes: Integrante[];
  finalista: boolean;
  premio?: string;
  descargaMb?: number;
}

const HANDLE_IG = /^[A-Za-z0-9._]{1,30}$/;

function integrantes(texto: string): Integrante[] {
  return texto
    .split(/[;,]/)
    .map((h) => h.trim().replace(/^@/, ''))
    .filter(Boolean)
    .map((nombre) =>
      HANDLE_IG.test(nombre)
        ? { nombre: `@${nombre}`, instagram: `https://www.instagram.com/${nombre}/` }
        : { nombre },
    );
}

/** Convierte un link de reel/post de Instagram en la URL de su versión incrustable. */
function embedInstagram(link: string): string | undefined {
  const m = link.match(/instagram\.com\/(reel|reels|p|tv)\/([A-Za-z0-9_-]+)/);
  if (!m) return undefined;
  const tipo = m[1] === 'reels' ? 'reel' : m[1];
  return `https://www.instagram.com/${tipo}/${m[2]}/embed/`;
}

type Fila = Record<string, string>;

const filas: Fila[] = parse(csvTexto, { columns: true, skip_empty_lines: true, trim: true });

export const juegos: Juego[] = filas.map((f) => {
  const leyenda = leyendaPorSlug[f.leyenda] ?? leyendaPorSlug['por-revelar'];
  const linkReel = f.link_reel || undefined;
  return {
    id: Number(f.id),
    slug: f.slug,
    titulo: f.titulo,
    equipo: f.equipo,
    leyenda,
    linkJuego: f.link_juego,
    linkReel,
    reelEmbed: linkReel ? embedInstagram(linkReel) : undefined,
    integrantes: integrantes(f.integrantes ?? ''),
    finalista: /^(s[ií]|x|1|true)$/i.test(f.finalista ?? ''),
    premio: f.premio || undefined,
    descargaMb: f.descarga_mb ? Number(f.descarga_mb) : undefined,
  };
});

export const INSTAGRAM_PYWEEKEND = 'https://www.instagram.com/pyweekend_fdp/';
