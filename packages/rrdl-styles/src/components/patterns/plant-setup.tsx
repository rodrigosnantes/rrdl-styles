import * as React from "react"
import { Clock, Download, Eye, ImageIcon, MessageSquare, MoreVertical, Pencil, Plus, Trash2, TrendingUp, Upload } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardTitle, EmptyState, ListItem, SettingsCard } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogIcon,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Field, FieldGrid } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Segmented, SegmentedItem } from "@/components/ui/toggle-group"
import { SaveBar } from "@/components/ui/save-bar"
import { toast } from "@/components/ui/sonner"
import { IconButton, Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { AppShell, type AppShellProps } from "@/components/patterns/app-shell"
import { PlantHero } from "@/components/patterns/plant-hero"
import { SectionNav, SectionNavContent, setupSections } from "@/components/patterns/section-nav"
import { withRef } from "@/lib/with-ref"

/* ---------- dados ---------- */

interface PlantGeneralValues {
  nome: string
  apelido: string
  tipo: "UHE" | "PCH" | "CGH"
  cidade: string
  rio: string
  estado: string
  latitude: string
  longitude: string
  fuso: string
}

const pimental: PlantGeneralValues = {
  nome: "UHE PIMENTAL",
  apelido: "Pimental",
  tipo: "UHE",
  cidade: "Altamira",
  rio: "Xingu",
  estado: "PA",
  latitude: "-3,437917",
  longitude: "-51,947476",
  fuso: "America/Sao_Paulo",
}

const ESTADOS = ["PA", "AM", "MT", "TO"]
const FUSOS = ["America/Sao_Paulo", "America/Belem", "America/Manaus", "America/Cuiaba", "America/Araguaina"]

function parseCoord(v: string) {
  const n = Number(v.trim().replace(",", "."))
  return v.trim() === "" || Number.isNaN(n) ? null : n
}

function validate(v: PlantGeneralValues) {
  const errors: Partial<Record<keyof PlantGeneralValues, string>> = {}
  if (!v.nome.trim()) errors.nome = "Informe o nome da usina."
  const lat = parseCoord(v.latitude)
  if (lat == null || lat < -90 || lat > 90) errors.latitude = "Use um valor entre -90 e 90."
  const lng = parseCoord(v.longitude)
  if (lng == null || lng < -180 || lng > 180) errors.longitude = "Use um valor entre -180 e 180."
  if (!v.fuso) errors.fuso = "Escolha um fuso horário."
  return errors
}

/* ---------- aba Geral ---------- */

interface PlantSetupGeneralProps {
  initialValues?: PlantGeneralValues
  /** Nome exibido nos toasts. */
  plantName?: string
  onSave?: (values: PlantGeneralValues) => void | Promise<void>
  /** `static` deixa a SaveBar no fluxo (documentação). */
  saveBarPosition?: "fixed" | "static"
}

/** Aba "Geral" do Setup da usina: Identificação, Localização, CAV, Logotipo, Tipos de comentários e SaveBar. */
function PlantSetupGeneralImpl({
  initialValues = pimental,
  plantName = "UHE Pimental",
  onSave,
  saveBarPosition = "fixed",
}: PlantSetupGeneralProps) {
  const [saved, setSaved] = React.useState(initialValues)
  const [values, setValues] = React.useState(initialValues)
  const [touched, setTouched] = React.useState(false)
  const [saving, setSaving] = React.useState(false)
  const [hasPrevCav, setHasPrevCav] = React.useState(true)
  const [logo, setLogo] = React.useState<string | null>(null)
  const [commentTypes, setCommentTypes] = React.useState<string[]>([])
  const [typeDialog, setTypeDialog] = React.useState(false)
  const [typeDialogKey, setTypeDialogKey] = React.useState(0)
  const openTypeDialog = () => {
    setTypeDialogKey((k) => k + 1)
    setTypeDialog(true)
  }
  const [deleteDialog, setDeleteDialog] = React.useState(false)
  const logoInput = React.useRef<HTMLInputElement>(null)
  const cavInput = React.useRef<HTMLInputElement>(null)

  const dirty = (Object.keys(values) as (keyof PlantGeneralValues)[]).filter((k) => values[k] !== saved[k]).length
  const errors = touched ? validate(values) : {}

  const set = <K extends keyof PlantGeneralValues>(key: K, v: PlantGeneralValues[K]) =>
    setValues((s) => ({ ...s, [key]: v }))

  const handleSave = async () => {
    setTouched(true)
    const errs = validate(values)
    if (Object.keys(errs).length > 0) {
      toast.error("Não foi possível salvar", { description: "Revise os campos destacados e tente de novo." })
      return
    }
    setSaving(true)
    try {
      await onSave?.(values)
      setSaved(values)
      setTouched(false)
      toast.success("Alterações salvas", { description: `Dados cadastrais da ${plantName}.` })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <h2 className="m-0 mb-1 text-[22px] leading-[1.2] font-semibold tracking-[-0.02em]">Dados cadastrais</h2>

      <SettingsCard title="Identificação" description="Como a usina aparece em telas, relatórios e notificações.">
        <FieldGrid>
          <Field label="Nome" required error={errors.nome}>
            <Input value={values.nome} onChange={(e) => set("nome", e.target.value)} />
          </Field>
          <Field label="Apelido">
            <Input placeholder="Ex.: Pimental" value={values.apelido} onChange={(e) => set("apelido", e.target.value)} />
          </Field>
          <Field label="Tipo" className="col-span-full">
            {(p) => (
              <Segmented
                aria-labelledby={p["aria-labelledby"]}
                value={values.tipo}
                onValueChange={(v) => set("tipo", v as PlantGeneralValues["tipo"])}
                className="self-start"
              >
                <SegmentedItem value="UHE">UHE</SegmentedItem>
                <SegmentedItem value="PCH">PCH</SegmentedItem>
                <SegmentedItem value="CGH">CGH</SegmentedItem>
              </Segmented>
            )}
          </Field>
        </FieldGrid>
      </SettingsCard>

      <SettingsCard title="Localização" description="Usada nos dados hidrológicos e no horário dos registros.">
        <FieldGrid>
          <Field label="Cidade principal">
            <Input value={values.cidade} onChange={(e) => set("cidade", e.target.value)} />
          </Field>
          <Field label="Rio">
            <Input value={values.rio} onChange={(e) => set("rio", e.target.value)} />
          </Field>
          <Field label="Estado">
            {(p) => (
              <Select value={values.estado} onValueChange={(v) => set("estado", v)}>
                <SelectTrigger {...p}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ESTADOS.map((e) => (
                    <SelectItem key={e} value={e}>
                      {e}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </Field>
          <Field label="Latitude" required error={errors.latitude}>
            <Input mono inputMode="decimal" trailing="°" value={values.latitude} onChange={(e) => set("latitude", e.target.value)} />
          </Field>
          <Field label="Longitude" required error={errors.longitude}>
            <Input mono inputMode="decimal" trailing="°" value={values.longitude} onChange={(e) => set("longitude", e.target.value)} />
          </Field>
          <Field label="Fuso horário" error={errors.fuso}>
            {(p) => (
              <Select value={values.fuso} onValueChange={(v) => set("fuso", v)}>
                <SelectTrigger {...p} className="font-mono text-sm">
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  {FUSOS.map((f) => (
                    <SelectItem key={f} value={f} className="font-mono text-[13px]">
                      {f}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </Field>
        </FieldGrid>
      </SettingsCard>

      <Card padding="settings" className="flex flex-col gap-2.5">
        <div className="mb-1.5">
          <CardTitle>CAV</CardTitle>
          <CardDescription>Curvas cota × área × volume do reservatório.</CardDescription>
        </div>
        <ListItem
          highlight
          icon={<TrendingUp strokeWidth={1.75} />}
          title="CAV vigente"
          description="Em uso"
          actions={
            <IconButton label="Baixar CAV vigente">
              <Download size={18} strokeWidth={1.75} aria-hidden="true" />
            </IconButton>
          }
        />
        {hasPrevCav ? (
          <ListItem
            icon={<Clock strokeWidth={1.75} />}
            title="CAV anterior"
            description="Vigente até 04/04/2025"
            actions={
              <>
                <IconButton label="Baixar CAV anterior">
                  <Download size={18} strokeWidth={1.75} aria-hidden="true" />
                </IconButton>
                <DropdownMenu>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" aria-label="Ações da CAV anterior">
                          <MoreVertical size={18} aria-hidden="true" />
                        </Button>
                      </DropdownMenuTrigger>
                    </TooltipTrigger>
                    <TooltipContent>Ações da CAV anterior</TooltipContent>
                  </Tooltip>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Eye strokeWidth={1.8} aria-hidden="true" />
                      Ver gráfico
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Download strokeWidth={1.8} aria-hidden="true" />
                      Baixar
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Pencil strokeWidth={1.8} aria-hidden="true" />
                      Editar
                      <DropdownMenuShortcut>E</DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem variant="destructive" onSelect={() => setDeleteDialog(true)}>
                      <Trash2 strokeWidth={1.8} aria-hidden="true" />
                      Excluir
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            }
          />
        ) : null}
        <input
          ref={cavInput}
          type="file"
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          onChange={(e) => {
            if (e.target.files?.length) {
              toast.info("Nova CAV em análise", { description: "Você será avisado quando for aprovada." })
              e.target.value = ""
            }
          }}
        />
        <Button variant="dashed" className="mt-1 w-full" onClick={() => cavInput.current?.click()}>
          <Plus size={16} strokeWidth={2} aria-hidden="true" />
          Enviar nova CAV
        </Button>
        <a href="#" className="inline-flex items-center gap-1.5 self-start text-[13px] font-medium" onClick={(e) => e.preventDefault()}>
          <Download size={16} strokeWidth={1.75} aria-hidden="true" />
          Baixar modelo
        </a>
      </Card>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4">
        <Card padding="settings" className="flex flex-col gap-4">
          <div>
            <CardTitle>Logotipo</CardTitle>
            <CardDescription>Aparece nos relatórios da usina.</CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex size-[88px] shrink-0 items-center justify-center overflow-hidden rounded-xl border-[1.5px] border-dashed border-border-strong text-icon">
              {logo ? <img src={logo} alt="Logotipo da usina" className="size-full object-contain" /> : <ImageIcon size={22} strokeWidth={1.75} aria-hidden="true" />}
            </span>
            <input
              ref={logoInput}
              type="file"
              accept="image/*"
              className="sr-only"
              tabIndex={-1}
              aria-hidden="true"
              onChange={(e) => {
                const f = e.target.files?.[0]
                if (f) setLogo(URL.createObjectURL(f))
              }}
            />
            <Button variant="inverse" onClick={() => logoInput.current?.click()}>
              <Upload size={16} strokeWidth={2} aria-hidden="true" />
              Enviar imagem
            </Button>
          </div>
        </Card>

        <Card padding="settings" className="flex flex-col gap-4">
          <div>
            <CardTitle>Tipos de comentários</CardTitle>
            <CardDescription>Classifica os registros de operação.</CardDescription>
          </div>
          {commentTypes.length === 0 ? (
            <EmptyState
              className="min-h-[140px] flex-1"
              icon={<MessageSquare strokeWidth={1.75} />}
              title="Nenhum tipo cadastrado"
              description="Cadastre um tipo para classificar os registros."
              action={
                <Button variant="secondary" size="sm" onClick={openTypeDialog}>
                  <Plus size={14} strokeWidth={2.2} aria-hidden="true" />
                  Cadastrar tipo
                </Button>
              }
            />
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              {commentTypes.map((t) => (
                <Badge key={t} onRemove={() => setCommentTypes((c) => c.filter((x) => x !== t))}>
                  {t}
                </Badge>
              ))}
              <Button variant="secondary" size="sm" onClick={openTypeDialog}>
                <Plus size={14} strokeWidth={2.2} aria-hidden="true" />
                Cadastrar tipo
              </Button>
            </div>
          )}
        </Card>
      </div>

      <CommentTypeDialog
        key={typeDialogKey}
        open={typeDialog}
        onOpenChange={setTypeDialog}
        onSubmit={(name) => setCommentTypes((c) => [...c, name])}
      />

      <AlertDialog open={deleteDialog} onOpenChange={setDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader
            icon={
              <AlertDialogIcon variant="destructive">
                <Trash2 strokeWidth={1.8} />
              </AlertDialogIcon>
            }
          >
            <AlertDialogTitle>Excluir CAV anterior?</AlertDialogTitle>
            <AlertDialogDescription>
              A versão vigente até 04/04/2025 sai do histórico. Essa ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel />
            <AlertDialogAction
              onClick={() => {
                setHasPrevCav(false)
                toast.success("CAV anterior excluída", { description: "A versão saiu do histórico." })
              }}
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <SaveBar
        count={dirty}
        saving={saving}
        position={saveBarPosition}
        className={saveBarPosition === "static" ? "self-center" : undefined}
        onDiscard={() => {
          setValues(saved)
          setTouched(false)
        }}
        onSave={handleSave}
      />
    </div>
  )
}

/* ---------- Dialog "Cadastrar tipo de comentário" ---------- */

function CommentTypeDialog({
  open,
  onOpenChange,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (name: string) => void
}) {
  const [name, setName] = React.useState("")
  const [description, setDescription] = React.useState("")
  const [error, setError] = React.useState<string>()

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault()
            if (!name.trim()) {
              setError("Informe um nome.")
              return
            }
            onSubmit(name.trim())
            onOpenChange(false)
          }}
        >
          <DialogHeader closeButton>
            <DialogTitle>Cadastrar tipo de comentário</DialogTitle>
            <DialogDescription>Classifica os registros de operação.</DialogDescription>
          </DialogHeader>
          <Field label="Nome" required error={error}>
            <Input placeholder="Ex.: Manobra de comporta" value={name} onChange={(e) => setName(e.target.value)} />
          </Field>
          <Field label="Descrição">
            <Textarea className="min-h-20" placeholder="Opcional" value={description} onChange={(e) => setDescription(e.target.value)} />
          </Field>
          <DialogFooter>
            <Button variant="secondary" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">Cadastrar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

/* ---------- tela completa ---------- */

interface PlantSetupScreenProps extends Omit<AppShellProps, "children"> {
  defaultSection?: string
  /** `static` deixa a SaveBar no fluxo (documentação). */
  saveBarPosition?: "fixed" | "static"
}

/** Tela "Setup da usina" (Proposta 2): AppShell + PlantHero + SectionNav + aba Geral. */
function PlantSetupScreenImpl({ defaultSection = "geral", saveBarPosition, ...shell }: PlantSetupScreenProps) {
  return (
    <AppShell {...shell}>
      <div className="flex flex-col gap-7 max-sm:gap-5">
        <PlantHero
          name="UHE Pimental"
          type="UHE"
          tags={["Rio Xingu", "Altamira, PA"]}
          timezone="America/Sao_Paulo"
          stats={[
            { label: "Coordenadas", value: "-3,437917, -51,947476", mono: true },
            { label: "CAV", value: "Vigente em uso", status: "success" },
            { label: "Logotipo", value: "Não enviado", status: "warning" },
            { label: "Tipos de comentários", value: "Nenhum cadastrado", status: "neutral" },
          ]}
        />
        <SectionNav defaultValue={defaultSection}>
          <SectionNavContent value="geral">
            <PlantSetupGeneral saveBarPosition={saveBarPosition} />
          </SectionNavContent>
          {setupSections
            .filter((s) => s.value !== "geral")
            .map((s) => (
              <SectionNavContent key={s.value} value={s.value}>
                <Card>
                  <CardTitle>{s.label}</CardTitle>
                  <CardDescription>[Conteúdo da seção {s.label}]</CardDescription>
                </Card>
              </SectionNavContent>
            ))}
        </SectionNav>
      </div>
    </AppShell>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const PlantSetupGeneral = withRef(PlantSetupGeneralImpl, "PlantSetupGeneral")
const PlantSetupScreen = withRef(PlantSetupScreenImpl, "PlantSetupScreen")

export { PlantSetupGeneral, PlantSetupScreen, pimental as pimentalSample }
export type { PlantGeneralValues, PlantSetupGeneralProps, PlantSetupScreenProps }
