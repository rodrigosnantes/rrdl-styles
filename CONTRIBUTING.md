# Contribuindo com o Fractal DS

Obrigado por contribuir. Este guia explica como o projeto está organizado e o que um componente precisa ter para entrar na biblioteca.

## Princípios

O Fractal DS é a tradução de um design já definido, não um trabalho criativo:

1. **Não invente valores.** Cores, raios, tamanhos, sombras e espaçamentos vêm só dos tokens em [`src/styles/tokens.css`](packages/fractal-ds/src/styles/tokens.css). Se faltar um token, discuta antes de criar.
2. **Bordas de 1px em vez de sombras.** Sombra (`shadow-lg`) só em elementos flutuantes: menus, popovers, dialogs, toasts.
3. **Um único azul de destaque.** Verde, âmbar e vermelho são só para status.
4. **Sem gradientes, sem emojis, ícones de traço** (`lucide-react`, `strokeWidth` 1.75).
5. **Rótulo sempre visível acima do campo**; ajuda e erro abaixo.

## Fluxo de trabalho

```bash
nvm use            # Node 22.12+
npm install
npm run dev        # Storybook em http://localhost:6006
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

Coloque em `packages/fractal-ds/src/components/ui/<nome>.tsx` (ou em `patterns/` se for uma composição de tela).

- **Base shadcn/Radix.** Se existir no shadcn, gere com `npx shadcn@latest add <nome>` a partir de `packages/fractal-ds` e **reescreva as classes** para os tokens. Confira o `package.json` depois: o CLI às vezes adiciona dependências erradas ou atualiza o `react-day-picker` para a v10 (a biblioteca usa a v9).
- **Variantes com `cva`** e classes combinadas com `cn()` (`@/lib/utils`).
- **Só classes ligadas a tokens.** `bg-primary`, `text-muted-foreground`, `rounded-xl`… Hexadecimal dentro de componente quebra o lint.
- **Reaproveite as peças compartilhadas:** `inputBaseClasses` (campos e gatilhos), `menu-styles.ts` (itens de menu), `overlayClasses` / `dialogContentClasses` (overlays).
- **Comente a referência** quando o valor vier do styleguide (`/** Referência: .btn-sm */`) e explique desvios intencionais.

### 2. Exportar

Adicione `export * from "./components/ui/<nome>"` em [`src/index.ts`](packages/fractal-ds/src/index.ts).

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

Cada página deve mostrar todas as variantes, os tamanhos e os estados (padrão, hover, foco, desabilitado, erro, carregando), e de preferência uma story `Playground` com `args`. Se o grupo ganhar uma página nova, ajuste a ordem em [`.storybook/preview.tsx`](packages/fractal-ds/.storybook/preview.tsx).

### 4. Teste

Em `src/test/`, cubra pelo menos:

- renderização de cada variante;
- interação de teclado (abrir, navegar com setas, Enter, Esc) quando houver;
- ligação com o `Field`: rótulo, `aria-describedby` e `aria-invalid`.

## Acessibilidade (critério de aceite)

- **Contraste AA** (4,5:1 para texto) nos **dois temas**. Texto azul usa `brand-link` / `brand-text`, nunca `primary`.
- **Teclado:** tudo alcançável com Tab e operável com Enter, Espaço, setas e Esc. Não quebre o comportamento do Radix.
- **Foco visível** com `focus-visible:ring-[3px] focus-visible:ring-ring`.
- **Botão só com ícone** usa `IconButton` (exige `label`, que vira `aria-label` e Tooltip).
- **Alvos de toque** de 44px abaixo de 640px.
- **Movimento:** transições e animações respeitam `prefers-reduced-motion`.

Confira no painel **Accessibility** do Storybook (addon-a11y), nos temas claro e escuro.

## Publicação

Feita por quem mantém o pacote, a partir de `packages/fractal-ds`, seguindo [SemVer](https://semver.org/lang/pt-BR/):

- `patch` — correções sem mudança de API;
- `minor` — componentes ou props novos, compatíveis;
- `major` — mudança que quebra a API (renomear export, remover prop, trocar token).

```bash
cd packages/fractal-ds
npm version minor
npm pack --dry-run
npm publish
```
