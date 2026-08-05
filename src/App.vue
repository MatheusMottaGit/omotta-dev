<script setup lang="ts">
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Github, Linkedin, Mail, Instagram, ExternalLink, TrendingUp, ArrowUpRight } from 'lucide-vue-next'
import TechIcon from '@/components/TechIcon.vue'
import { useScrollReveal } from '@/composables/useScrollReveal'

import premioAbevdImage from '@/assets/Attached_image.png'
import dashboardCorridasImage from '@/assets/Attached_image2.png'
import lumiImage from '@/assets/lumi.png'
// import spaImage from '@/assets/Attached_image4.png'

useScrollReveal()

const socialLinks = [
  {
    name: 'GitHub',
    handle: '@MatheusMottaGit',
    url: 'https://github.com/MatheusMottaGit',
    icon: Github,
  },
  {
    name: 'LinkedIn',
    handle: 'Matheus Domingues Motta',
    url: 'https://www.linkedin.com/in/matheus-domingues-motta-918438257/',
    icon: Linkedin,
  },
  {
    name: 'Instagram',
    handle: '@omotta.dev',
    url: 'https://instagram.com/omotta.dev',
    icon: Instagram,
  },
  {
    name: 'Gmail',
    handle: 'matheusdomingues423',
    url: 'mailto:matheusdomingues423@gmail.com',
    icon: Mail,
  },
]

const skills = ['php', 'laravel', 'postgresql', 'mysql', 'vuejs', 'docker', 'aws']

const professionalProjects = [
  {
    name: 'Prêmio ABEVD - 2025',
    description:
      'ABEVD é uma organização sem fins lucrativos, com o objetivo de promover o crescimento de vendas diretas no Brasil. Para a aplicação de uma premiação por parte de empresas em projetos, desenvolvi o Backend da aplicação.',
    achievements: [
      'Envolvimento de grandes empresas utilizando a aplicação, como a Maganzine Luiza',
      'Backend completo para gestão de premiações submetidas por empresas',
      'Fluxo de avaliação por múltiplos jurados com consolidação de notas',
      'Notificações transacionais por e-mail (registro e troca de senha)',
    ],
    url: 'https://premio-abevd.vercel.app',
    image: premioAbevdImage,
    technologies: ['PHP', 'Laravel', 'MySQL', 'Mailtrap'],
  },
  {
    name: 'Move Já!',
    description:
      'Sistema de gestão e monitoramento de corridas com dashboard completo. Desenvolvi a interface da aplicação incluindo fluxo de autenticação "Role Based", gerenciamento de motoristas e passageiros, tarifas, notificações, corridas e relatórios de viagem.',
    achievements: [
      'Interface completa de dashboard com autenticação role-based',
      'Gerenciamento de motoristas, passageiros, tarifas e corridas',
    ],
    url: 'https://move-ja-painel.vercel.app',
    image: dashboardCorridasImage,
    technologies: ['ReactJS', 'TailwindCSS', 'TypeScript', 'Tanstack Query'],
  },
]

const projects = [
  {
    name: 'Lumi',
    description:
      'Projeto pessoal para facilitar o processo de posts carousel no Instagram For Business/Creator (Meta API, ChatGPT, AWS S3, GD Image).',
    achievements: [
      'Publicação de todos os posts do meu perfil @omotta.dev', 
      'Integração com a Meta API para publicação automática de carrosséis',
      'Geração de conteúdo assistida por Inteligência Artificial',
      'Processamento e armazenamento de imagens com AWS S3 e GD',
    ],
    url: 'https://lumi-xi.vercel.app/',
    image: lumiImage,
    technologies: ['VueJS', 'TailwindCSS', 'PHP', 'Laravel', 'PostgreSQL'],
  },
  // {
  //   name: 'SPA Intentions',
  //   description:
  //     'Plataforma para facilidade de registro de intenções dos fiéis para os horários de missa, para a minha paróquia.',
  //   achievements: [
  //     'Sistema de agendamento de intenções usado ativamente pela paróquia',
  //     'Ambiente totalmente containerizado com Docker',
  //   ],
  //   url: 'https://github.com/MatheusMottaGit/spa-intentions',
  //   image: spaImage,
  //   technologies: ['PHP', 'Laravel', 'PostgreSQL', 'VueJS', 'Docker'],
  // },
]
</script>

