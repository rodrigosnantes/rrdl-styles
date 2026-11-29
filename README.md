# rrdl-styles

Design system em React: biblioteca de componentes acessíveis, tokens de design e padrões de tela, com tema claro e escuro.

Construída com **React 19**, **TypeScript**, **Tailwind CSS v4** e **shadcn/ui** sobre **Radix UI**. Todo valor visual vem de variáveis CSS, então cada componente funciona nos dois temas trocando apenas a classe `.dark` no `<html>`.

- **40 componentes** — formulários, overlays, navegação, feedback, exibição de dados e estrutura de app
- **Acessível por padrão** — contraste WCAG AA nos dois temas, teclado, foco visível, `prefers-reduced-motion`
- **Funciona com ou sem Tailwind** no app que consome, e no App Router do Next.js (`"use client"`)
- **Testado** — Vitest + Testing Library + axe-core

## Sumário

- [Começando](#começando)
- [Documentação e Storybook](#documentação-e-storybook)
- [Scripts](#scripts)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Usando a biblioteca em um app](#usando-a-biblioteca-em-um-app)
- [Stack](#stack)
- [Contribuindo](#contribuindo)
- [Publicação](#publicação)
- [Licença](#licença)

## Começando

### Pré-requisitos

- **Node.js 22.12 ou mais recente** (exigido por Vite 8 e Vitest 5). Com nvm, rode `nvm use` — a versão está no `.nvmrc`.
- **npm 10+** (o repositório usa npm workspaces)

### Instalação

```bash
git clone https://github.com/rodrigosnantes/rrdl-styles.git
cd rrdl-styles
npm install
```

## Documentação e Storybook

O projeto tem **dois ambientes**, para públicos diferentes:

| | Documentação | Storybook |
|---|---|---|
| **Para quem** | quem **usa** os componentes num app | quem **desenvolve** a biblioteca |
| **O que tem** | guias (instalação, configuração, Next.js, tema, tokens, acessibilidade, formulários) e uma página por componente com exemplos ao vivo, código para copiar, importação e tabela de props | cada estado isolado, controles ao vivo, verificação de acessibilidade (axe), temas e larguras lado a lado |
| **Onde** | `apps/docs` | `packages/rrdl-styles` (`.storybook/` e `src/stories/`) |
| **Rodar** | `npm run docs` → <http://localhost:5180> | `npm run storybook` → <http://localhost:6006> |
| **Build** | `npm run docs:build` → `apps/docs/dist` | `npm run storybook:build` → `packages/rrdl-styles/storybook-static` |
| **Conferir o build** | `npm run docs:preview` → <http://localhost:5181> | `npm run storybook:preview` → <http://localhost:6007> |

### Site de documentação

```bash
npm run docs
```

Compila a biblioteca e abre o site em <http://localhost:5180>. O site é feito com os próprios componentes do rrdl-styles e importa o pacote exatamente como um app faria (`import { Button } from "rrdl-styles"`). Os exemplos, os blocos de código e as tabelas de props vêm direto do código, então não ficam desatualizados:

- cada exemplo é um arquivo em `apps/docs/src/examples/` — o mesmo arquivo roda na página e aparece na aba "Código";
- as tabelas de props são geradas dos tipos TypeScript da biblioteca no build;
- a busca (⌘K / Ctrl+K) encontra guias, componentes e seções.

> O site usa a versão **compilada** da biblioteca. Depois de mudar um componente, rode `npm run docs` de novo — ou use o Storybook, que recarrega na hora.

Para gerar o site estático:

```bash
npm run docs:build      # gera apps/docs/dist
npm run docs:preview    # serve o build em http://localhost:5181
```

Para publicar em subpasta (como no GitHub Pages), defina `DOCS_BASE`: `DOCS_BASE=/rrdl-styles/ npm run docs:build`. O workflow em `.github/workflows/docs.yml` já faz isso e publica no GitHub Pages a cada push na `main` — basta ativar em **Settings → Pages → Source: GitHub Actions**.

### Storybook

```bash
npm run storybook
```

Abre em <http://localhost:6006> e recarrega a cada mudança num componente ou story. A barra superior alterna **tema claro e escuro** e as larguras **390 / 1024 / 1440**; a aba **Accessibility** roda o axe na story aberta.

> Se a porta 6006 estiver ocupada: `npm exec -w rrdl-styles -- storybook dev -p 6106`

## Scripts

Rode na raiz do repositório:

| Comando | O que faz |
|---|---|
| `npm run docs` | site de documentação em modo desenvolvimento (http://localhost:5180) |
| `npm run docs:build` | gera o site de documentação estático em `apps/docs/dist` |
| `npm run docs:preview` | serve o build da documentação (http://localhost:5181) |
| `npm run storybook` | Storybook em modo desenvolvimento (http://localhost:6006); `npm run dev` é um atalho |
| `npm run storybook:build` | gera o Storybook estático em `packages/rrdl-styles/storybook-static` |
| `npm run storybook:preview` | serve o build do Storybook (http://localhost:6007) |
| `npm run build` | gera o pacote em `packages/rrdl-styles/dist` (ESM, tipos `.d.ts` e CSS) |
| `npm test` | testes (Vitest + Testing Library + axe-core) |
| `npm run typecheck` | checagem de tipos da biblioteca |
| `npm run lint` | ESLint, incluindo a regra que proíbe cores hexadecimais em componentes |

Antes de abrir um pull request, rode `npm run typecheck && npm run lint && npm test`.

## Estrutura do repositório

```
rrdl-styles/
├── package.json                    # workspace npm (scripts de atalho)
├── .github/workflows/docs.yml      # publica a documentação no GitHub Pages
├── apps/
│   └── docs/                       # site de documentação (para quem usa)
│       ├── src/pages/guia/         # guias em MDX
│       ├── src/pages/componentes/  # uma página MDX por componente
│       ├── src/examples/           # exemplos: rodam na página e viram o código exibido
│       ├── src/components/         # layout, busca, Example, PropsTable…
│       ├── src/lib/nav.ts          # menu: ordem, títulos e descrições das páginas
│       └── plugins/                # Vite: destaque de código, exemplos, props, busca
└── packages/
    └── rrdl-styles/                # a biblioteca publicada no npm
        ├── .storybook/             # configuração do Storybook
        ├── src/
        │   ├── styles/             # tokens.css, globals.css (Tailwind), standalone.css, fonts.css
        │   ├── components/
        │   │   ├── ui/             # componentes base (Button, Input, Dialog, Combobox…)
        │   │   └── patterns/       # composições de tela (AppShell, ThemeProvider…)
        │   ├── hooks/              # useMediaQuery e breakpoints
        │   ├── lib/utils.ts        # cn() — clsx + tailwind-merge
        │   ├── docs/               # páginas MDX do Storybook (desenvolvimento)
        │   ├── stories/            # stories por grupo (form/, overlay/, patterns/…)
        │   ├── test/               # testes de componentes e de acessibilidade
        │   └── index.ts            # ponto de entrada (exporta tudo)
        ├── vite.config.ts          # build em modo library + Vitest
        └── README.md               # resumo de uso (é o que aparece no npm)
```

## Usando a biblioteca em um app

O guia completo está no site de documentação (`npm run docs`). Resumo para um app React sem Tailwind:

```bash
npm install rrdl-styles motion
```

```tsx
// src/main.tsx
import "rrdl-styles/fonts.css"
import "rrdl-styles/styles.css"
import { Button, ThemeProvider, Toaster, TooltipProvider } from "rrdl-styles"

createRoot(document.getElementById("root")!).render(
  <ThemeProvider defaultTheme="system">
    <TooltipProvider>
      <Button>Salvar alterações</Button>
      <Toaster />
    </TooltipProvider>
  </ThemeProvider>
)
```

Para testar uma versão local sem publicar, gere o pacote com `npm pack` dentro de `packages/rrdl-styles` e instale o `.tgz` no app:

```bash
npm install ../rrdl-styles/packages/rrdl-styles/rrdl-styles-0.1.0.tgz
```

## Stack

| Área | Ferramentas |
|---|---|
| Componentes | React 19, TypeScript (strict), Radix UI, shadcn/ui, motion (animações) |
| Estilo | Tailwind CSS v4 (`@theme inline`, sem `tailwind.config`), `class-variance-authority`, `tailwind-merge`, `tw-animate-css` |
| Peças específicas | `lucide-react` (ícones), `cmdk` (Command/Combobox), `react-day-picker` v9 + `date-fns` (datas, pt-BR), `sonner` (toasts) |
| Tipografia | Geist e Geist Mono (`@fontsource-variable`) |
| Build | Vite 8 em modo library + `vite-plugin-dts`; CSS compilado com `@tailwindcss/cli` |
| Documentação | site próprio em Vite + React + MDX (Shiki, react-docgen-typescript, React Router) |
| Storybook | Storybook 10 com MDX e autodocs (`addon-docs`, `addon-a11y`, `addon-themes`) |
| Qualidade | Vitest, Testing Library, axe-core, ESLint (typescript-eslint, react-hooks) |

## Contribuindo

Leia o **[CONTRIBUTING.md](CONTRIBUTING.md)**: ele explica como criar e documentar um componente, as regras de tokens e acessibilidade, e o que conferir antes do pull request.

## Publicação

O pacote `rrdl-styles` é publicado a partir de `packages/rrdl-styles`. O `prepublishOnly` roda typecheck, lint, testes e build antes de enviar:

```bash
cd packages/rrdl-styles
npm version patch        # ou minor / major, seguindo SemVer
npm pack --dry-run       # confira os arquivos: só dist/ e README.md
npm publish
```

## Licença

Ainda não definida: o `package.json` está como `UNLICENSED` (todos os direitos reservados). Antes da primeira publicação pública no npm, escolha uma licença (por exemplo MIT) e adicione o arquivo `LICENSE` na raiz.
