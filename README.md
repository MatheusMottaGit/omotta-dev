# omotta.dev

Portfólio de Matheus Motta, feito em Angular 21 (standalone, zoneless).

## Rodar

```bash
npm install
npm start        # http://localhost:4200
npm run build    # saída em dist/omotta-dev
```

Requer Node 24.0+ (Angular 21).

## Estrutura

- `src/app/data/portfolio.ts`: textos, links, stack e projetos. Para mudar conteúdo, edite só aqui.
- `src/app/hero`, `project-card`, `section-title`, `tech-icon`: blocos da página.
- `src/app/sketch`: traços desenhados à mão.
  - `DrawDirective` (`<path appDraw>`): desenha o traço quando ele entra na tela.
  - `SketchService`: faz a linha "tremer" alternando o atributo `filter` do traço entre 4 filtros prontos (`SketchDefs`). Só roda com traço visível e respeita `prefers-reduced-motion`.
- `public/icons`: logos das tecnologias. `public/projects`: prints dos projetos.
