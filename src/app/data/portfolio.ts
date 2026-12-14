export interface SocialLink {
  name: string;
  handle: string;
  url: string;
  icon: 'github' | 'linkedin' | 'instagram' | 'mail';
  external: boolean;
}

export interface Tech {
  name: string;
  /** Arquivo em public/icons. Sem ícone, a pílula usa o traço desenhado da nuvem (AWS). */
  icon?: string;
}

export interface Project {
  name: string;
  description: string;
  results: string[];
  url: string;
  image: string;
  /** Fundo atrás do print enquanto a imagem carrega. */
  imageBg: string;
  stack: Tech[];
}

export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    handle: '@MatheusMottaGit',
    url: 'https://github.com/MatheusMottaGit',
    icon: 'github',
    external: true,
  },
  {
    name: 'LinkedIn',
    handle: 'matheus-domingues-motta',
    url: 'https://www.linkedin.com/in/matheus-domingues-motta-918438257/',
    icon: 'linkedin',
    external: true,
  },
  {
    name: 'Instagram',
    handle: '@omotta.dev',
    url: 'https://instagram.com/omotta.dev',
    icon: 'instagram',
    external: true,
  },
  {
    name: 'E-mail',
    handle: 'matheusdomingues423',
    url: 'mailto:matheusdomingues423@gmail.com',
    icon: 'mail',
    external: false,
  },
];

export const skills: Tech[] = [
  { name: 'php', icon: 'php' },
  { name: 'laravel', icon: 'laravel' },
  { name: 'postgresql', icon: 'postgresql' },
  { name: 'mysql', icon: 'mysql' },
  { name: 'angular', icon: 'angular' },
  { name: 'docker', icon: 'docker' },
  { name: 'aws' },
  { name: 'git', icon: 'git' },
  { name: 'linux', icon: 'linux' },
];

export const professionalProjects: Project[] = [
  {
    name: 'Prêmio ABEVD — 2025',
    description:
      'ABEVD é uma organização sem fins lucrativos, com o objetivo de promover o crescimento de vendas diretas no Brasil. Para a aplicação de uma premiação por parte de empresas em projetos, desenvolvi o Backend da aplicação.',
    results: [
      'Envolvimento de grandes empresas utilizando a aplicação, como a Magazine Luiza',
      'Backend completo para gestão de premiações submetidas por empresas',
      'Fluxo de avaliação por múltiplos jurados com consolidação de notas',
      'Notificações transacionais por e-mail (registro e troca de senha)',
    ],
    url: 'https://premio-abevd.vercel.app',
    image: 'projects/premio-abevd.png',
    imageBg: '#FFFFFF',
    stack: [
      { name: 'PHP', icon: 'php' },
      { name: 'Laravel', icon: 'laravel' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'Mailtrap', icon: 'mailtrap' },
    ],
  },
  {
    name: 'Move Já!',
    description:
      'Sistema de gestão e monitoramento de corridas com dashboard completo. Desenvolvi a interface da aplicação incluindo fluxo de autenticação "Role Based", gerenciamento de motoristas e passageiros, tarifas, notificações, corridas e relatórios de viagem.',
    results: [
      'Interface completa de dashboard com autenticação role-based',
      'Gerenciamento de motoristas, passageiros, tarifas e corridas',
    ],
    url: 'https://move-ja-painel.vercel.app',
    image: 'projects/move-ja.png',
    imageBg: '#FFFFFF',
    stack: [
      { name: 'ReactJS', icon: 'react' },
      { name: 'TailwindCSS', icon: 'tailwindcss' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Tanstack Query', icon: 'tanstack' },
    ],
  },
];

export const personalProjects: Project[] = [
  {
    name: 'Lumi',
    description:
      'Projeto pessoal para facilitar o processo de posts carousel no Instagram For Business/Creator (Meta API, ChatGPT, AWS S3, GD Image).',
    results: [
      'Publicação de todos os posts do meu perfil @omotta.dev',
      'Integração com a Meta API para publicação automática de carrosséis',
      'Geração de conteúdo assistida por Inteligência Artificial',
      'Processamento e armazenamento de imagens com AWS S3 e GD',
    ],
    url: 'https://lumi-xi.vercel.app/',
    image: 'projects/lumi.png',
    imageBg: '#808080',
    stack: [
      { name: 'VueJS', icon: 'vuedotjs' },
      { name: 'TailwindCSS', icon: 'tailwindcss' },
      { name: 'PHP', icon: 'php' },
      { name: 'Laravel', icon: 'laravel' },
      { name: 'PostgreSQL', icon: 'postgresql' },
    ],
  },
];
