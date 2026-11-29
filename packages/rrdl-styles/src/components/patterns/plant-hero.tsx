import * as React from "react"
import { ArrowLeft, ArrowLeftRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { StatTile, type StatStatus } from "@/components/ui/card"
import { withRef } from "@/lib/with-ref"

/** Curvas de nível decorativas (canto superior direito). */
function ContourLinesImpl({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 420 240"
      fill="none"
      strokeWidth="1.25"
      className={cn("pointer-events-none absolute top-0 right-0 h-[240px] w-[420px] stroke-contour max-sm:opacity-60", className)}
    >
      <path d="M420 18c-46 6-78 30-118 30S226 20 186 30s-58 46-36 74 86 22 126 40 70 52 144 54" />
      <path d="M420 44c-38 6-66 24-100 26s-66-18-98-10-44 34-28 54 70 16 104 30 58 42 122 44" />
      <path d="M420 70c-30 4-52 18-80 20s-52-12-76-6-32 22-20 36 54 12 82 22 46 30 94 32" />
      <path d="M420 96c-22 4-38 12-58 14s-38-8-54-4-20 14-12 22 38 8 58 14 34 20 66 22" />
      <path d="M420 122c-14 2-24 8-38 8s-24-4-32-2-10 8-4 12 22 4 36 8 22 10 38 12" />
      <path d="M420 0c-54 6-92 34-136 36S196 10 150 22 82 70 108 110s104 32 150 52 82 62 162 66" />
      <path d="M392 0c-36 16-68 14-104 12S218 18 186 0" />
    </svg>
  )
}

interface PlantHeroStat {
  label: React.ReactNode
  value: React.ReactNode
  status?: StatStatus
  mono?: boolean
}

interface PlantHeroProps extends Omit<React.ComponentProps<"section">, "title"> {
  name: string
  /** Chip `brand` (ex.: "UHE"). */
  type?: string
  /** Chips `neutral` (rio, cidade). */
  tags?: string[]
  /** Chip `mono` (fuso). */
  timezone?: string
  backLabel?: string
  backHref?: string
  onBack?: (event: React.MouseEvent) => void
  onSwitchPlant?: () => void
  onPae?: () => void
  /** Substitui os botões padrão "Trocar usina" e "PAE". */
  actions?: React.ReactNode
  stats?: PlantHeroStat[]
}

/** Cabeçalho da usina (Proposta 2): raio 20, curvas de nível, chips, ações e StatTiles. */
function PlantHeroImpl({
  name,
  type,
  tags = [],
  timezone,
  backLabel = "Setup da usina",
  backHref = "#",
  onBack,
  onSwitchPlant,
  onPae,
  actions,
  stats = [],
  className,
  ...props
}: PlantHeroProps) {
  const titleId = React.useId()
  return (
    <section
      data-slot="plant-hero"
      aria-labelledby={titleId}
      className={cn(
        "relative overflow-hidden rounded-hero border border-border bg-card px-8 py-7 text-card-foreground max-sm:px-[18px] max-sm:py-[22px]",
        className
      )}
      {...props}
    >
      <ContourLines />
      <div className="relative flex flex-wrap items-end justify-between gap-5">
        <div className="min-w-0">
          <a
            href={backHref}
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground no-underline hover:text-foreground"
          >
            <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
            {backLabel}
          </a>
          <h1
            id={titleId}
            className="mt-3 mb-0 text-[40px] leading-[1.05] font-semibold tracking-[-0.03em] text-foreground max-sm:text-[30px]"
          >
            {name}
          </h1>
          <div className="mt-3.5 flex flex-wrap gap-2">
            {type ? <Badge variant="brand">{type}</Badge> : null}
            {tags.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
            {timezone ? <Badge variant="mono">{timezone}</Badge> : null}
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5 max-sm:w-full max-sm:[&>*]:flex-1">
          {actions ?? (
            <>
              <Button variant="secondary" onClick={onSwitchPlant}>
                <ArrowLeftRight size={16} strokeWidth={1.75} aria-hidden="true" />
                Trocar usina
              </Button>
              <Button variant="pae" onClick={onPae}>
                PAE
              </Button>
            </>
          )}
        </div>
      </div>
      {stats.length > 0 ? (
        <div className="relative mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-3">
          {stats.map((s, i) => (
            <StatTile key={i} label={s.label} value={s.value} status={s.status} mono={s.mono} />
          ))}
        </div>
      ) : null}
    </section>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const ContourLines = withRef(ContourLinesImpl, "ContourLines")
const PlantHero = withRef(PlantHeroImpl, "PlantHero")

export { PlantHero, ContourLines }
export type { PlantHeroProps, PlantHeroStat }
