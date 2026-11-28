import type { StorybookConfig } from "@storybook/react-vite"

const config: StorybookConfig = {
  stories: ["../src/docs/**/*.mdx", "../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y", "@storybook/addon-themes"],
  framework: { name: "@storybook/react-vite", options: {} },
  core: { disableWhatsNewNotifications: true, disableTelemetry: true },
  // Documentação limpa: sem o checklist de onboarding do próprio Storybook.
  features: { sidebarOnboardingChecklist: false },
  // O vite.config.ts do pacote (Tailwind v4 + alias @) é reaproveitado; removemos
  // apenas o gerador de tipos, que não faz sentido no Storybook.
  async viteFinal(cfg) {
    cfg.plugins = (cfg.plugins ?? []).flat().filter((p) => {
      const name = p && typeof p === "object" && "name" in p ? String(p.name) : ""
      return !name.includes("dts") && !name.startsWith("rrdl-")
    })
    return cfg
  },
}

export default config
