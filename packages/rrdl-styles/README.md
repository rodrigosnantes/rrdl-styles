# rrdl-styles

Design system e biblioteca de componentes React — React 19, Radix UI, shadcn/ui e Tailwind CSS v4.

Todo valor visual vem de variáveis CSS: cada componente funciona no tema claro e no escuro trocando só a classe `.dark` no `<html>`, sem recarregar a página.

- 38 componentes e 4 padrões de tela, com tipos TypeScript
- Acessível por padrão (WCAG AA, teclado, foco visível, `prefers-reduced-motion`)
- Funciona **com ou sem Tailwind** no seu app
- Pronto para o App Router do Next.js (`"use client"` em todos os módulos)

## Sumário

- [Requisitos](#requisitos)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Uso](#uso)
- [Componentes](#componentes)
- [Tema](#tema)
- [Acessibilidade](#acessibilidade)
- [Tokens](#tokens)
- [Contribuindo](#contribuindo)

## Requisitos

- `react` e `react-dom` **18.2** ou **19**
- [`motion`](https://motion.dev) **14** (peerDependency — as animações dos componentes)
- Um bundler que entenda ESM e `import` de CSS (Vite, Next.js, webpack, Rsbuild…)

## Instalação

```bash
npm install rrdl-styles motion
```

### Animações

Os componentes animam com o [motion](https://motion.dev): Dialog, AlertDialog e Sheet
(entrada e saída), Popover, DropdownMenu, ContextMenu, Tooltip e HoverCard (saem do
gatilho), o indicador das Tabs e do Segmented (desliza entre as opções), o Switch
(mola) e a SaveBar (sobe e desce). O `motion` é **peerDependency**: o app instala uma
vez e todos os microfrontends usam a mesma cópia. A preferência do sistema por menos
movimento (`prefers-reduced-motion`) é respeitada: só a opacidade anima.

## Configuração

### 1. Importe o CSS uma vez

Escolha **um** dos caminhos:

**A) App sem Tailwind** — o mais simples:

```ts
// src/main.tsx
import "rrdl-styles/fonts.css"   // Geist e Geist Mono
import "rrdl-styles/styles.css"  // CSS compilado: reset, tokens e classes dos componentes
```

> `styles.css` inclui o reset (preflight) do Tailwind, que normaliza margens, bordas e fontes da página toda.

**B) App que já usa Tailwind CSS v4:**

```css
/* src/index.css */
@import "rrdl-styles/tailwind.css";
```

Já inclui `tailwindcss`, `tw-animate-css`, as fontes e os tokens, e faz o Tailwind do app gerar as classes da biblioteca. Seu código ganha as mesmas utilitárias (`bg-primary`, `rounded-hero`…). Não importe `styles.css` junto, e não é preciso `tailwind.config`.

| Export | Conteúdo |
|---|---|
| `rrdl-styles` | componentes, hooks e tipos |
| `rrdl-styles/styles.css` | CSS compilado (caminho A) |
| `rrdl-styles/fonts.css` | fontes Geist e Geist Mono |
| `rrdl-styles/tailwind.css` | entrada para Tailwind v4 (caminho B) |
| `rrdl-styles/theme.css` | só os tokens e o `@theme inline` (Tailwind v4) |
| `rrdl-styles/tailwind-preset` | preset para Tailwind v3 (caminho C) |
| `rrdl-styles/tokens.css` | só as variáveis CSS, para usar com o preset |

**C) App que já usa Tailwind CSS v3** (ex.: microfrontends):

```js
// tailwind.config.js
import rrdlPreset from "rrdl-styles/tailwind-preset"

module.exports = {
  presets: [rrdlPreset],
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
}
```

```ts
// raiz do app, uma vez
import "rrdl-styles/tokens.css" // só as variáveis (:root e .dark)
```

O preset dá ao app as mesmas classes da biblioteca (`bg-primary`, `text-brand-link`, `rounded-3xl`, `shadow-xs`…), todas apontando para as variáveis de `tokens.css`, então app e biblioteca não divergem. O plugin opcional `rrdlBase` aplica também os estilos de base (fundo, fonte, foco, links). Requer Tailwind ≥ 3.4.1.

### 2. Adicione os providers

```tsx
import { createRoot } from "react-dom/client"
import { ThemeProvider, Toaster, TooltipProvider } from "rrdl-styles"

createRoot(document.getElementById("root")!).render(
  <ThemeProvider defaultTheme="system">
    <TooltipProvider>
      <App />
      <Toaster />
    </TooltipProvider>
  </ThemeProvider>
)
```

- `ThemeProvider` aplica `.dark` no `<html>` e lembra a escolha.
- `TooltipProvider` define o atraso dos tooltips (300ms).
- `Toaster` é a área dos toasts (canto inferior direito).

### Next.js (App Router)

Os componentes já vêm marcados com `"use client"`. Importe o CSS no `app/layout.tsx` e coloque os providers num componente cliente:

```tsx
// app/providers.tsx
"use client"
import { ThemeProvider, Toaster, TooltipProvider } from "rrdl-styles"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider defaultTheme="system">
      <TooltipProvider>
        {children}
        <Toaster />
      </TooltipProvider>
    </ThemeProvider>
  )
}
```

Use `<html lang="pt-BR" suppressHydrationWarning>` no layout, porque a classe do tema é aplicada no cliente.

## Uso

```tsx
import { Button, Field, FieldGrid, Input, SettingsCard, toast } from "rrdl-styles"

function Identificacao() {
  const [nome, setNome] = React.useState("UHE PIMENTAL")
  const erro = nome.trim() ? undefined : "Informe o nome da usina."

  return (
    <SettingsCard title="Identificação" description="Como a usina aparece em telas, relatórios e notificações.">
      <FieldGrid>
        <Field label="Nome" required error={erro}>
          <Input value={nome} onChange={(e) => setNome(e.target.value)} />
        </Field>
      </FieldGrid>
      <Button onClick={() => toast.success("Alterações salvas")}>Salvar</Button>
    </SettingsCard>
  )
}
```

`Field` liga rótulo, ajuda e erro ao controle (`id`, `aria-describedby`, `aria-invalid`). Para controles compostos (Select, Combobox, DatePicker), passe uma função:

```tsx
<Field label="Fuso horário" error={erro}>
  {(props) => <Combobox {...props} options={fusos} value={fuso} onValueChange={setFuso} />}
</Field>
```

## Componentes

Os grupos são os mesmos do Storybook.

| Grupo | Componentes |
|---|---|
| **Actions** | `Button` (primary, secondary, ghost, inverse, destructive, destructive-soft, pae, dashed · tamanhos sm/md/lg e ícone · `loading`), `IconButton` |
| **Form** | `Field`, `FieldGrid`, `Label`, `Input` (`mono`, `leading`, `trailing`), `Textarea` (`showCount`, `autoResize`), `Select`, `NativeSelect`, `Combobox` e `MultiCombobox` (autocomplete), `Checkbox`, `RadioGroup`, `Switch`, `OptionRow`, `Segmented`, `FilterChip`, `DatePicker`, `DateRangePicker`, `Calendar` |
| **Data display** | `Badge`, `Avatar`, `AvatarGroup`, `Card`, `SettingsCard`, `StatTile`, `ListItem`, `EmptyState`, `Table`, `DataTable`, `Kbd`, `Text` |
| **Feedback** | `Alert`, `Banner`, `toast` + `Toaster`, `SaveBar`, `Progress`, `Spinner`, `Skeleton` |
| **Overlay** | `Dialog`, `AlertDialog`, `Sheet`, `Popover`, `FilterPopover`, `HoverCard`, `Tooltip`, `DropdownMenu`, `ContextMenu` |
| **Navigation** | `Tabs` (underline, pills, vertical), `NavigationMenu`, `Command` + `CommandDialog` (paleta ⌘K) |
| **Layout** | `Accordion`, `ScrollArea`, `Separator` |
| **Patterns** | `ThemeProvider`, `AppShell`, `AppSidebar`, `Topbar`, `Sidebar`, `PlantHero`, `SectionNav`, `PlantSetupScreen` |

Hooks: `useTheme`, `useMediaQuery`, `useIsMobile`, `useSidebar`, `useCommandShortcut`. Utilitário: `cn()`.

## Tema

```tsx
import { useTheme } from "rrdl-styles"

const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme()
setTheme("dark") // "light" | "dark" | "system"
```

A escolha fica no `localStorage` (chave `rrdl-theme`, configurável em `storageKey`). Com `"system"`, segue o `prefers-color-scheme` do sistema e acompanha as mudanças.

## Acessibilidade

- Contraste **WCAG AA** em todos os componentes, nos temas claro e escuro
- Navegação completa por **teclado** (Tab, setas, Enter, Espaço, Esc), herdada do Radix
- **Foco visível** com anel de 3px
- Botões só com ícone usam `IconButton`, que exige `label` (vira `aria-label` e Tooltip)
- Alvos de toque de **44px** abaixo de 640px
- Animações e transições respeitam **`prefers-reduced-motion`**

## Tokens

Use as classes ligadas aos tokens (`bg-primary`, `text-muted-foreground`, `border-border-strong`…). Os valores mudam sozinhos entre os temas.

| Token (`--…`) | Classe | Claro | Escuro | Uso |
|---|---|---|---|---|
| background | `bg-background` | #F4F4F5 | #09090B | fundo da aplicação |
| card | `bg-card` | #FFFFFF | #111113 | cards, sidebar, header da usina |
| surface-2 | `bg-surface-2` | #FAFAFA | #18181B | campos, tiles, cabeçalho de tabela |
| muted | `bg-muted` | #F4F4F5 | #1C1C1F | chips neutros, hover, trilho do segmentado |
| foreground | `text-foreground` | #09090B | #FAFAFA | texto principal |
| foreground-2 | `text-foreground-2` | #3F3F46 | #D4D4D8 | rótulos, corpo secundário |
| muted-foreground | `text-muted-foreground` | #5F5F67 | #A1A1AA | descrições, overline |
| icon | `text-icon` | #71717A | #8B8B93 | ícones |
| border | `border-border` | #E4E4E7 | #27272A | bordas |
| border-strong | `border-border-strong` | #D4D4D8 | #3F3F46 | hover de input, tracejados, switch |
| primary | `bg-primary` | #3C69FB | #3C69FB | botões e indicadores |
| primary-hover | `bg-primary-hover` | #2F58E0 | #4C77FF | hover do primário |
| brand-link | `text-brand-link` | #2F58E0 | #5B82FF | links e ícones ativos |
| brand-text | `text-brand-text` | #2A4FD6 | #8DA6FF | texto sobre `brand-tint` |
| brand-tint | `bg-brand-tint` | #EBF0FF | #16224A | chip UHE, opção selecionada |
| brand-tint-2 | `bg-brand-tint-2` | #F5F7FF | #101833 | destaque, alert info, linha selecionada |
| brand-border | `border-brand-border` | #D3DEFF | #253C8F | borda de destaque |
| inverse | `bg-inverse` | #09090B | #FAFAFA | SaveBar, botão inverse |
| success · -bg · -border · -dot | `text-success`… | #047857 · #ECFDF5 · #A7F3D0 · #10B981 | #34D399 · #052E1F · #065F46 · #10B981 | status |
| warning · -bg · -border · -dot | `text-warning`… | #92400E · #FFFBEB · #FDE68A · #F59E0B | #FBBF24 · #2A1E05 · #78350F · #F59E0B | status |
| destructive · -bg · -border · -solid | `text-destructive`… | #B91C1C · #FEF2F2 · #FECACA · #DC2626 | #F87171 · #2A1215 · #7F1D1D · #DC2626 | erro |
| pae · pae-hover | `bg-pae` | #C2410C · #9A3412 | igual | Plano de Ação de Emergência |
| tooltip | `bg-tooltip` | #09090B | #27272A | tooltip |
| backdrop | `bg-backdrop` | rgba(9,9,11,.45) | rgba(0,0,0,.65) | overlay de dialogs |
| ring | `ring-ring` | rgba(60,105,251,.22) | rgba(60,105,251,.45) | anel de foco |

| Escala | Valores |
|---|---|
| Raios | `rounded-sm` 8 · `rounded-md` 10 · `rounded-lg` 12 · `rounded-xl` 14 · `rounded-2xl` 16 · `rounded-3xl` 18 · `rounded-hero` 20 |
| Sombras | `shadow-xs` (itens ativos de segmentado e tabs) · `shadow-lg` (só elementos flutuantes) |
| Alturas de controle | 32 (sm) · 40 (md) · 44 (inputs e toque no mobile) · 48 (lg) |
| Breakpoints | 640px (mobile) · 1024px (sidebar vira gaveta) |
| Fontes | Geist (interface) · Geist Mono (coordenadas, códigos, valores técnicos) |

## Contribuindo

Código-fonte, Storybook e guia de contribuição em [github.com/rodrigosnantes/rrdl-styles](https://github.com/rodrigosnantes/rrdl-styles).
