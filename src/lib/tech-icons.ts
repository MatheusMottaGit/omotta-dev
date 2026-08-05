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
  hex: string
}

const ICONS: Record<string, TechIconData> = {
  php: siPhp,
  laravel: siLaravel,
  nodejs: siNodedotjs,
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
