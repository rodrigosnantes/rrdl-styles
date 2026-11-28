# Fractal DS

Biblioteca de componentes React do Fractal: **React 19 + shadcn/ui (new-york) + Radix + Tailwind CSS v4**.
É uma tradução fiel do `Styleguide.reference.html` (Proposta 2). Todo valor visual vem de variáveis CSS:
o mesmo componente funciona no tema claro e no escuro trocando só a classe `.dark` no `<html>`.

## Instalação

```bash
npm install fractal-ds
```

Dependências de pares: `react` e `react-dom` **19**. Funciona com qualquer bundler que entenda
ESM e `import` de CSS (Vite, Next.js, webpack, Rsbuild…). Todos os módulos começam com `"use client"`,
então os componentes também podem ser usados no App Router do Next.js.

## Importe o CSS uma vez

Escolha **um** dos dois caminhos.

### A) App sem Tailwind (mais simples)

```ts
// src/main.tsx
import "fractal-ds/fonts.css"   // Geist e Geist Mono
import "fractal-ds/styles.css"  // CSS já compilado: reset, tokens e classes dos componentes
```

`styles.css` inclui o reset (preflight) do Tailwind, que normaliza margens, bordas e fontes da página inteira.

### B) App que já usa Tailwind CSS v4

```css
/* src/index.css do app */
@import "fractal-ds/tailwind.css";
```

Isso já inclui `tailwindcss`, `tw-animate-css`, as fontes e os tokens, e aponta o Tailwind do app para as
classes da biblioteca. O app ganha as mesmas utilitárias (`bg-primary`, `rounded-hero`…) para o próprio código.
Não importe `styles.css` junto. Não existe `tailwind.config.ts`.

| Export | Conteúdo |
|---|---|
| `fractal-ds` | componentes, hooks e tipos |
| `fractal-ds/styles.css` | CSS compilado (caminho A) |
| `fractal-ds/fonts.css` | `@fontsource-variable/geist` + `geist-mono` |
| `fractal-ds/tailwind.css` | entrada Tailwind v4 (caminho B) |
| `fractal-ds/styles/tokens.css` | só os tokens e o `@theme inline` |

## ThemeProvider

```tsx
import { ThemeProvider, Toaster, TooltipProvider } from "fractal-ds"

createRoot(el).render(
  <ThemeProvider defaultTheme="system" storageKey="fractal-theme">
    <TooltipProvider>
      <App />
      <Toaster />
    </TooltipProvider>
  </ThemeProvider>
)
```

- `theme`: `"light" | "dark" | "system"`; a escolha fica no `localStorage`.
- `useTheme()` devolve `{ theme, resolvedTheme, setTheme, toggleTheme }`.
- A classe `.dark` é aplicada no `<html>`; nada é recarregado.

## Uso rápido

```tsx
import { Button, Field, Input, SettingsCard, FieldGrid, toast } from "fractal-ds"

<SettingsCard title="Identificação" description="Como a usina aparece em telas, relatórios e notificações.">
  <FieldGrid>
    <Field label="Nome" required error={erro}>
      <Input value={nome} onChange={(e) => setNome(e.target.value)} />
    </Field>
  </FieldGrid>
</SettingsCard>

<Button onClick={() => toast.success("Alterações salvas", { description: "Dados cadastrais da UHE Pimental." })}>
  Salvar
</Button>
```

Botões só com ícone: use sempre `IconButton` (exige `label`, que vira `aria-label` e Tooltip).

## Componentes

| Grupo | Exportações |
|---|---|
| Ações | `Button` (primary, secondary, ghost, inverse, destructive, destructive-soft, pae, dashed · sm/md/lg/icon/icon-sm/icon-lg · `loading`), `IconButton`, `Kbd` |
| Etiquetas | `Badge` (neutral, brand, success, warning, destructive, outline, mono · `dot` · `onRemove`), `FilterChip`, `Segmented` / `SegmentedItem` |
| Campos | `Input` (`mono`, `leading`, `trailing`), `Textarea` (`showCount`, `autoResize`), `Label`, `Field`, `FieldGrid`, `FieldDescription`, `FieldError`, `NativeSelect`, `Select*`, `Combobox` e `MultiCombobox` (autocomplete com busca, grupos, carregando e chips) |
| Escolhas | `Checkbox` (aceita `"indeterminate"`), `RadioGroup` / `RadioGroupItem`, `Switch`, `OptionRow` |
| Overlays | `Tooltip*`, `Popover*`, `FilterPopover`, `HoverCard*`, `DropdownMenu*` (com submenu e radio), `ContextMenu*`, `Dialog*`, `AlertDialog*`, `Sheet*` (4 lados, `SheetHeader` / `SheetBody` / `SheetFooter`) |
| Navegação e busca | `Command*` + `CommandDialog` (paleta ⌘K) + `useCommandShortcut`, `NavigationMenu*` + `NavigationMenuCardLink` |
| Feedback | `Alert` (info, success, warning, destructive), `Banner`, `Toaster` + `toast`, `ToastCard`, `SaveBar`, `Progress` (determinado/indeterminado, 4 cores), `Spinner` (sm–xl), `Skeleton` |
| Estrutura | `Card*`, `CardGrid`, `SettingsCard`, `StatTile`, `ListItem`, `EmptyState`, `Avatar`, `AvatarGroup`, `Tabs*` (underline, pills, vertical), `Accordion*`, `Table*`, `DataTable`, `ScrollArea`, `Separator` (com `label`) |
| Datas | `Calendar`, `DatePicker`, `DateRangePicker` (pt-BR, domingo primeiro, `dd/mm/aaaa`) |
| Tipografia | `Text` (display, h1, h2, h3, body, small, caption, overline, mono) |
| Padrões | `ThemeProvider`, `AppShell`, `AppSidebar`, `Topbar`, `PlantHero`, `SectionNav`, `PlantSetupGeneral`, `PlantSetupScreen`, `Sidebar*` |

