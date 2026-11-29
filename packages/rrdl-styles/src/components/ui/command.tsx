import * as React from "react"
import { Command as CommandPrimitive, useCommandState } from "cmdk"
import { Search } from "lucide-react"

import { cn } from "@/lib/utils"
import { Kbd } from "@/components/ui/kbd"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { menuItemBaseClasses, menuSeparatorClasses } from "@/components/ui/menu-styles"
import { withRef } from "@/lib/with-ref"

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    // Sinal de menos e travessões tipográficos contam como hífen ("UTC−4" = "utc-4").
    .replace(/[‐-―−]/g, "-")
    .toLowerCase()
}

/**
 * Filtro padrão: cada termo da busca precisa aparecer como trecho do texto ou
 * das palavras-chave, sem diferenciar acentos ("belem" acha "Belém"). Termos
 * no início de uma palavra pontuam mais. Substitui o filtro difuso do cmdk,
 * que em listas longas casava quase tudo ("acre" → "AmeriCa/REcife").
 */
function textFilter(value: string, search: string, keywords?: string[]) {
  const terms = normalize(search).split(/\s+/).filter(Boolean)
  if (terms.length === 0) return 1
  const hay = normalize([value, ...(keywords ?? [])].join(" "))
  let score = 0
  for (const t of terms) {
    const i = hay.indexOf(t)
    if (i === -1) return 0
    score += i === 0 || /[\s/_\-.,·(]/.test(hay[i - 1]) ? 1 : 0.5
  }
  return score / terms.length
}

/**
 * Lista filtrável navegável por teclado (cmdk). Inline: caixa com borda, raio 14.
 * Para a paleta ⌘K use `CommandDialog`.
 */
function CommandImpl({ className, filter = textFilter, ...props }: React.ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      data-slot="command"
      filter={filter}
      className={cn(
        "flex w-full flex-col overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground",
        className
      )}
      {...props}
    />
  )
}

/** Linha de busca: ícone 18px + campo 15px, separada por `border-b`. */
function CommandInputImpl({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div data-slot="command-input-wrapper" className="flex items-center gap-2.5 border-b border-border px-4">
      <Search size={18} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-icon" />
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn(
          "h-12 w-full min-w-0 border-0 bg-transparent text-[15px] text-foreground outline-none placeholder:text-muted-foreground",
          "disabled:cursor-not-allowed disabled:opacity-55",
          className
        )}
        {...props}
      />
    </div>
  )
}

function CommandListImpl({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        "max-h-[min(360px,60vh)] scroll-py-1.5 overflow-x-hidden overflow-y-auto p-1.5",
        // Barra fina na cor do polegar do ScrollArea, em vez da barra do sistema.
        "[scrollbar-color:var(--rrdl-border-strong)_transparent] [scrollbar-width:thin]",
        className
      )}
      {...props}
    />
  )
}

/** Mensagem sem resultados. Coloque-a fora do `CommandList`: dentro de um listbox só cabem opções e grupos. */
function CommandEmptyImpl({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className={cn("py-10 text-center text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

/** Grupo com título em Overline. */
function CommandGroupImpl({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        "[&_[cmdk-group-items]]:flex [&_[cmdk-group-items]]:flex-col [&_[cmdk-group-items]]:gap-0.5",
        // Overline (mesmo visual de menuLabelClasses), escrito por extenso para o Tailwind detectar.
        "[&_[cmdk-group-heading]]:block [&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:pt-1.5 [&_[cmdk-group-heading]]:pb-1",
        "[&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:tracking-[0.08em]",
        "[&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group-heading]]:uppercase",
        className
      )}
      {...props}
    />
  )
}

/**
 * Linha entre grupos. Decorativa: o `role="separator"` do cmdk não é permitido
 * dentro de um listbox (ARIA). Some durante a busca, como no cmdk, a menos
 * que `alwaysRender` seja passado.
 */
function CommandSeparatorImpl({
  className,
  alwaysRender,
  ...props
}: React.ComponentProps<"div"> & { alwaysRender?: boolean }) {
  const searching = useCommandState((state) => state.search !== "")
  if (searching && !alwaysRender) return null
  return <div aria-hidden="true" data-slot="command-separator" className={cn(menuSeparatorClasses, className)} {...props} />
}

/** Mesmo visual de `.opt`; o item ativo (teclado ou mouse) usa `bg-muted`. */
function CommandItemImpl({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        menuItemBaseClasses,
        "data-[selected=true]:bg-muted data-[selected=true]:text-foreground",
        "data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-45",
        "[&_svg]:text-icon data-[selected=true]:[&_svg]:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function CommandShortcutImpl({ className, ...props }: React.ComponentProps<"kbd">) {
  return <Kbd data-slot="command-shortcut" className={cn("ml-auto", className)} {...props} />
}

/** Rodapé com as dicas de teclado. */
function CommandFooterImpl({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="command-footer"
      className={cn(
        "flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border px-4 py-2.5 text-xs text-muted-foreground",
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <span className="inline-flex items-center gap-1.5">
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd> navegar
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Kbd>Enter</Kbd> abrir
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Kbd>Esc</Kbd> fechar
          </span>
        </>
      )}
    </div>
  )
}

interface CommandDialogProps extends React.ComponentProps<typeof Dialog> {
  title?: string
  description?: string
  /** Props do `Command` interno (ex.: `filter`, `loop`). */
  commandProps?: React.ComponentProps<typeof CommandPrimitive>
  /** Mostra o rodapé com dicas de teclado. */
  showFooter?: boolean
  className?: string
  children: React.ReactNode
}

/**
 * Paleta de comandos (⌘K): Dialog de 560px preso a 15% do topo, para não
 * "pular" quando a lista filtra.
 */
function CommandDialogImpl({
  title = "Paleta de comandos",
  description = "Busque uma usina, tela ou ação.",
  commandProps,
  showFooter = true,
  className,
  children,
  ...props
}: CommandDialogProps) {
  return (
    <Dialog {...props}>
      <DialogContent className={cn("top-[15vh] w-[560px] translate-y-0 gap-0 overflow-hidden p-0", className)}>
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <DialogDescription className="sr-only">{description}</DialogDescription>
        <Command loop className="rounded-none border-0 bg-transparent" {...commandProps}>
          {children}
          {showFooter ? <CommandFooter /> : null}
        </Command>
      </DialogContent>
    </Dialog>
  )
}

/** Abre a paleta com ⌘K / Ctrl+K. Devolve `[open, setOpen]`. */
function useCommandShortcut(key = "k") {
  const [open, setOpen] = React.useState(false)
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === key && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [key])
  return [open, setOpen] as const
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Command = withRef(CommandImpl, "Command")
const CommandInput = withRef(CommandInputImpl, "CommandInput")
const CommandList = withRef(CommandListImpl, "CommandList")
const CommandEmpty = withRef(CommandEmptyImpl, "CommandEmpty")
const CommandGroup = withRef(CommandGroupImpl, "CommandGroup")
const CommandSeparator = withRef(CommandSeparatorImpl, "CommandSeparator")
const CommandItem = withRef(CommandItemImpl, "CommandItem")
const CommandShortcut = withRef(CommandShortcutImpl, "CommandShortcut")
const CommandFooter = withRef(CommandFooterImpl, "CommandFooter")
const CommandDialog = withRef(CommandDialogImpl, "CommandDialog")

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
  CommandShortcut,
  CommandFooter,
  useCommandShortcut,
  textFilter,
}
export type { CommandDialogProps }
