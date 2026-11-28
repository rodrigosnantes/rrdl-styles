import type { Preview } from "@storybook/react-vite"
import { withThemeByClassName } from "@storybook/addon-themes"

import "../src/styles/globals.css"
import { Toaster } from "../src/components/ui/sonner"
import { TooltipProvider } from "../src/components/ui/tooltip"
import { ThemedDocsContainer } from "./docs-container"
import { lightTheme } from "./theme"

const preview: Preview = {
  // Cada componente ganha uma página de documentação (descrição, exemplos e props).
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    controls: { expanded: true },
    docs: {
      container: ThemedDocsContainer,
      theme: lightTheme,
      toc: { headingSelector: "h2, h3", title: "Nesta página", disable: false },
    },
    backgrounds: { disable: true },
    a11y: { test: "error" },
    viewport: {
      options: {
        mobile390: { name: "390 (mobile)", styles: { width: "390px", height: "844px" }, type: "mobile" },
        tablet1024: { name: "1024 (tablet)", styles: { width: "1024px", height: "768px" }, type: "tablet" },
        desktop1440: { name: "1440 (desktop)", styles: { width: "1440px", height: "900px" }, type: "desktop" },
      },
    },
    options: {
      storySort: {
        order: [
          "Desenvolvimento", ["Sobre este Storybook", "Contribuindo"],
          "Foundations", ["Cores", "Tipografia", "Raios, espaçamento e sombras"],
          "Actions",
          "Form", ["Field", "Input", "Textarea", "Select", "Combobox", "Checkbox", "Radio Group", "Switch", "Segmented", "Filter Chip", "Date Picker", "Calendar"],
          "Data display",
          "Feedback",
          "Overlay", ["Dialog", "Alert Dialog", "Sheet", "Popover", "Hover Card", "Tooltip", "Dropdown Menu", "Context Menu"],
          "Navigation", ["Tabs", "Navigation Menu", "Command"],
          "Layout",
          "Patterns", ["Setup da usina", "App Shell", "Plant Hero", "Section Nav"],
        ],
      },
    },
  },
  decorators: [
    // Nas páginas de docs, o TooltipProvider e o Toaster vêm do ThemedDocsContainer (um só por página).
    (Story, context) =>
      context.viewMode === "docs" ? (
        <Story />
      ) : (
        <TooltipProvider>
          <Story />
          <Toaster />
        </TooltipProvider>
      ),
    // A classe .dark vai no <html>, exatamente como no app.
    withThemeByClassName({
      themes: { claro: "", escuro: "dark" },
      defaultTheme: "claro",
      parentSelector: "html",
    }),
  ],
}

export default preview
