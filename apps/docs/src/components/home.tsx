import * as React from "react"
import { Link } from "react-router"
import {
  Accessibility,
  ArrowRight,
  Code2,
  MoonStar,
  Package,
  Palette,
  ShieldCheck,
  SquareDashedMousePointer,
} from "lucide-react"
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardDescription,
  CardTitle,
  ContourLines,
  Field,
  FieldGrid,
  Input,
  Progress,
  Segmented,
  SegmentedItem,
  StatTile,
  Switch,
  OptionRow,
  toast,
} from "rrdl-styles"

import { componentCount, navigation } from "../lib/nav"
import { useCopy } from "./code-block"

function InstallCommand() {
  const { copied, copy } = useCopy()
  const cmd = "npm install rrdl-styles"
  return (
    <button
      type="button"
      onClick={() => copy(cmd)}
      className="group/cmd inline-flex h-12 cursor-pointer items-center gap-3 rounded-lg border border-border bg-card px-4 font-mono text-sm text-foreground transition-colors hover:border-border-strong focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring"
    >
      <span className="text-muted-foreground" aria-hidden="true">
        $
      </span>
      {cmd}
      <span className="ml-1 rounded-md border border-border px-1.5 py-0.5 font-sans text-[11px] font-medium text-muted-foreground group-hover/cmd:text-foreground">
        {copied ? "Copiado" : "Copiar"}
      </span>
    </button>
  )
}

/** Uma amostra real dos componentes, montada com a própria biblioteca. */
function Showcase() {
  const [plataforma, setPlataforma] = React.useState("web")
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Card className="flex flex-col gap-4">
        <div>
          <CardTitle>Novo projeto</CardTitle>
          <CardDescription>Campos com rótulo, ajuda e erro ligados por ARIA.</CardDescription>
        </div>
        <FieldGrid className="grid-cols-1">
          <Field label="Nome do projeto" required>
            <Input defaultValue="Atlas" />
          </Field>
          <Field label="Plataforma">
            {(p) => (
              <Segmented aria-labelledby={p["aria-labelledby"]} value={plataforma} onValueChange={setPlataforma}>
                <SegmentedItem value="web">Web</SegmentedItem>
                <SegmentedItem value="mobile">Mobile</SegmentedItem>
                <SegmentedItem value="api">API</SegmentedItem>
              </Segmented>
            )}
          </Field>
        </FieldGrid>
        <div className="flex gap-2.5">
          <Button onClick={() => toast.success("Projeto criado", { description: "Atlas já está disponível." })}>Salvar</Button>
          <Button variant="secondary">Cancelar</Button>
        </div>
      </Card>
      <div className="flex flex-col gap-4">
        <Card className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <Avatar name="Marina Costa" status="online">
              MC
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold">Marina Costa</div>
              <div className="text-xs text-muted-foreground">Product designer</div>
            </div>
            <Badge variant="success" dot>
              Ativo
            </Badge>
          </div>
          <Progress label="Componentes documentados" value={100} showValue variant="success" />
        </Card>
        <div className="grid grid-cols-2 gap-3">
          <StatTile label="Componentes" value={String(componentCount)} status="success" />
          <StatTile label="Contraste" value="WCAG AA" status="success" />
        </div>
        <Card className="py-4">
          <OptionRow controlPosition="end" title="Notificações" description="Receber avisos por e-mail" control={<Switch defaultChecked />} />
        </Card>
      </div>
    </div>
  )
}

const features = [
  { icon: Accessibility, title: "Acessível por padrão", text: "Contraste AA nos dois temas, teclado em tudo, foco visível e movimento reduzido." },
  { icon: MoonStar, title: "Tema claro e escuro", text: "Todo valor é uma variável CSS: trocar a classe .dark muda o app inteiro." },
  { icon: Palette, title: "Tokens de design", text: "Cores, raios e sombras como classes do Tailwind v4, sem tailwind.config." },
  { icon: Package, title: "Com ou sem Tailwind", text: "Use o CSS compilado em qualquer app React, ou gere as classes com o seu Tailwind." },
  { icon: Code2, title: "TypeScript de ponta a ponta", text: "Tipos completos, props documentadas e autocomplete no editor." },
  { icon: ShieldCheck, title: "Radix por baixo", text: "Comportamento de teclado e foco testado em Dialog, Menu, Select, Popover e mais." },
]

