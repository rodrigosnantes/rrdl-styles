/** Páginas de fundamentos (cores, tipografia, raios). */
import { Group, Panel, Row, Spec } from "../doc"


type Swatch = { name: string; token: string; light: string; dark: string }

const base: Swatch[] = [
  { name: "Fundo", token: "--background", light: "#F4F4F5", dark: "#09090B" },
  { name: "Superfície (card)", token: "--card", light: "#FFFFFF", dark: "#111113" },
  { name: "Superfície 2", token: "--surface-2", light: "#FAFAFA", dark: "#18181B" },
  { name: "Neutro (muted)", token: "--muted", light: "#F4F4F5", dark: "#1C1C1F" },
  { name: "Borda", token: "--border", light: "#E4E4E7", dark: "#27272A" },
  { name: "Borda forte", token: "--border-strong", light: "#D4D4D8", dark: "#3F3F46" },
  { name: "Texto", token: "--foreground", light: "#09090B", dark: "#FAFAFA" },
  { name: "Texto 2", token: "--foreground-2", light: "#3F3F46", dark: "#D4D4D8" },
  { name: "Texto 3", token: "--muted-foreground", light: "#5F5F67", dark: "#A1A1AA" },
  { name: "Ícone", token: "--icon", light: "#71717A", dark: "#8B8B93" },
]

const brand: Swatch[] = [
  { name: "Destaque", token: "--primary", light: "#3C69FB", dark: "#3C69FB" },
  { name: "Destaque hover", token: "--primary-hover", light: "#2F58E0", dark: "#4C77FF" },
  { name: "Link / ícone", token: "--brand-link", light: "#2F58E0", dark: "#5B82FF" },
  { name: "Texto sobre tinta", token: "--brand-text", light: "#2A4FD6", dark: "#8DA6FF" },
  { name: "Tinta", token: "--brand-tint", light: "#EBF0FF", dark: "#16224A" },
  { name: "Tinta 2", token: "--brand-tint-2", light: "#F5F7FF", dark: "#101833" },
  { name: "Borda da marca", token: "--brand-border", light: "#D3DEFF", dark: "#253C8F" },
  { name: "Inverso", token: "--inverse", light: "#09090B", dark: "#FAFAFA" },
]

const semantic: Swatch[] = [
  { name: "Sucesso", token: "--success", light: "#047857", dark: "#34D399" },
  { name: "Sucesso fundo", token: "--success-bg", light: "#ECFDF5", dark: "#052E1F" },
  { name: "Atenção", token: "--warning", light: "#92400E", dark: "#FBBF24" },
  { name: "Atenção fundo", token: "--warning-bg", light: "#FFFBEB", dark: "#2A1E05" },
  { name: "Erro", token: "--destructive", light: "#B91C1C", dark: "#F87171" },
  { name: "Erro fundo", token: "--destructive-bg", light: "#FEF2F2", dark: "#2A1215" },
  { name: "Erro sólido", token: "--destructive-solid", light: "#DC2626", dark: "#DC2626" },
  { name: "PAE", token: "--pae", light: "#C2410C", dark: "#C2410C" },
  { name: "Tooltip", token: "--tooltip", light: "#09090B", dark: "#27272A" },
]

function Swatches({ items }: { items: Swatch[] }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3">
      {items.map((c) => (
        <div key={c.token} className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="h-16 border-b border-border" style={{ background: `var(${c.token})` }} />
          <div className="px-3 py-2.5">
            <div className="text-[13px] font-semibold">{c.name}</div>
            <Spec className="block">{c.token}</Spec>
            <Spec className="block">
              <span className="dark:hidden">{c.light}</span>
              <span className="hidden dark:inline">{c.dark}</span>
              <span className="text-icon"> · claro {c.light} / escuro {c.dark}</span>
            </Spec>
          </div>
        </div>
      ))}
    </div>
  )
}

export function CoresPage() {
  return (
    <Panel>
      <Group label="Base">
        <Swatches items={base} />
      </Group>
      <Group label="Destaque">
        <Swatches items={brand} />
      </Group>
      <Group label="Semânticas (só para status)">
        <Swatches items={semantic} />
      </Group>
    </Panel>
  )
}

