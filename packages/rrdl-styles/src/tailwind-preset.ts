/**
 * Preset do Tailwind CSS **v3** do rrdl-styles.
 *
 * Para apps (ex.: microfrontends single-spa) que já têm o próprio Tailwind v3
 * instalado. Dá às classes do app os mesmos nomes e valores do design system
 * (`bg-primary`, `text-brand-link`, `rounded-3xl`, `shadow-xs`...), então app e
 * biblioteca nunca divergem de cor, raio, fonte ou sombra.
 *
 * ```js
 * // tailwind.config.js
 * import rrdlPreset from "rrdl-styles/tailwind-preset"
 *
 * export default {
 *   presets: [rrdlPreset],
 *   content: ["./src/**\/*.{js,ts,jsx,tsx}"],
 * }
 * ```
 *
 * ```ts
 * // entrada do app, uma vez
 * import "rrdl-styles/tokens.css"
 * ```
 *
 * O preset só referencia variáveis CSS (`var(--rrdl-primary)`); os valores — e a
 * troca claro/escuro pela classe `.dark` — vivem em `rrdl-styles/tokens.css`.
 * Por isso uma mudança de cor na biblioteca chega ao app sem mexer na config.
 *
 * Apps com Tailwind **v4** não usam este arquivo: importam
 * `rrdl-styles/theme.css` (veja o guia de instalação).
 *
 * Os nomes abaixo espelham o bloco `@theme inline` de `src/styles/tokens.css`;
 * `src/test/tailwind-preset.test.ts` falha se os dois se desencontrarem.
 */

/** Tipo mínimo de um preset v3, sem depender do pacote `tailwindcss` instalado. */
export interface TailwindPreset {
  darkMode: ["variant", string]
  theme: { extend: Record<string, unknown> }
  plugins: TailwindPlugin[]
}

interface PluginApi {
  addBase: (styles: Record<string, unknown>) => void
  addUtilities: (styles: Record<string, unknown>) => void
}

/** Formato de plugin aceito pelo Tailwind v3 (o mesmo que `plugin()` devolve). */
export interface TailwindPlugin {
  handler: (api: PluginApi) => void
}

/** Tokens de cor, na mesma ordem do `@theme inline`. Cada um vira `--<nome>`. */
export const colorTokens = [
  "background",
  "foreground",
  "foreground-2",
  "card",
  "card-foreground",
  "popover",
  "popover-foreground",
  "surface-2",
  "muted",
  "muted-foreground",
  "accent",
  "accent-foreground",
  "icon",
  "border",
  "border-strong",
  "input",
  "ring",
  "ring-destructive",
  "primary",
  "primary-foreground",
  "primary-hover",
  "secondary",
  "secondary-foreground",
  "brand-link",
  "brand-text",
  "brand-tint",
  "brand-tint-2",
  "brand-border",
  "inverse",
  "inverse-foreground",
  "inverse-muted",
  "inverse-hover",
  "success",
  "success-bg",
  "success-border",
  "success-dot",
  "warning",
  "warning-bg",
  "warning-border",
  "warning-dot",
  "destructive",
  "destructive-foreground",
  "destructive-bg",
  "destructive-border",
  "destructive-solid",
  "destructive-solid-hover",
  "pae",
  "pae-hover",
  "tooltip",
  "tooltip-foreground",
  "backdrop",
  "savebar-dot",
  "contour",
  "sidebar",
  "sidebar-foreground",
  "sidebar-primary",
  "sidebar-primary-foreground",
  "sidebar-accent",
  "sidebar-accent-foreground",
  "sidebar-border",
  "sidebar-ring",
] as const

export type ColorToken = (typeof colorTokens)[number]

type ColorValue = (opts: { opacityValue?: string }) => string

/**
 * Cor que aceita o modificador de opacidade do Tailwind (`bg-primary/50`).
 * Os tokens são hex/rgba, não canais HSL, então a opacidade é aplicada com
 * `color-mix` — o mesmo que o Tailwind v4 faz dentro da biblioteca.
 */
function cssVarColor(name: string): ColorValue {
  return ({ opacityValue }) =>
    opacityValue === undefined || opacityValue === "1"
      ? `var(--rrdl-${name})`
      : `color-mix(in srgb, var(--rrdl-${name}) calc(${opacityValue} * 100%), transparent)`
}

const colors = Object.fromEntries(colorTokens.map((name) => [name, cssVarColor(name)])) as Record<
  ColorToken,
  ColorValue
>

/** Raios do design system (px), iguais ao `@theme inline`. */
export const radii = {
  sm: "8px",
  md: "10px",
  lg: "12px",
  xl: "14px",
  "2xl": "16px",
  "3xl": "18px",
  hero: "20px",
} as const

export const fontFamily = {
  sans: ['"Geist Variable"', '"Geist"', '"Inter"', "system-ui", "sans-serif"],
  mono: ['"Geist Mono Variable"', '"Geist Mono"', "ui-monospace", "monospace"],
}

/**
 * Estilos de base da biblioteca (fundo e texto do body, fonte, anel de foco,
 * cor de links). Ficam fora do preset padrão para não mudar a página inteira
 * de um app existente sem querer; adicione em `plugins` quando o app adotar o
 * design system por completo.
 */
export const rrdlBase: TailwindPlugin = {
  handler: ({ addBase }) => {
    addBase({
      body: {
        backgroundColor: "var(--rrdl-background)",
        color: "var(--rrdl-foreground)",
        fontFamily: fontFamily.sans.join(", "),
        fontSize: "14px",
        lineHeight: "1.5",
        "-webkit-font-smoothing": "antialiased",
        "-moz-osx-font-smoothing": "grayscale",
      },
      ":focus-visible": { outline: "2px solid var(--rrdl-primary)", outlineOffset: "2px" },
      a: { color: "var(--rrdl-brand-link)" },
      "a:hover": { color: "var(--rrdl-brand-text)" },
    })
  },
}

/** Utilitários próprios da biblioteca que o Tailwind não tem. */
const rrdlUtilities: TailwindPlugin = {
  handler: ({ addUtilities }) => {
    addUtilities({
      ".scrollbar-none": { "scrollbar-width": "none" },
      ".scrollbar-none::-webkit-scrollbar": { display: "none" },
    })
  },
}

/** Seletor do tema escuro, o mesmo do `@custom-variant dark` de tokens.css. */
export const darkSelector = '&:is(.dark *, [data-rrdl-theme="dark"] *)'

const rrdlPreset: TailwindPreset = {
  // Igual à biblioteca: `.dark` em um ancestral ou `data-rrdl-theme="dark"` (normalmente
  // no <html>). Estratégia "variant": Tailwind ≥ 3.4.1.
  darkMode: ["variant", darkSelector],
  theme: {
    extend: {
      colors,
      // Cor padrão de `border` e da borda do preflight (`* { border-color }`).
      borderColor: { DEFAULT: "var(--rrdl-border)" },
      borderRadius: radii,
      fontFamily,
      boxShadow: {
        xs: "var(--rrdl-shadow-xs)",
        lg: "var(--rrdl-shadow-lg)",
        thumb: "var(--rrdl-shadow-thumb)",
      },
      keyframes: {
        "rrdl-spin": { to: { transform: "rotate(360deg)" } },
        "rrdl-indeterminate": { from: { left: "-35%" }, to: { left: "100%" } },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "rrdl-spin": "rrdl-spin .8s linear infinite",
        "rrdl-indeterminate": "rrdl-indeterminate 1.4s ease-in-out infinite",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [rrdlUtilities],
}

export default rrdlPreset