export function Home() {
  React.useEffect(() => {
    document.title = "rrdl-styles — design system em React"
  }, [])

  return (
    <div className="mx-auto max-w-[1200px] px-6 pb-24 max-sm:px-4">
      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-16 max-sm:pt-12">
        <ContourLines className="h-[360px] w-[640px] opacity-80 max-md:opacity-40" />
        <div className="relative max-w-[680px]">
          <Badge variant="brand" className="mb-5">
            Design system · React 19 · Tailwind v4
          </Badge>
          <h1 className="m-0 text-[56px] leading-[1.02] font-semibold tracking-[-0.04em] text-foreground max-sm:text-[38px]">
            Componentes acessíveis, prontos para produção.
          </h1>
          <p className="mt-5 mb-0 max-w-[560px] text-lg leading-relaxed text-foreground-2">
            O <strong className="font-semibold text-foreground">rrdl-styles</strong> reúne {componentCount} componentes React, tokens de design e
            padrões de tela — com tema claro e escuro, TypeScript e acessibilidade em cada detalhe.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link to="/guia/instalacao">
                Começar <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link to="/componentes">Ver componentes</Link>
            </Button>
            <InstallCommand />
          </div>
        </div>
      </section>

      {/* Amostra */}
      <section aria-labelledby="amostra" className="rounded-hero border border-border bg-surface-2 p-6 max-sm:p-4">
        <h2 id="amostra" className="sr-only">
          Amostra dos componentes
        </h2>
        <Showcase />
      </section>

      {/* Recursos */}
      <section aria-labelledby="recursos" className="pt-20">
        <h2 id="recursos" className="m-0 text-[28px] font-semibold tracking-[-0.02em] text-foreground">
          Feito para durar
        </h2>
        <p className="mt-2 mb-8 max-w-[560px] text-foreground-2">Princípios aplicados em cada componente — e verificados por testes.</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-5">
              <span aria-hidden="true" className="inline-flex size-10 items-center justify-center rounded-[10px] bg-brand-tint text-brand-link">
                <Icon size={18} strokeWidth={1.75} />
              </span>
              <div className="mt-4 text-[15px] font-semibold text-foreground">{title}</div>
              <p className="mt-1 mb-0 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categorias */}
      <section aria-labelledby="categorias" className="pt-20">
        <h2 id="categorias" className="m-0 text-[28px] font-semibold tracking-[-0.02em] text-foreground">
          Explore por categoria
        </h2>
        <p className="mt-2 mb-8 text-foreground-2">Cada componente tem exemplos ao vivo, código pronto para copiar e a tabela de props.</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {navigation
            .filter((s) => !["Começando", "Fundamentos"].includes(s.title))
            .map((s) => (
              <Link
                key={s.title}
                to={`/${s.pages[0].slug}`}
                className="group/cat flex flex-col rounded-2xl border border-border bg-card p-5 no-underline transition-colors hover:border-brand-border hover:bg-brand-tint-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[15px] font-semibold text-foreground">{s.title}</span>
                  <Badge size="sm">{s.pages.length}</Badge>
                </div>
                <span className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{s.pages.map((p) => p.title).join(" · ")}</span>
              </Link>
            ))}
        </div>
      </section>

      <footer className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8 text-[13px] text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <SquareDashedMousePointer size={16} strokeWidth={1.75} aria-hidden="true" />
          rrdl-styles · feito com os próprios componentes
        </span>
        <a href="https://github.com/rodrigosnantes/rrdl-styles" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground">
          GitHub
        </a>
      </footer>
    </div>
  )
}