const scale = [
  { spec: "Display · 40/600", className: "text-[40px] leading-[1.05] font-semibold tracking-[-0.03em] max-sm:text-[30px]", text: "UHE Pimental" },
  { spec: "H1 · 26/600", className: "text-[26px] font-semibold tracking-[-0.02em]", text: "Setup da usina" },
  { spec: "H2 · 22/600", className: "text-[22px] font-semibold tracking-[-0.02em]", text: "Dados cadastrais" },
  { spec: "H3 · 16/600", className: "text-base font-semibold tracking-[-0.01em]", text: "Localização" },
  { spec: "Body · 14/400", className: "text-sm", text: "Usada nos dados hidrológicos e no horário dos registros." },
  { spec: "Input · 15/400", className: "text-[15px]", text: "UHE PIMENTAL" },
  { spec: "Small · 13/400", className: "text-[13px] text-muted-foreground", text: "Texto de apoio e descrições de campo." },
  { spec: "Caption · 12/500", className: "text-xs font-medium", text: "Vigente até 04/04/2025" },
  { spec: "Overline · 11/600", className: "text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase", text: "Identificação" },
  { spec: "Mono · 14/400", className: "font-mono text-sm", text: "-3,437917, -51,947476" },
]

export function TipografiaPage() {
  return (
    <Panel className="gap-0 py-3">
      {scale.map((s, i) => (
        <div
          key={s.spec}
          className={`flex flex-wrap items-baseline gap-x-6 gap-y-2 py-4 ${i < scale.length - 1 ? "border-b border-border" : ""}`}
        >
          <Spec className="w-[150px]">{s.spec}</Spec>
          <span className={s.className}>{s.text}</span>
        </div>
      ))}
    </Panel>
  )
}

const radii = [
  { token: "rounded-sm", px: 8, use: "botão sm, opções" },
  { token: "rounded-md", px: 10, use: "botão md, ícones-botão" },
  { token: "rounded-lg", px: 12, use: "input, botão lg, menus" },
  { token: "rounded-xl", px: 14, use: "alert, toast, tile" },
  { token: "rounded-2xl", px: 16, use: "accordion, tabela" },
  { token: "rounded-3xl", px: 18, use: "card, dialog" },
  { token: "rounded-hero", px: 20, use: "header da usina" },
  { token: "rounded-full", px: 999, use: "chips, avatar" },
]

export function RaiosEEspacamentoPage() {
  return (
    <Panel>
      <Group label="Raios">
        <Row className="items-end gap-5">
          {radii.map((r) => (
            <div key={r.token} className="flex flex-col items-start gap-2">
              <div className={`size-14 border-[1.5px] border-border-strong ${r.token}`} />
              <Spec>
                {r.px} · {r.token.replace("rounded-", "")}
              </Spec>
              <Spec className="max-w-[90px] text-icon">{r.use}</Spec>
            </div>
          ))}
        </Row>
      </Group>
      <Group label="Espaçamento (base 4)">
        <Row className="items-end gap-3.5">
          {[4, 8, 12, 16, 20, 24, 28, 32, 40].map((n) => (
            <div key={n} className="flex flex-col items-start gap-2">
              <div className="h-10 rounded-[2px] bg-primary" style={{ width: n }} />
              <Spec>{n}</Spec>
            </div>
          ))}
        </Row>
      </Group>
      <Group label="Alturas de controle">
        <Row className="items-end gap-5">
          {[
            [32, "sm"],
            [40, "md (desktop)"],
            [44, "input / toque"],
            [48, "lg"],
          ].map(([h, l]) => (
            <div key={h} className="flex flex-col items-start gap-2">
              <div className="w-16 rounded-md border border-border-strong bg-surface-2" style={{ height: Number(h) }} />
              <Spec>
                {h} · {l}
              </Spec>
            </div>
          ))}
        </Row>
      </Group>
      <Group label="Sombras">
        <Row className="gap-6">
          <div className="flex flex-col items-start gap-2">
            <div className="size-20 rounded-xl bg-card shadow-xs" />
            <Spec>shadow-xs</Spec>
          </div>
          <div className="flex flex-col items-start gap-2">
            <div className="size-20 rounded-xl bg-card shadow-lg" />
            <Spec>shadow-lg (flutuantes)</Spec>
          </div>
        </Row>
      </Group>
    </Panel>
  )
}
