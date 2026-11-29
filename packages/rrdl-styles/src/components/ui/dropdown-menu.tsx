import * as React from "react"
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui"
import { Check, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Kbd } from "@/components/ui/kbd"
import {
  menuContentClasses,
  menuItemCheckedClasses,
  menuItemClasses,
  menuItemDestructiveClasses,
  menuLabelClasses,
  menuSeparatorClasses,
  menuSubContentClasses,
  menuSubTriggerClasses,
} from "@/components/ui/menu-styles"
import { withRef } from "@/lib/with-ref"
import { createOpenContext, useControllableOpen } from "@/lib/motion"
import { AnimatedFloating } from "@/lib/animated-floating"

const DropdownMenuOpen = createOpenContext("DropdownMenuOpen")
const DropdownMenuSubOpen = createOpenContext("DropdownMenuSubOpen")

function DropdownMenuImpl({ open, defaultOpen, onOpenChange, ...props }: React.ComponentProps<typeof DropdownMenuPrimitive.Root>) {
  const [current, setOpen] = useControllableOpen({ open, defaultOpen, onOpenChange })
  return (
    <DropdownMenuOpen.Provider value={current}>
      <DropdownMenuPrimitive.Root data-slot="dropdown-menu" open={current} onOpenChange={setOpen} {...props} />
    </DropdownMenuOpen.Provider>
  )
}

function DropdownMenuTriggerImpl(props: React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>) {
  return <DropdownMenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />
}

function DropdownMenuGroupImpl(props: React.ComponentProps<typeof DropdownMenuPrimitive.Group>) {
  return <DropdownMenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
}

/** Referência: `.menu.w` — 220px, p-1.5, raio 12, sombra lg. */
function DropdownMenuContentImpl({
  className,
  sideOffset = 6,
  align = "start",
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  return (
    <AnimatedFloating
      open={DropdownMenuOpen.useOpen()}
      Portal={DropdownMenuPrimitive.Portal}
      Content={DropdownMenuPrimitive.Content}
      originVar="--radix-dropdown-menu-content-transform-origin"
      data-slot="dropdown-menu-content"
      sideOffset={sideOffset}
      align={align}
      className={cn(menuContentClasses, className)}
      {...props}
    />
  )
}

/** Referência: `.opt`, `.opt.danger` */
function DropdownMenuItemImpl({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & { variant?: "default" | "destructive" }) {
  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-variant={variant}
      className={cn(menuItemClasses, variant === "destructive" && menuItemDestructiveClasses, className)}
      {...props}
    />
  )
}

function DropdownMenuCheckboxItemImpl({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem>) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      className={cn(menuItemClasses, menuItemCheckedClasses, className)}
      {...props}
    >
      <span className="inline-flex items-center gap-2.5">{children}</span>
      <DropdownMenuPrimitive.ItemIndicator>
        <Check strokeWidth={2.2} aria-hidden="true" />
      </DropdownMenuPrimitive.ItemIndicator>
    </DropdownMenuPrimitive.CheckboxItem>
  )
}

function DropdownMenuRadioGroupImpl(props: React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>) {
  return <DropdownMenuPrimitive.RadioGroup data-slot="dropdown-menu-radio-group" {...props} />
}

function DropdownMenuRadioItemImpl({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem>) {
  return (
    <DropdownMenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      className={cn(menuItemClasses, menuItemCheckedClasses, className)}
      {...props}
    >
      <span className="inline-flex items-center gap-2.5">{children}</span>
      <DropdownMenuPrimitive.ItemIndicator>
        <Check strokeWidth={2.2} aria-hidden="true" />
      </DropdownMenuPrimitive.ItemIndicator>
    </DropdownMenuPrimitive.RadioItem>
  )
}

function DropdownMenuSubImpl({ open, defaultOpen, onOpenChange, ...props }: React.ComponentProps<typeof DropdownMenuPrimitive.Sub>) {
  const [current, setOpen] = useControllableOpen({ open, defaultOpen, onOpenChange })
  return (
    <DropdownMenuSubOpen.Provider value={current}>
      <DropdownMenuPrimitive.Sub data-slot="dropdown-menu-sub" open={current} onOpenChange={setOpen} {...props} />
    </DropdownMenuSubOpen.Provider>
  )
}

function DropdownMenuSubTriggerImpl({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubTrigger>) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      data-slot="dropdown-menu-sub-trigger"
      className={cn(menuItemClasses, menuSubTriggerClasses, className)}
      {...props}
    >
      {children}
      <ChevronRight aria-hidden="true" className="ml-auto text-icon" />
    </DropdownMenuPrimitive.SubTrigger>
  )
}

function DropdownMenuSubContentImpl({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubContent>) {
  return (
    <AnimatedFloating
      open={DropdownMenuSubOpen.useOpen()}
      Portal={DropdownMenuPrimitive.Portal}
      Content={DropdownMenuPrimitive.SubContent}
      originVar="--radix-dropdown-menu-content-transform-origin"
      data-slot="dropdown-menu-sub-content"
      sideOffset={8}
      className={cn(menuSubContentClasses, className)}
      {...props}
    />
  )
}

function DropdownMenuLabelImpl({ className, ...props }: React.ComponentProps<typeof DropdownMenuPrimitive.Label>) {
  return <DropdownMenuPrimitive.Label data-slot="dropdown-menu-label" className={cn(menuLabelClasses, className)} {...props} />
}

/** Referência: `.sep` — 1px, margem 4px 2px. */
function DropdownMenuSeparatorImpl({ className, ...props }: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
  return (
    <DropdownMenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn(menuSeparatorClasses, className)}
      {...props}
    />
  )
}

/** Atalho à direita do item, em `Kbd`. */
function DropdownMenuShortcutImpl({ className, ...props }: React.ComponentProps<"kbd">) {
  return <Kbd data-slot="dropdown-menu-shortcut" className={cn("ml-auto", className)} {...props} />
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const DropdownMenu = withRef(DropdownMenuImpl, "DropdownMenu")
const DropdownMenuTrigger = withRef(DropdownMenuTriggerImpl, "DropdownMenuTrigger")
const DropdownMenuGroup = withRef(DropdownMenuGroupImpl, "DropdownMenuGroup")
const DropdownMenuContent = withRef(DropdownMenuContentImpl, "DropdownMenuContent")
const DropdownMenuItem = withRef(DropdownMenuItemImpl, "DropdownMenuItem")
const DropdownMenuCheckboxItem = withRef(DropdownMenuCheckboxItemImpl, "DropdownMenuCheckboxItem")
const DropdownMenuRadioGroup = withRef(DropdownMenuRadioGroupImpl, "DropdownMenuRadioGroup")
const DropdownMenuRadioItem = withRef(DropdownMenuRadioItemImpl, "DropdownMenuRadioItem")
const DropdownMenuSub = withRef(DropdownMenuSubImpl, "DropdownMenuSub")
const DropdownMenuSubTrigger = withRef(DropdownMenuSubTriggerImpl, "DropdownMenuSubTrigger")
const DropdownMenuSubContent = withRef(DropdownMenuSubContentImpl, "DropdownMenuSubContent")
const DropdownMenuLabel = withRef(DropdownMenuLabelImpl, "DropdownMenuLabel")
const DropdownMenuSeparator = withRef(DropdownMenuSeparatorImpl, "DropdownMenuSeparator")
const DropdownMenuShortcut = withRef(DropdownMenuShortcutImpl, "DropdownMenuShortcut")

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
}
