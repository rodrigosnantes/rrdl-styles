import type { ComponentType } from "react"

export interface DocPage {
  /** Caminho sem barra inicial, igual ao arquivo em src/pages (ex.: "componentes/button"). */
  slug: string
  title: string
  description: string
  /** Palavras extras para a busca. */
  keywords?: string[]
  /** Selo ao lado do nome no menu (ex.: "Novo"). */
  badge?: string
}

export interface NavSection {
  title: string
  pages: DocPage[]
}

const guide = (slug: string, title: string, description: string, keywords?: string[]): DocPage => ({
  slug: `guia/${slug}`,
  title,
  description,
  keywords,
})

const comp = (slug: string, title: string, description: string, keywords?: string[]): DocPage => ({
  slug: `componentes/${slug}`,
  title,
  description,
  keywords,
})

/** Ordem e conteúdo do menu lateral. Cada página corresponde a src/pages/<slug>.mdx. */
export const navigation: NavSection[] = [
  {
    title: "Começando",
    pages: [
      guide("introducao", "Introdução", "O que é o rrdl-styles, princípios e o que vem na caixa."),
      guide("instalacao", "Instalação", "Instale o pacote e importe o CSS — com ou sem Tailwind.", ["npm", "install", "tailwind"]),
      guide("configuracao", "Configuração", "Providers de tema, tooltip e toast; estrutura recomendada do app.", ["provider", "setup"]),
      guide("nextjs", "Next.js", "Uso no App Router: providers como Client Component e CSS no layout.", ["app router", "ssr", "use client"]),
      guide("tailwind-v3", "Tailwind v3 e microfrontends", "Preset do Tailwind v3 para apps que já têm o próprio Tailwind.", ["preset", "mfe", "single-spa", "tailwind.config"]),
    ],
  },
  {
    title: "Fundamentos",
    pages: [
      guide("tema", "Tema claro e escuro", "Como o tema funciona, useTheme e preferência do sistema.", ["dark", "dark mode", "useTheme"]),
      guide("tokens", "Tokens", "Cores, raios, sombras, tipografia e espaçamento — com as classes do Tailwind.", ["cores", "design tokens", "variáveis"]),
      guide("animacoes", "Animações", "O que anima, movimento reduzido e testes com o motion.", ["motion", "animação", "reduced motion", "transição"]),
      guide("acessibilidade", "Acessibilidade", "O que a biblioteca garante e como manter o seu app acessível.", ["a11y", "wcag", "teclado"]),
      guide("formularios", "Formulários", "Rótulo, ajuda, erro e validação com o Field.", ["form", "validação", "erro"]),
    ],
  },
  {
    title: "Ações",
    pages: [
      comp("button", "Button", "Botões para ações, com variantes, tamanhos, ícone e carregando.", ["botão", "icon button"]),
      comp("kbd", "Kbd", "Atalhos de teclado em texto.", ["atalho", "teclado"]),
    ],
  },
  {
    title: "Formulários",
    pages: [
      comp("field", "Field", "Liga rótulo, ajuda e erro a qualquer controle.", ["label", "rótulo", "erro"]),
      comp("input", "Input", "Campo de texto com ícone, sufixo e versão mono.", ["text field", "campo"]),
      comp("textarea", "Textarea", "Texto em várias linhas, com contador e crescimento automático.", ["texto longo"]),
      comp("select", "Select", "Escolha em uma lista curta: personalizado ou nativo.", ["dropdown", "native select"]),
      comp("combobox", "Combobox", "Autocomplete: escolha única ou múltipla com busca.", ["autocomplete", "busca", "multi select"]),
      comp("checkbox", "Checkbox", "Múltipla escolha, com estado parcial.", ["caixa de seleção"]),
      comp("radio-group", "Radio Group", "Escolha única entre poucas opções.", ["radio"]),
      comp("switch", "Switch", "Liga e desliga com efeito imediato.", ["toggle"]),
      comp("segmented", "Segmented", "Escolha única em botões lado a lado.", ["toggle group", "segmentado"]),
      comp("filter-chip", "Filter Chip", "Filtros rápidos em pílula.", ["chip", "filtro"]),
      comp("date-picker", "Date Picker", "Data única ou período, no formato dd/mm/aaaa.", ["data", "calendário", "range"]),
      comp("calendar", "Calendar", "Calendário pt-BR para seleção de datas.", ["data"]),
    ],
  },
  {
    title: "Exibição de dados",
    pages: [
      comp("badge", "Badge", "Etiquetas de status e categorias.", ["chip", "tag", "status"]),
      comp("avatar", "Avatar", "Iniciais ou foto, com status e grupo.", ["foto", "usuário"]),
      comp("card", "Card", "Card, card de configuração, tile de resumo, item de lista e estado vazio.", ["settings card", "stat", "empty state"]),
      comp("table", "Table", "Tabela com busca, seleção, ações e paginação.", ["data table", "grid"]),
      comp("typography", "Typography", "A escala tipográfica como componente.", ["texto", "títulos", "fonte"]),
    ],
  },
  {
    title: "Feedback",
    pages: [
      comp("alert", "Alert", "Mensagens fixas na página e o banner de emergência.", ["banner", "aviso"]),
      comp("toast", "Toast", "Confirmações passageiras no canto da tela.", ["sonner", "notificação"]),
      comp("save-bar", "Save Bar", "Barra de alterações não salvas.", ["salvar", "formulário sujo"]),
      comp("progress", "Progress", "Progresso determinado ou indeterminado.", ["barra", "upload"]),
      comp("spinner", "Spinner", "Indicador de carregamento.", ["loading", "carregando"]),
      comp("skeleton", "Skeleton", "Espaço reservado enquanto o conteúdo carrega.", ["loading", "placeholder"]),
    ],
  },
  {
    title: "Overlays",
    pages: [
      comp("dialog", "Dialog", "Janela modal para formulários curtos.", ["modal"]),
      comp("alert-dialog", "Alert Dialog", "Confirmação de ações irreversíveis.", ["confirmar", "excluir"]),
      comp("sheet", "Sheet", "Painel que entra pela borda da tela.", ["drawer", "gaveta"]),
      comp("popover", "Popover", "Painel flutuante preso a um botão, incluindo o de filtros.", ["filtros"]),
      comp("hover-card", "Hover Card", "Prévia ao passar o mouse.", ["preview"]),
      comp("tooltip", "Tooltip", "Nome curto de botões e dicas.", ["dica"]),
      comp("dropdown-menu", "Dropdown Menu", "Menu de ações a partir de um botão.", ["menu", "ações"]),
      comp("context-menu", "Context Menu", "Menu do botão direito.", ["clique direito"]),
    ],
  },
  {
    title: "Navegação",
    pages: [
      comp("tabs", "Tabs", "Abas sublinhadas, em pílula ou verticais.", ["abas"]),
      comp("navigation-menu", "Navigation Menu", "Navegação horizontal com painéis.", ["menu", "header"]),
      comp("command", "Command", "Lista filtrável e paleta de comandos ⌘K.", ["busca", "palette", "cmdk"]),
    ],
  },
  {
    title: "Layout",
    pages: [
      comp("accordion", "Accordion", "Seções que abrem e fecham.", ["sanfona", "collapse"]),
      comp("scroll-area", "Scroll Area", "Área com barra de rolagem fina.", ["rolagem"]),
      comp("separator", "Separator", "Linha divisória, com ou sem texto.", ["divisor", "hr"]),
      comp("app-shell", "App Shell", "Estrutura de app: sidebar recolhível, topbar e conteúdo.", ["sidebar", "layout", "topbar"]),
    ],
  },
]

export const allPages: DocPage[] = navigation.flatMap((s) => s.pages)

export function findPage(slug: string) {
  return allPages.find((p) => p.slug === slug)
}

export function sectionOf(slug: string) {
  return navigation.find((s) => s.pages.some((p) => p.slug === slug))
}

export function neighbors(slug: string) {
  const i = allPages.findIndex((p) => p.slug === slug)
  return { prev: i > 0 ? allPages[i - 1] : undefined, next: i >= 0 && i < allPages.length - 1 ? allPages[i + 1] : undefined }
}

const loaders = import.meta.glob<{ default: ComponentType }>("../pages/**/*.mdx")

export function pageLoader(slug: string) {
  return loaders[`../pages/${slug}.mdx`]
}

export const componentCount = navigation
  .filter((s) => !["Começando", "Fundamentos"].includes(s.title))
  .reduce((n, s) => n + s.pages.length, 0)

export const REPO_URL = "https://github.com/rodrigosnantes/rrdl-styles"
export const STORYBOOK_HINT = "npm run storybook"
