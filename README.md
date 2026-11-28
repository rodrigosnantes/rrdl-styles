# rrdl-styles

Design system **Fractal DS**: biblioteca de componentes React com tokens, documentação em Storybook e as telas de referência do produto (Setup da usina).

Construída com **React 19**, **TypeScript**, **Tailwind CSS v4**, **shadcn/ui** (estilo new-york) sobre **Radix UI**. Todo valor visual vem de variáveis CSS, então cada componente funciona no tema claro e no escuro trocando apenas a classe `.dark` no `<html>`.

- **38 componentes** (formulário, overlays, navegação, feedback, dados) e **4 padrões de tela** (AppShell, cabeçalho da usina, navegação de seções e a tela de Setup)
- **Acessível por padrão**: contraste WCAG AA nos dois temas, navegação por teclado, foco visível, `prefers-reduced-motion`
- **Funciona com ou sem Tailwind** no app que consome, e no App Router do Next.js (`"use client"`)
- **Testado**: Vitest + Testing Library + axe-core

## Sumário

- [Começando](#começando)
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

### Abrir o Storybook

```bash
npm run dev
```

Abre em <http://localhost:6006>. Na barra superior dá para alternar **tema claro/escuro** e as larguras **390 / 1024 / 1440**. O menu lateral segue os grupos: Foundations, Actions, Form, Data display, Feedback, Overlay, Navigation, Layout e Patterns.

> Se a porta 6006 estiver ocupada: `npm exec -w fractal-ds -- storybook dev -p 6106`

## Scripts

Rode na raiz do repositório:

| Comando | O que faz |
|---|---|
| `npm run dev` | Storybook em modo desenvolvimento |
| `npm run build` | Gera o pacote em `packages/fractal-ds/dist` (ESM, tipos `.d.ts` e CSS) |
| `npm run storybook:build` | Gera o Storybook estático em `packages/fractal-ds/storybook-static` |
| `npm test` | Testes (Vitest + Testing Library + axe-core) |
| `npm run typecheck` | Checagem de tipos com `tsc --noEmit` |
| `npm run lint` | ESLint, incluindo a regra que proíbe cores hexadecimais em componentes |

Antes de abrir um pull request, rode `npm run typecheck && npm run lint && npm test`.

## Estrutura do repositório

```
rrdl-styles/
├── package.json                  # workspace npm (scripts de atalho)
└── packages/
    └── fractal-ds/               # a biblioteca publicada no npm
        ├── .storybook/           # configuração do Storybook (tema, viewports, ordem do menu)
        ├── src/
        │   ├── styles/           # tokens.css, globals.css (Tailwind), standalone.css, fonts.css
        │   ├── components/
        │   │   ├── ui/           # componentes base (Button, Input, Dialog, Combobox…)
        │   │   └── patterns/     # composições de tela (AppShell, PlantHero, PlantSetupScreen…)
        │   ├── hooks/            # useMediaQuery e breakpoints
        │   ├── lib/utils.ts      # cn() — clsx + tailwind-merge
        │   ├── stories/          # stories por grupo (form/, overlay/, patterns/…)
        │   ├── test/             # testes de componentes e de acessibilidade
        │   └── index.ts          # ponto de entrada (exporta tudo)
        ├── components.json       # configuração do shadcn/ui
        ├── vite.config.ts        # build em modo library + Vitest
        └── README.md             # documentação de uso (é o que aparece no npm)
```

## Usando a biblioteca em um app

A documentação de uso — instalação, CSS, tema, lista de componentes e tabela de tokens — está em
**[packages/fractal-ds/README.md](packages/fractal-ds/README.md)**.

Resumo para um app React sem Tailwind:

```bash
npm install fractal-ds
```

```tsx
// src/main.tsx
import "fractal-ds/fonts.css"
import "fractal-ds/styles.css"
import { Button, ThemeProvider, Toaster, TooltipProvider } from "fractal-ds"

createRoot(document.getElementById("root")!).render(
  <ThemeProvider defaultTheme="system">
    <TooltipProvider>
      <Button>Salvar alterações</Button>
      <Toaster />
    </TooltipProvider>
  </ThemeProvider>
)
```

Para testar uma versão local sem publicar, gere o pacote com `npm pack` dentro de `packages/fractal-ds` e instale o `.tgz` no app:

```bash
npm install ../rrdl-styles/packages/fractal-ds/fractal-ds-0.1.0.tgz
```

## Stack

| Área | Ferramentas |
|---|---|
| Componentes | React 19, TypeScript (strict), Radix UI, shadcn/ui |
| Estilo | Tailwind CSS v4 (`@theme inline`, sem `tailwind.config`), `class-variance-authority`, `tailwind-merge`, `tw-animate-css` |
| Peças específicas | `lucide-react` (ícones), `cmdk` (Command/Combobox), `react-day-picker` v9 + `date-fns` (datas, pt-BR), `sonner` (toasts) |
| Tipografia | Geist e Geist Mono (`@fontsource-variable`) |
| Build | Vite 8 em modo library + `vite-plugin-dts`; CSS compilado com `@tailwindcss/cli` |
| Documentação | Storybook 10 (`addon-docs`, `addon-a11y`, `addon-themes`) |
| Qualidade | Vitest, Testing Library, axe-core, ESLint (typescript-eslint, react-hooks) |

## Contribuindo

Leia o **[CONTRIBUTING.md](CONTRIBUTING.md)**: ele explica como criar um componente, as regras de tokens e acessibilidade, e o que conferir antes do pull request.

## Publicação

O pacote `fractal-ds` é publicado a partir de `packages/fractal-ds`. O `prepublishOnly` roda typecheck, lint, testes e build antes de enviar:

```bash
cd packages/fractal-ds
npm version patch        # ou minor / major, seguindo SemVer
npm pack --dry-run       # confira os arquivos: só dist/ e README.md
npm publish
```

## Licença

Ainda não definida: o `package.json` está como `UNLICENSED` (todos os direitos reservados). Antes da primeira publicação pública no npm, escolha uma licença (por exemplo MIT) e adicione o arquivo `LICENSE` na raiz.
