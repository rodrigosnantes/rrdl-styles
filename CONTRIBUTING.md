# Contribuindo com o rrdl-styles

Obrigado por contribuir. Este guia explica como o projeto está organizado e o que um componente precisa ter para entrar na biblioteca.

## Princípios

O rrdl-styles é a tradução de um design já definido, não um trabalho criativo:

1. **Não invente valores.** Cores, raios, tamanhos, sombras e espaçamentos vêm só dos tokens em [`src/styles/variables.css`](packages/rrdl-styles/src/styles/variables.css) (valores) e [`src/styles/tokens.css`](packages/rrdl-styles/src/styles/tokens.css) (`@theme inline`; se criar um token de cor, acrescente-o também em `src/tailwind-preset.ts` — um teste confere). Se faltar um token, discuta antes de criar.
2. **Bordas de 1px em vez de sombras.** Sombra (`shadow-lg`) só em elementos flutuantes: menus, popovers, dialogs, toasts.
3. **Um único azul de destaque.** Verde, âmbar e vermelho são só para status.
4. **Sem gradientes, sem emojis, ícones de traço** (`lucide-react`, `strokeWidth` 1.75).
5. **Rótulo sempre visível acima do campo**; ajuda e erro abaixo.

## Fluxo de trabalho

O projeto tem dois ambientes:

- **Storybook** (`packages/rrdl-styles`) — para desenvolver: estados isolados, controles e verificação de acessibilidade.
- **Site de documentação** (`apps/docs`) — para quem usa: guias, exemplos com código e tabela de props.

```bash
nvm use               # Node 22.12+
npm install
npm run storybook     # Storybook em http://localhost:6006
npm run docs          # site de documentação em http://localhost:5180
```

Para conferir os builds como serão publicados:

```bash
npm run storybook:build && npm run storybook:preview   # http://localhost:6007
npm run docs:build && npm run docs:preview             # http://localhost:5181
```

1. Crie uma branch a partir de `main`: `feat/combobox-criavel`, `fix/select-foco`, `docs/readme`.
2. Faça a mudança com a story e o teste correspondentes (veja abaixo).
3. Rode as verificações:
   ```bash
   npm run typecheck && npm run lint && npm test
   ```
4. Abra o pull request descrevendo o que mudou e, se for visual, com captura nos temas claro e escuro.

### Mensagens de commit