## Tokens

Use as classes do Tailwind ligadas aos tokens (`bg-primary`, `text-muted-foreground`, `border-border-strong`…).
Nunca use hexadecimal dentro de componentes: o ESLint do pacote bloqueia.

| Token (`--…`) | Classe | Claro | Escuro | Uso |
|---|---|---|---|---|
| background | `bg-background` | #F4F4F5 | #09090B | fundo da aplicação |
| card | `bg-card` | #FFFFFF | #111113 | cards, sidebar, header da usina |
| surface-2 | `bg-surface-2` | #FAFAFA | #18181B | campos, tiles, cabeçalho de tabela |
| muted | `bg-muted` | #F4F4F5 | #1C1C1F | chips neutros, hover, trilho do segmentado |
| foreground | `text-foreground` | #09090B | #FAFAFA | texto 1 |
| foreground-2 | `text-foreground-2` | #3F3F46 | #D4D4D8 | rótulos, corpo secundário |
| muted-foreground | `text-muted-foreground` | #5F5F67 | #A1A1AA | descrições, overline |
| icon | `text-icon` | #71717A | #8B8B93 | ícones |
| border | `border-border` | #E4E4E7 | #27272A | bordas |
| border-strong | `border-border-strong` | #D4D4D8 | #3F3F46 | hover de input, tracejados, switch |
| primary | `bg-primary` | #3C69FB | #3C69FB | botões e indicadores |
| primary-hover | `bg-primary-hover` | #2F58E0 | #4C77FF | hover do primário |
| brand-link | `text-brand-link` | #2F58E0 | #5B82FF | links, ícones ativos (≥ 5,1:1 em todas as superfícies claras) |
| brand-text | `text-brand-text` | #2A4FD6 | #8DA6FF | texto sobre brand-tint |
| brand-tint | `bg-brand-tint` | #EBF0FF | #16224A | chip UHE, opção selecionada |
| brand-tint-2 | `bg-brand-tint-2` | #F5F7FF | #101833 | destaque, alert info, linha selecionada |
| brand-border | `border-brand-border` | #D3DEFF | #253C8F | borda de destaque |
| inverse | `bg-inverse` | #09090B | #FAFAFA | SaveBar, botão inverse |
| success / -bg / -border / -dot | `text-success`… | #047857 / #ECFDF5 / #A7F3D0 / #10B981 | #34D399 / #052E1F / #065F46 / #10B981 | status |
| warning / -bg / -border / -dot | `text-warning`… | #92400E / #FFFBEB / #FDE68A / #F59E0B | #FBBF24 / #2A1E05 / #78350F / #F59E0B | status |
| destructive / -bg / -border / -solid | `text-destructive`… | #B91C1C / #FEF2F2 / #FECACA / #DC2626 | #F87171 / #2A1215 / #7F1D1D / #DC2626 | erro |
| pae / pae-hover | `bg-pae` | #C2410C / #9A3412 | igual | Plano de Ação de Emergência |
| tooltip | `bg-tooltip` | #09090B | #27272A | tooltip |
| backdrop | `bg-backdrop` | rgba(9,9,11,.45) | rgba(0,0,0,.65) | overlay |
| ring | `ring-ring` | rgba(60,105,251,.22) | rgba(60,105,251,.45) | foco (3px) |

Raios: `rounded-sm` 8 · `rounded-md` 10 · `rounded-lg` 12 · `rounded-xl` 14 · `rounded-2xl` 16 · `rounded-3xl` 18 · `rounded-hero` 20.
Sombras: `shadow-xs` (ativos de segmentado/tabs) e `shadow-lg` (só elementos flutuantes).
Alturas: 32 (sm) · 40 (md) · 44 (inputs e toque no mobile) · 48 (lg). Breakpoints: 640 e 1024.

## Desenvolvimento

```bash
npm install
npm run storybook -w fractal-ds   # http://localhost:6006 (tema e viewports 390/1024/1440 na toolbar)
npm run test -w fractal-ds        # Vitest + Testing Library + axe-core
npm run typecheck -w fractal-ds
npm run lint -w fractal-ds
npm run build -w fractal-ds       # dist/: ESM + .d.ts + styles.css + styles/*.css
```

## Publicar no npm

```bash
cd packages/fractal-ds
npm version patch            # ou minor / major
npm pack --dry-run           # confira a lista de arquivos (só dist/ e README)
npm login
npm publish                  # roda typecheck, lint, testes e build antes (prepublishOnly)
```
