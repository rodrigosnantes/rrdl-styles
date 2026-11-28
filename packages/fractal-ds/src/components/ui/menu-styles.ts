import { cn } from "@/lib/utils"

/**
 * Classes compartilhadas por DropdownMenu, ContextMenu e Command.
 * Referência: `.menu`, `.menu.w`, `.opt`, `.opt.on`, `.opt.danger`, `.sep`.
 */

const menuAnimation = cn(
  "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
  "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95"
)

/** `.menu.w` — 220px, p-1.5, raio 12, sombra lg. */
export const menuContentClasses = cn(
  "z-50 flex w-[220px] flex-col gap-0.5 rounded-lg border border-border bg-popover p-1.5 text-popover-foreground shadow-lg outline-none",
  "max-h-(--radix-dropdown-menu-content-available-height) overflow-y-auto",
  menuAnimation
)

/** Submenu: mesma caixa, altura limitada pelo espaço do submenu. */
export const menuSubContentClasses = cn(
  "z-50 flex min-w-[200px] flex-col gap-0.5 rounded-lg border border-border bg-popover p-1.5 text-popover-foreground shadow-lg outline-none",
  menuAnimation
)

/** `.opt` sem estados — base compartilhada (o Command usa atributos próprios). */
export const menuItemBaseClasses = cn(
  "relative flex h-10 w-full cursor-pointer items-center gap-2.5 rounded-sm px-2.5 text-left text-sm text-foreground-2 outline-none select-none",
  "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0"
)

/** `.opt` — h-10, px-2.5, raio 8, ícone 16 com gap 10 (estados do Radix). */
export const menuItemClasses = cn(
  menuItemBaseClasses,
  "data-[highlighted]:bg-muted data-[highlighted]:text-foreground",
  // Radix só põe `data-disabled` quando o item está desabilitado.
  "data-[disabled]:pointer-events-none data-[disabled]:opacity-45"
)

/** `.opt.danger` */
export const menuItemDestructiveClasses =
  "text-destructive data-[highlighted]:bg-destructive-bg data-[highlighted]:text-destructive"

/** `.opt.on` — selecionado: tinta da marca + Check à direita. */
export const menuItemCheckedClasses =
  "justify-between data-[state=checked]:bg-brand-tint data-[state=checked]:font-semibold data-[state=checked]:text-brand-text"

/** Gatilho de submenu: aberto fica com o fundo de hover. */
export const menuSubTriggerClasses = "data-[state=open]:bg-muted data-[state=open]:text-foreground"

/** Rótulo de grupo em Overline. */
export const menuLabelClasses =
  "px-2.5 pt-1.5 pb-1 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase"

/** `.sep` — 1px, margem 4px 2px. */
export const menuSeparatorClasses = "mx-0.5 my-1 h-px shrink-0 bg-border"