Use o formato [Conventional Commits](https://www.conventionalcommits.org/pt-br/), em português:

```
feat(combobox): permite criar opção a partir da busca
fix(select): mantém o anel de foco no item marcado
docs: explica os dois caminhos de CSS no README
```

Tipos mais usados: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`. Uma mudança que quebra a API leva `!` (`feat(button)!: …`) e explica a migração no corpo.

## Criando um componente

### 1. Arquivo do componente

Coloque em `packages/rrdl-styles/src/components/ui/<nome>.tsx` (ou em `patterns/` se for uma composição de tela).

- **Base shadcn/Radix.** Se existir no shadcn, gere com `npx shadcn@latest add <nome>` a partir de `packages/rrdl-styles` e **reescreva as classes** para os tokens. Confira o `package.json` depois: o CLI às vezes adiciona dependências erradas ou atualiza o `react-day-picker` para a v10 (a biblioteca usa a v9).
- **Variantes com `cva`** e classes combinadas com `cn()` (`@/lib/utils`).
- **Só classes ligadas a tokens.** `bg-primary`, `text-muted-foreground`, `rounded-xl`… Hexadecimal dentro de componente quebra o lint.
- **Reaproveite as peças compartilhadas:** `inputBaseClasses` (campos e gatilhos), `menu-styles.ts` (itens de menu), `overlayClasses` / `dialogContentClasses` (overlays).
- **Comente a referência** quando o valor vier do styleguide (`/** Referência: .btn-sm */`) e explique desvios intencionais.

### 2. Exportar

Adicione `export * from "./components/ui/<nome>"` em [`src/index.ts`](packages/rrdl-styles/src/index.ts).

### 3. Story

Crie `src/stories/<grupo>/<nome>.stories.tsx`. O grupo segue o papel do componente:

| Grupo | Exemplos |
|---|---|
| Actions | Button |
| Form | Input, Select, Combobox, Checkbox, Date Picker |
| Data display | Badge, Avatar, Card, Table |
| Feedback | Alert, Toast, Progress, Skeleton |
| Overlay | Dialog, Sheet, Popover, Tooltip, menus |
| Navigation | Tabs, Navigation Menu, Command |
| Layout | Accordion, Scroll Area, Separator |
| Patterns | telas e composições |

Cada página deve mostrar todas as variantes, os tamanhos e os estados (padrão, hover, foco, desabilitado, erro, carregando), e de preferência uma story `Playground` com `args`. Se o grupo ganhar uma página nova, ajuste a ordem em [`.storybook/preview.tsx`](packages/rrdl-styles/.storybook/preview.tsx).

### 4. Teste

Em `src/test/`, cubra pelo menos:

- renderização de cada variante;
- interação de teclado (abrir, navegar com setas, Enter, Esc) quando houver;
- ligação com o `Field`: rótulo, `aria-describedby` e `aria-invalid`.

### 5. Autodocs no Storybook

A página "Docs" do componente no Storybook é gerada automaticamente a partir de:

- o **comentário JSDoc** do componente, que vira a descrição no topo;
- o `component` no `meta` da story, que gera a **tabela de props** (os comentários de cada prop viram a descrição da linha);
- as **stories**, mostradas em ordem como exemplos ao vivo.

Stories que abrem um overlay ou fixam algo na tela ao carregar (Dialog aberto, Save Bar fixa) levam `tags: ["!autodocs"]` para não cobrir a página; elas continuam no menu como story individual.

### 6. Página no site de documentação

Todo componente público tem uma página em `apps/docs`:

1. **Exemplos** em `apps/docs/src/examples/<componente>/<nome>.tsx`. Cada arquivo exporta `default` um componente e importa de `"rrdl-styles"` — como um app faria. O mesmo arquivo roda na página e aparece na aba "Código", então escreva-o como código para copiar.
2. **Página** em `apps/docs/src/pages/componentes/<componente>.mdx`, na ordem: exemplo principal, `## Importação`, variações, `## API` e `## Acessibilidade`.
3. **Menu** em [`apps/docs/src/lib/nav.ts`](apps/docs/src/lib/nav.ts): título, descrição curta e palavras-chave para a busca.

Componentes disponíveis em todo MDX, sem import:

| Componente | Uso |
|---|---|
| `<Example name="button/variantes" />` | exemplo ao vivo + aba de código; aceita `align`, `minHeight` e `defaultTab` |
| `<PropsTable of="Button" inherits="…" />` | tabela de props gerada dos tipos TypeScript (só as props próprias; `inherits` cita as herdadas) |
| `<Callout variant="tip">` | aviso: `info`, `tip`, `warning`, `danger` |
| `<Steps>` + `<Step title="…">` | passo a passo numerado |
| `<CardGrid>` + `<CardLink to="…">` | atalhos para outras páginas |
| `<Swatches>` e `<Checklist>` | amostras de tokens e listas de garantias |

Links internos usam caminhos absolutos (`[Field](/componentes/field)`) e navegam sem recarregar. Blocos de código com três crases ganham destaque de sintaxe nos dois temas e botão de copiar.

> O site importa a versão **compilada** da biblioteca: depois de mudar um componente, rode `npm run docs` de novo (ele compila antes).

## Páginas de guia

Os guias do site ficam em `apps/docs/src/pages/guia/` e também entram no menu pelo `nav.ts`. No Storybook, as páginas MDX de `packages/rrdl-styles/src/docs/` são só sobre **desenvolvimento** (o que é o Storybook e como contribuir).

## Animações

Os componentes animam com o [motion](https://motion.dev) (peerDependency, fica fora do bundle). Use o que está em `src/lib/`:

- `motion.tsx`: molas (`springs.snappy`, `smooth`, `bouncy`), fades, `RrdlMotion` (respeita `prefers-reduced-motion`), `useControllableOpen` e `createOpenContext`.
- `animated-modal.tsx`: overlay + conteúdo de Dialog, AlertDialog e Sheet.
- `animated-floating.tsx`: conteúdo de Popover, menus, Tooltip e HoverCard, crescendo a partir da origem do Radix.

O padrão para componentes que abrem e fecham: o Root guarda o `open` (controlado ou não) num contexto, e o conteúdo usa `forceMount` + `asChild` do Radix dentro de `AnimatePresence`, para ter animação de saída. Não use classes `translate-*` em elementos animados: o motion escreve `transform` em linha e elas seriam ignoradas em apps com Tailwind v3 — posicione com `x`/`y` do motion ou com um wrapper estático.

Nos testes, `src/test/setup.ts` liga `MotionGlobalConfig.skipAnimations`; os testes de comportamento ficam em `src/test/motion.test.tsx`.

## Acessibilidade (critério de aceite)

- **Contraste AA** (4,5:1 para texto) nos **dois temas**. Texto azul usa `brand-link` / `brand-text`, nunca `primary`.
- **Teclado:** tudo alcançável com Tab e operável com Enter, Espaço, setas e Esc. Não quebre o comportamento do Radix.
- **Foco visível** com `focus-visible:ring-[3px] focus-visible:ring-ring`.
- **Botão só com ícone** usa `IconButton` (exige `label`, que vira `aria-label` e Tooltip).
- **Alvos de toque** de 44px abaixo de 640px.
- **Movimento:** transições e animações respeitam `prefers-reduced-motion` (no motion, via `RrdlMotion`).

Confira no painel **Accessibility** do Storybook (addon-a11y), nos temas claro e escuro.

## Publicação

Feita por quem mantém o pacote, a partir de `packages/rrdl-styles`, seguindo [SemVer](https://semver.org/lang/pt-BR/):

- `patch` — correções sem mudança de API;
- `minor` — componentes ou props novos, compatíveis;
- `major` — mudança que quebra a API (renomear export, remover prop, trocar token).

```bash
cd packages/rrdl-styles
npm version minor
npm pack --dry-run
npm publish
```
