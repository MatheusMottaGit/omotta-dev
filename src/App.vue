<script setup lang="ts">
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import DrawnIcon from '@/components/DrawnIcon.vue'
import TechIcon from '@/components/TechIcon.vue'
import {
  SketchCircle,
  SketchDefs,
  SketchFrame,
  SketchRule,
  SketchUnderline,
} from '@/components/sketch'
import { useScrollReveal } from '@/composables/useScrollReveal'

import premioAbevdImage from '@/assets/Attached_image.png'
import dashboardCorridasImage from '@/assets/Attached_image2.png'
import lumiImage from '@/assets/lumi.png'
// import spaImage from '@/assets/Attached_image4.png'

useScrollReveal()

/** Semente estável por nome: cada pílula treme do seu próprio jeito. */
function skillSeed(name: string): number {
  let h = 7
  for (let i = 0; i < name.length; i += 1) h = (h * 31 + name.charCodeAt(i)) % 9973
  return h
}

interface SocialLink {
  name: string
  handle: string
  url: string
  external: boolean
}

const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    handle: '@MatheusMottaGit',
    url: 'https://github.com/MatheusMottaGit',
    external: true,
  },
  {
    name: 'LinkedIn',
    handle: 'matheus-domingues-motta',
    url: 'https://www.linkedin.com/in/matheus-domingues-motta-918438257/',
    external: true,
  },
  {
    name: 'Instagram',
    handle: '@omotta.dev',
    url: 'https://instagram.com/omotta.dev',
    external: true,
  },
  {
    name: 'E-mail',
    handle: 'matheusdomingues423',
    url: 'mailto:matheusdomingues423@gmail.com',
    external: false,
  },
]

const skills = ['php', 'laravel', 'postgresql', 'mysql', 'vuejs', 'docker', 'aws']

interface Project {
  name: string
  description: string
  achievements: string[]
  url: string
  image?: string
  technologies: string[]
}