<template>
  <div class="min-h-screen w-full bg-background flex flex-col items-center px-6 py-16 sm:px-10 md:py-24">
    <div class="w-full max-w-3xl flex flex-col items-center">
      <!-- Profile -->
      <div class="reveal flex flex-col items-center gap-10">
        <Avatar
          class="h-32 w-32 xs:h-36 xs:w-36 sm:h-40 sm:w-40 md:h-48 md:w-48 transition-transform duration-300 hover:scale-105"
        >
          <AvatarImage src="https://github.com/MatheusMottaGit.png" alt="Matheus Motta" />
          <AvatarFallback class="text-2xl sm:text-3xl font-semibold bg-muted text-foreground">MM</AvatarFallback>
        </Avatar>

        <div class="flex flex-col items-center gap-2 text-center">
          <h1 class="role-label text-base sm:text-lg font-bold tracking-wide">Desenvolvedor FullStack PHP</h1>
          <h2 class="text-4xl sm:text-5xl font-bold tracking-tight text-foreground wrap-break-word">Matheus Motta</h2>
        </div>

        <p class="max-w-xl text-center text-base sm:text-lg leading-relaxed text-muted-foreground">
          Desenvolvedor Full-Stack com mais de 3 anos de experiência. Gosto de pensar em problemas reais para
          resolver. Tenho o hábito de investigar e descobrir o funcionamento das ferramentas que uso, sempre
          buscando entender como tudo funciona. Acredito que aprender e continuar evoluindo é fundamental para
          crescer como profissional.
        </p>

        <!-- Social tiles -->
        <div class="flex flex-wrap items-center justify-center gap-3">
          <a
            v-for="link in socialLinks"
            :key="link.name"
            :href="link.url"
            :target="link.name === 'Gmail' ? '_self' : '_blank'"
            :rel="link.name === 'Gmail' ? '' : 'noopener noreferrer'"
            class="social-tile"
            :aria-label="link.name"
          >
            <component :is="link.icon" :size="20" class="social-tile-icon" />
            <span class="social-tile-label">{{ link.handle }}</span>
          </a>
        </div>

        <!-- Skill pills -->
        <div class="flex flex-wrap items-center justify-center gap-2.5 max-w-2xl">
          <span v-for="skill in skills" :key="skill" class="tech-pill">
            <TechIcon :name="skill" :size="18" />
            {{ skill }}
          </span>
        </div>
      </div>

      <!-- Main content -->
      <div class="w-full mt-16 sm:mt-20">
        <!-- Professional Projects -->
        <section>
          <div class="section-eyebrow reveal-scroll">
            <span class="eyebrow-mark" />
            <h3 class="eyebrow-title">Projetos profissionais</h3>
            <span class="eyebrow-rule" />
          </div>

          <div class="space-y-8">
            <Card
              v-for="(project, index) in professionalProjects"
              :key="project.name"
              class="project-card reveal-scroll overflow-hidden border-2"
              :style="{ transitionDelay: `${index * 0.08}s` }"
            >
              <div v-if="project.image" class="-mt-6 overflow-hidden">
                <img :src="project.image" :alt="project.name" class="project-image w-full h-auto object-cover transition-transform duration-500" />
              </div>

              <CardHeader>
                <div class="flex items-start justify-between gap-3">
                  <CardTitle class="text-lg sm:text-xl">{{ project.name }}</CardTitle>
                  <a
                    v-if="project.url && project.url !== '#'"
                    :href="project.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="external-link shrink-0 mt-0.5 transition-transform duration-200 hover:scale-110"
                  >
                    <ExternalLink class="h-4 w-4 sm:h-5 sm:w-5" />
                  </a>
                </div>
              </CardHeader>

              <CardContent>
                <p class="text-sm sm:text-base leading-relaxed mb-4 text-muted-foreground">
                  {{ project.description }}
                </p>

                <div v-if="project.achievements?.length" class="results-box mb-4">
                  <div class="results-header">
                    <span class="results-icon-badge">
                      <TrendingUp class="h-3 w-3" />
                    </span>
                    <span class="results-label">Resultados</span>
                  </div>
                  <ul class="results-list">
                    <li v-for="(achievement, i) in project.achievements" :key="i" class="results-item text-sm sm:text-base">
                      <ArrowUpRight class="results-item-icon h-4 w-4" />
                      <span>{{ achievement }}</span>
                    </li>
                  </ul>
                </div>

                <div v-if="project.technologies?.length" class="flex flex-wrap gap-2">
                  <span v-for="tech in project.technologies" :key="tech" class="tech-pill">
                    <TechIcon :name="tech" :size="18" />
                    {{ tech }}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <!-- Personal Projects -->
        <section class="mt-16 sm:mt-20">
          <div class="section-eyebrow reveal-scroll">
            <span class="eyebrow-mark" />
            <h3 class="eyebrow-title">Projetos pessoais</h3>
            <span class="eyebrow-rule" />
          </div>

          <div class="space-y-8">
            <a
              v-for="(project, index) in projects"
              :key="project.name"
              :href="project.url"
              target="_blank"
              rel="noopener noreferrer"
              class="reveal-scroll block"
              :style="{ transitionDelay: `${index * 0.08}s` }"
            >
              <Card class="project-card overflow-hidden border-2">
                <div v-if="project.image" class="-mt-6 overflow-hidden">
                  <img :src="project.image" :alt="project.name" class="project-image w-full h-auto object-cover transition-transform duration-500" />
                </div>

                <CardHeader>
                  <div class="flex items-start justify-between gap-3">
                    <CardTitle class="text-lg sm:text-xl">{{ project.name }}</CardTitle>
                    <ExternalLink class="external-link h-4 w-4 sm:h-5 sm:w-5 shrink-0 mt-0.5" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p class="text-sm sm:text-base leading-relaxed mb-4 text-muted-foreground">
                    {{ project.description }}
                  </p>

                  <div v-if="project.achievements?.length" class="results-box mb-4">
                    <div class="results-header">
                      <span class="results-icon-badge">
                        <TrendingUp class="h-3 w-3" />
                      </span>
                      <span class="results-label">Resultados</span>
                    </div>
                    <ul class="results-list">
                      <li v-for="(achievement, i) in project.achievements" :key="i" class="results-item text-sm sm:text-base">
                        <ArrowUpRight class="results-item-icon h-4 w-4" />
                        <span>{{ achievement }}</span>
                      </li>
                    </ul>
                  </div>

                  <div v-if="project.technologies.length > 0" class="flex flex-wrap gap-2">
                    <span v-for="tech in project.technologies" :key="tech" class="tech-pill">
                      <TechIcon :name="tech" :size="18" />
                      {{ tech }}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </a>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.role-label {
  color: var(--brand-teal);
}

