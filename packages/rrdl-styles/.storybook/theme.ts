import { create } from "storybook/theming"

/**
 * Temas do Storybook (manager e páginas de documentação) com a marca do
 * rrdl-styles. Os valores repetem os tokens de `src/styles/variables.css` porque o
 * tema do Storybook não lê variáveis CSS.
 */
const fontBase = '"Geist Variable", "Geist", "Inter", system-ui, sans-serif'
const fontCode = '"Geist Mono Variable", "Geist Mono", ui-monospace, monospace'

const brand = {
  brandTitle: "rrdl-styles",
  brandUrl: "https://github.com/rodrigosnantes/rrdl-styles",
  brandTarget: "_blank",
  fontBase,
  fontCode,
  appBorderRadius: 12,
  inputBorderRadius: 10,
}

export const lightTheme = create({
  base: "light",
  ...brand,
  // Usado como cor de texto (links, sumário) e como fundo do item ativo do menu:
  // brand-link do tema claro passa AA nos dois casos (5,8:1).
  colorPrimary: "#2F58E0",
  colorSecondary: "#2F58E0",
  appBg: "#FAFAFA",
  appContentBg: "#FFFFFF",
  appPreviewBg: "#F4F4F5",
  appBorderColor: "#E4E4E7",
  textColor: "#09090B",
  textMutedColor: "#5F5F67",
  textInverseColor: "#FFFFFF",
  barBg: "#FFFFFF",
  barTextColor: "#5F5F67",
  barSelectedColor: "#2F58E0",
  barHoverColor: "#2F58E0",
  inputBg: "#FFFFFF",
  inputBorder: "#E4E4E7",
  inputTextColor: "#09090B",
})

export const darkTheme = create({
  base: "dark",
  ...brand,
  // brand-link do tema escuro: #3C69FB sobre #09090B fica em 4,36:1 (abaixo de AA).
  colorPrimary: "#5B82FF",
  colorSecondary: "#5B82FF",
  appBg: "#111113",
  appContentBg: "#09090B",
  appPreviewBg: "#09090B",
  appBorderColor: "#27272A",
  textColor: "#FAFAFA",
  textMutedColor: "#A1A1AA",
  textInverseColor: "#09090B",
  barBg: "#111113",
  barTextColor: "#A1A1AA",
  barSelectedColor: "#5B82FF",
  barHoverColor: "#5B82FF",
  inputBg: "#18181B",
  inputBorder: "#27272A",
  inputTextColor: "#FAFAFA",
})