const professionalProjects: Project[] = [
  {
    name: 'Prêmio ABEVD — 2025',
    description:
      'ABEVD é uma organização sem fins lucrativos, com o objetivo de promover o crescimento de vendas diretas no Brasil. Para a aplicação de uma premiação por parte de empresas em projetos, desenvolvi o Backend da aplicação.',
    achievements: [
      'Envolvimento de grandes empresas utilizando a aplicação, como a Magazine Luiza',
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

const projects: Project[] = [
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
  <div class="page">
    <SketchDefs />

    <div class="shell">
      <!-- ── Cabeçalho ─────────────────────────────────────── -->
      <header class="hero reveal">
        <div class="avatar-wrap sketch-draw">
          <SketchCircle color="var(--orange)" :width="2.4" />
          <Avatar class="avatar h-full w-full">
            <AvatarImage src="https://github.com/MatheusMottaGit.png" alt="Matheus Motta" />
            <AvatarFallback class="avatar-fallback">MM</AvatarFallback>
          </Avatar>
        </div>

        <p class="hand role">Desenvolvedor Full Stack PHP</p>

        <h1 class="name">
          <span>Matheus Motta</span>
          <span class="name-rule sketch-draw" style="--draw-delay: 0.3s">
            <SketchUnderline color="var(--orange)" :width="3.4" />
          </span>
        </h1>

        <p class="bio">
          Desenvolvedor Full-Stack com mais de 3 anos de experiência. Gosto de pensar em problemas reais para
          resolver. Tenho o hábito de investigar e descobrir o funcionamento das ferramentas que uso, sempre
          buscando entender como tudo funciona. Acredito que aprender e continuar evoluindo é fundamental para
          crescer como profissional.
        </p>

        <!-- Contato: sem logos de plataforma, o nome e o @ já identificam -->
        <nav class="socials" aria-label="Contato">
          <a
            v-for="(link, index) in socialLinks"
            :key="link.name"
            class="social sketch-draw"
            :href="link.url"
            :target="link.external ? '_blank' : '_self'"
            :rel="link.external ? 'noopener noreferrer' : undefined"
            :style="{ '--draw-delay': `${0.45 + index * 0.09}s` }"
          >
            <SketchFrame color="var(--border-strong)" :width="1.8" :double="false" :seed="23 + index * 5" :jitter="1.6" />
            <span class="social-name">{{ link.name }}</span>
            <span class="social-handle">{{ link.handle }}</span>
            <DrawnIcon
              :name="link.external ? 'arrow' : 'mail'"
              :size="16"
              :animate="false"
              class="social-arrow"
            />
          </a>
        </nav>

        <ul class="pills" aria-label="Tecnologias">
          <li v-for="skill in skills" :key="skill" class="pill">
            <SketchFrame color="var(--amber)" :width="1.6" :double="false" :rough="false" :draw="false" :jitter="1.1" :seed="skillSeed(skill)" />
            <TechIcon :name="skill" :size="16" />
            {{ skill }}
          </li>
        </ul>
      </header>

      <!-- ── Projetos ──────────────────────────────────────── -->
      <main class="sections">
        <section>
          <div class="eyebrow reveal-scroll sketch-draw">
            <DrawnIcon name="asterisk" :size="22" :width="2" class="eyebrow-mark" />
            <h2 class="eyebrow-title">Projetos profissionais</h2>
            <SketchRule color="var(--border-strong)" />
          </div>

          <div class="project-list">
            <article
              v-for="(project, index) in professionalProjects"
              :key="project.name"
              class="project reveal-scroll sketch-draw"
              :style="{ '--reveal-delay': `${index * 0.08}s` }"
            >
              <SketchFrame class="project-frame" :width="2.2" :seed="13 + index * 7" :jitter="3.4" />

              <div v-if="project.image" class="project-media">
                <img :src="project.image" :alt="project.name" class="project-image" loading="lazy" />
              </div>

              <div class="project-body">
                <div class="project-head">
                  <h3 class="project-title">
                    <a :href="project.url" target="_blank" rel="noopener noreferrer">
                      {{ project.name }}
                      <DrawnIcon name="link" :size="17" :animate="false" class="project-link-icon" />
                    </a>
                  </h3>
                </div>

                <p class="project-text">{{ project.description }}</p>

                <div v-if="project.achievements.length" class="results">
                  <SketchFrame color="var(--orange)" :width="1.8" :double="false" :draw="false" :jitter="1.8" :seed="41 + index * 3" />
                  <div class="results-head">
                    <DrawnIcon name="spark" :size="18" :width="2" :animate="false" class="results-mark" />
                    <span class="results-label">Resultados</span>
                  </div>
                  <ul class="results-list">
                    <li
                      v-for="(achievement, i) in project.achievements"
                      :key="i"
                      class="results-item"
                      :style="{ '--draw-delay': `${0.35 + i * 0.12}s` }"
                    >
                      <DrawnIcon name="arrow" :size="15" :width="2" class="results-arrow" />
                      <span>{{ achievement }}</span>
                    </li>
                  </ul>
                </div>

                <ul v-if="project.technologies.length" class="pills pills--card">
                  <li v-for="tech in project.technologies" :key="tech" class="pill">
                    <SketchFrame color="var(--amber)" :width="1.6" :double="false" :rough="false" :draw="false" :jitter="1.1" :seed="skillSeed(tech)" />
                    <TechIcon :name="tech" :size="15" />
                    {{ tech }}
                  </li>
                </ul>
              </div>
            </article>
          </div>
        </section>

        <section>
          <div class="eyebrow reveal-scroll sketch-draw">
            <DrawnIcon name="asterisk" :size="22" :width="2" class="eyebrow-mark" />
            <h2 class="eyebrow-title">Projetos pessoais</h2>
            <SketchRule color="var(--border-strong)" />
          </div>

          <div class="project-list">
            <article
              v-for="(project, index) in projects"
              :key="project.name"
              class="project reveal-scroll sketch-draw"
              :style="{ '--reveal-delay': `${index * 0.08}s` }"
            >
              <SketchFrame class="project-frame" :width="2.2" :seed="13 + index * 7" :jitter="3.4" />

              <div v-if="project.image" class="project-media">
                <img :src="project.image" :alt="project.name" class="project-image" loading="lazy" />
              </div>

              <div class="project-body">
                <div class="project-head">
                  <h3 class="project-title">
                    <a :href="project.url" target="_blank" rel="noopener noreferrer">
                      {{ project.name }}
                      <DrawnIcon name="link" :size="17" :animate="false" class="project-link-icon" />
                    </a>
                  </h3>
                </div>

                <p class="project-text">{{ project.description }}</p>

                <div v-if="project.achievements.length" class="results">
                  <SketchFrame color="var(--orange)" :width="1.8" :double="false" :draw="false" :jitter="1.8" :seed="41 + index * 3" />
                  <div class="results-head">
                    <DrawnIcon name="spark" :size="18" :width="2" :animate="false" class="results-mark" />
                    <span class="results-label">Resultados</span>
                  </div>
                  <ul class="results-list">
                    <li
                      v-for="(achievement, i) in project.achievements"
                      :key="i"
                      class="results-item"
                      :style="{ '--draw-delay': `${0.35 + i * 0.12}s` }"
                    >
                      <DrawnIcon name="arrow" :size="15" :width="2" class="results-arrow" />
                      <span>{{ achievement }}</span>
                    </li>
                  </ul>
                </div>

                <ul v-if="project.technologies.length" class="pills pills--card">
                  <li v-for="tech in project.technologies" :key="tech" class="pill">
                    <SketchFrame color="var(--amber)" :width="1.6" :double="false" :rough="false" :draw="false" :jitter="1.1" :seed="skillSeed(tech)" />
                    <TechIcon :name="tech" :size="15" />
                    {{ tech }}
                  </li>
                </ul>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer class="foot reveal-scroll">
        <span class="hand foot-note">feito à mão, linha por linha</span>
      </footer>
    </div>
  </div>
</template>

<style scoped>
.page {
  min-height: 100vh;
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 4rem 1.5rem;
}

@media (min-width: 640px) {
  .page {
    padding: 6rem 2.5rem;
  }
}

.shell {
  width: 100%;
  max-width: 48rem;
}

/* ── Cabeçalho ──────────────────────────────────────────── */

.hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  text-align: center;
}

.avatar-wrap {
  position: relative;
  width: 8.5rem;
  height: 8.5rem;
}

@media (min-width: 640px) {
  .avatar-wrap {
    width: 10.5rem;
    height: 10.5rem;
  }
}

.avatar {
  width: 100%;
  height: 100%;
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.avatar-wrap:hover .avatar {
  transform: rotate(-2deg) scale(1.03);
}

.avatar-fallback {
  background-color: var(--muted);
  color: var(--foreground);
  font-family: var(--font-display);
  font-size: 1.75rem;
  font-weight: 700;
}

/* O cargo ganha uma passada de marca-texto: nenhum dos tons quentes
   passa no contraste como cor de texto sobre branco, mas todos funcionam
   como preenchimento atrás da tinta. */
.role {
  color: var(--ink);
  font-size: 1.5rem;
  line-height: 1;
  padding: 0 0.5em 0.1em;
  transform: rotate(-1.5deg);
  margin-bottom: -1rem;
  background-image: linear-gradient(
    to bottom,
    transparent 14%,
    color-mix(in srgb, var(--sand) 92%, transparent) 14%,
    color-mix(in srgb, var(--sand) 92%, transparent) 90%,
    transparent 90%
  );
}

.name {
  position: relative;
  font-size: clamp(2.5rem, 9vw, 4rem);
  line-height: 1;
  color: var(--foreground);
  overflow-wrap: break-word;
}

.name-rule {
  display: block;
  margin-top: 0.1em;
  color: var(--orange);
}

.bio {
  max-width: 36rem;
  font-size: 1.0625rem;
  line-height: 1.75;
  color: var(--muted-foreground);
}

/* ── Contato ────────────────────────────────────────────── */

.socials {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
  width: 100%;
  max-width: 34rem;
}

@media (min-width: 640px) {
  .socials {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.social {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.15rem;
  padding: 0.9rem 0.95rem 0.95rem;
  color: var(--border-strong);
  text-align: left;
  transition:
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    background-color 0.3s ease,
    color 0.3s ease;
}

.social-name {
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--foreground);
  transition: color 0.25s ease;
}

.social-handle {
  font-size: 0.72rem;
  letter-spacing: 0.01em;
  color: var(--muted-foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 100%;
  transition: color 0.25s ease;
}

.social-arrow {
  position: absolute;
  top: 0.7rem;
  right: 0.7rem;
  color: var(--ink);
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), color 0.25s ease;
}

.social:hover {
  color: var(--orange);
  background-color: color-mix(in srgb, var(--sand) 30%, transparent);
  transform: translateY(-3px) rotate(-0.6deg);
}

.social:hover .social-arrow {
  color: var(--orange);
  transform: translate(2px, -2px);
}

.social:focus-visible {
  outline: 2px solid var(--orange);
  outline-offset: 3px;
}

/* ── Pílulas de tecnologia ──────────────────────────────── */

.pills {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.6rem;
  max-width: 38rem;
}

.pills--card {
  justify-content: flex-start;
  max-width: none;
  margin-top: 1.25rem;
}

.pill {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.4rem 0.85rem;
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.01em;
  color: var(--ink);
  transition: background-color 0.25s ease, transform 0.25s ease;
}

.pill:hover {
  background-color: color-mix(in srgb, var(--sand) 38%, transparent);
  transform: translateY(-2px) rotate(-0.8deg);
}

/* ── Cabeçalho de seção ─────────────────────────────────── */

.sections {
  display: flex;
  flex-direction: column;
  gap: 5rem;
  margin-top: 5rem;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1.75rem;
  color: var(--ink);
}

.eyebrow-mark {
  color: var(--orange);
}

.eyebrow-title {
  font-size: 1.5rem;
  color: var(--foreground);
  white-space: nowrap;
}

/* ── Card de projeto ────────────────────────────────────── */

.project-list {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

/* A moldura herda este `color`, então a transição leva o traço junto. */
.project {
  position: relative;
  color: var(--ink);
  background-color: var(--card);
  box-shadow: 0 4px 16px color-mix(in srgb, var(--ink) 9%, transparent);
  transition:
    transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.35s ease,
    color 0.35s ease;
}

.project:hover {
  color: var(--orange);
  box-shadow: 0 12px 28px color-mix(in srgb, var(--ink) 14%, transparent);
  transform: translateY(-4px);
}

.project-frame {
  z-index: 2;
}

.project-media {
  overflow: hidden;
  border-bottom: 1px solid var(--border);
}

.project-image {
  display: block;
  width: 100%;
  height: auto;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.project:hover .project-image {
  transform: scale(1.04);
}

.project-body {
  padding: 1.5rem;
}

@media (min-width: 640px) {
  .project-body {
    padding: 1.75rem;
  }
}

.project-head {
  margin-bottom: 0.75rem;
}

.project-title {
  font-size: 1.35rem;
  line-height: 1.2;
  color: var(--foreground);
}

.project-title a {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: inherit;
  text-decoration: none;
  transition: color 0.25s ease, box-shadow 0.25s ease;
}

/* Marca-texto por baixo, em vez de trocar a cor da tinta. */
.project-title a:hover {
  box-shadow: inset 0 -0.42em 0 color-mix(in srgb, var(--sand) 70%, transparent);
}

.project-title a:focus-visible {
  outline: 2px solid var(--orange);
  outline-offset: 4px;
}

.project-link-icon {
  color: var(--ink);
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), color 0.25s ease;
}

.project-title a:hover .project-link-icon {
  color: var(--orange);
  transform: translate(2px, -2px) rotate(3deg);
}

.project-text {
  font-size: 1rem;
  line-height: 1.7;
  color: var(--muted-foreground);
}

/* ── Resultados ─────────────────────────────────────────── */

.results {
  position: relative;
  margin-top: 1.25rem;
  padding: 1rem 1.1rem 1.1rem;
  color: var(--orange);
  background-color: color-mix(in srgb, var(--sand) 26%, transparent);
}

.results-head {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.8rem;
}

.results-mark {
  color: var(--orange);
}

.results-label {
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink);
}

.results-list {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.results-item {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  font-size: 0.95rem;
  line-height: 1.55;
  color: var(--foreground);
}

.results-arrow {
  margin-top: 0.22rem;
  color: var(--orange);
}

/* ── Rodapé ─────────────────────────────────────────────── */

.foot {
  margin-top: 5rem;
  text-align: center;
}

.foot-note {
  font-size: 1.15rem;
  color: var(--muted-foreground);
  transform: rotate(-1deg);
  display: inline-block;
}
</style>