.role-label-sep {
  color: var(--brand-orange);
  margin: 0 0.15em;
}

.external-link {
  color: var(--brand-orange);
}

.external-link:hover {
  color: var(--brand-teal);
}

/* Social tiles: one consistent accent color across every platform — the
   handle in the label is what tells them apart, not a rainbow of icons. */
.social-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  min-width: 88px;
  padding: 0.85rem 0.75rem;
  border-radius: 4px;
  border: 1px solid var(--border-strong);
  text-align: center;
  transition: background-color 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
}

.social-tile-icon {
  color: var(--brand-orange);
  transition: color 0.25s ease;
}

.social-tile-label {
  font-size: 0.68rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  color: var(--muted-foreground);
  transition: color 0.25s ease;
}

.social-tile:hover {
  background-color: var(--brand-orange);
  border-color: var(--brand-orange);
  transform: translateY(-3px);
}

.social-tile:hover .social-tile-icon,
.social-tile:hover .social-tile-label {
  color: #0b0d14;
}

/* Tech pills: one restrained shell (indigo surface, cream text) — the
   brand-colored logo is the identifier, not a rotating rainbow. */
.tech-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 0.9rem;
  border-radius: 4px;
  font-size: 0.95rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  color: var(--foreground);
  background-color: color-mix(in srgb, var(--brand-indigo) 14%, transparent);
  border: 1px solid color-mix(in srgb, var(--brand-indigo) 45%, transparent);
  transition: all 0.25s ease;
}

.tech-pill:hover {
  background-color: color-mix(in srgb, var(--brand-teal) 18%, transparent);
  border-color: var(--brand-teal);
  transform: translateY(-2px);
}

/* Section headers: numbered eyebrow + rule, replacing plain headings with
   a bit of technical structure. */
.section-eyebrow {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1.5rem;
}

.eyebrow-mark {
  width: 4px;
  height: 18px;
  border-radius: 2px;
  background-color: var(--brand-orange);
}

.eyebrow-title {
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--foreground);
  white-space: nowrap;
}

.eyebrow-rule {
  flex: 1;
  height: 1px;
  background-color: var(--border-strong);
}

.project-card {
  position: relative;
  border-radius: 4px;
  border-color: var(--border-strong);
  background-color: var(--card);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.2);
  transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
}

.project-card::before,
.project-card::after {
  content: '';
  position: absolute;
  width: 16px;
  height: 16px;
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
}

.project-card::before {
  top: -2px;
  left: -2px;
  border-top: 2px solid var(--brand-teal);
  border-left: 2px solid var(--brand-teal);
}

.project-card::after {
  bottom: -2px;
  right: -2px;
  border-bottom: 2px solid var(--brand-teal);
  border-right: 2px solid var(--brand-teal);
}

.project-card:hover {
  border-color: color-mix(in srgb, var(--brand-teal) 55%, var(--border-strong));
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
  transform: translateY(-3px);
}

.project-card:hover::before,
.project-card:hover::after {
  opacity: 1;
}

.project-card:hover .project-image {
  transform: scale(1.03);
}

/* Results: its own tinted panel — orange is reserved for this one signal
   per card, everything else in the card stays neutral. */
.results-box {
  border: 1px solid color-mix(in srgb, var(--brand-orange) 32%, transparent);
  background-color: color-mix(in srgb, var(--brand-orange) 7%, transparent);
  border-radius: 4px;
  padding: 0.9rem 1rem 1rem;
}

.results-header {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  margin-bottom: 0.75rem;
}

.results-icon-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 4px;
  background-color: var(--brand-orange);
  color: #0b0d14;
  flex-shrink: 0;
}

.results-label {
  color: var(--brand-orange);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
}

.results-list {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.results-item {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  font-size: inherit;
  line-height: 1.5;
  color: var(--foreground);
}

.results-item-icon {
  color: var(--brand-orange);
  margin-top: 0.15rem;
  flex-shrink: 0;
}
</style>
