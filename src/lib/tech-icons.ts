import {
  siPhp,
  siLaravel,
  siNodedotjs,
  siPostgresql,
  siMysql,
  siVuedotjs,
  siDocker,
  siReact,
  siTypescript,
  siTailwindcss,
  siMailtrap,
  siTanstack,
} from 'simple-icons'

interface TechIconData {
  path: string
}

/**
 * Marcas reais, desenhadas pelo simple-icons. São renderizadas em
 * `currentColor` de propósito: o hex oficial de cada logo brigaria com a
 * paleta de cinco cores do site. O que a AWS não tem aqui (removida do
 * pacote) cai no glifo desenhado do TechIcon.
 */
const ICONS: Record<string, TechIconData> = {
  php: siPhp,
  laravel: siLaravel,
  nodejs: siNodedotjs,
  'node.js': siNodedotjs,
  postgresql: siPostgresql,
  mysql: siMysql,
  vuejs: siVuedotjs,
  docker: siDocker,
  reactjs: siReact,
  typescript: siTypescript,
  tailwindcss: siTailwindcss,
  mailtrap: siMailtrap,
  'tanstack query': siTanstack,
}

export function getTechIcon(name: string): TechIconData | null {
  return ICONS[name.toLowerCase()] ?? null
}
