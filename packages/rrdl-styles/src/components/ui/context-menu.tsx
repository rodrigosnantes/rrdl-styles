import * as React from "react"
import { ContextMenu as ContextMenuPrimitive } from "radix-ui"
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

/**
 * Menu do botão direito (ou Shift+F10 / tecla Menu). Mesmo visual do
 * DropdownMenu (`.menu.w` / `.opt`). Use para atalhos de ações que também
 * existam em outro lugar visível: o clique direito não é descobrível.
 */
function ContextMenuImpl(props: React.ComponentProps<typeof ContextMenuPrimitive.Root>) {
  return <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />
}

function ContextMenuTriggerImpl({ className, ...props }: React.ComponentProps<typeof ContextMenuPrimitive.Trigger>) {
  return <ContextMenuPrimitive.Trigger data-slot="context-menu-trigger" className={cn("select-none", className)} {...props} />
}

function ContextMenuGroupImpl(props: React.ComponentProps<typeof ContextMenuPrimitive.Group>) {
  return <ContextMenuPrimitive.Group data-slot="context-menu-group" {...props} />
}

function ContextMenuContentImpl({ className, ...props }: React.ComponentProps<typeof ContextMenuPrimitive.Content>) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Content
        data-slot="context-menu-content"
        className={cn(menuContentClasses, "max-h-(--radix-context-menu-content-available-height)", className)}
        {...props}
      />
    </ContextMenuPrimitive.Portal>
  )
}

function ContextMenuItemImpl({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Item> & { variant?: "default" | "destructive" }) {
  return (
    <ContextMenuPrimitive.Item
      data-slot="context-menu-item"
      data-variant={variant}
      className={cn(menuItemClasses, variant === "destructive" && menuItemDestructiveClasses, className)}
      {...props}
    />
  )
}

function ContextMenuCheckboxItemImpl({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.CheckboxItem>) {
  return (
    <ContextMenuPrimitive.CheckboxItem
      data-slot="context-menu-checkbox-item"
      className={cn(menuItemClasses, menuItemCheckedClasses, className)}
      {...props}
    >
      <span className="inline-flex items-center gap-2.5">{children}</span>
      <ContextMenuPrimitive.ItemIndicator>
        <Check strokeWidth={2.2} aria-hidden="true" />
      </ContextMenuPrimitive.ItemIndicator>
    </ContextMenuPrimitive.CheckboxItem>
  )
}

function ContextMenuRadioGroupImpl(props: React.ComponentProps<typeof ContextMenuPrimitive.RadioGroup>) {
  return <ContextMenuPrimitive.RadioGroup data-slot="context-menu-radio-group" {...props} />
}

function ContextMenuRadioItemImpl({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.RadioItem>) {
  return (
    <ContextMenuPrimitive.RadioItem
      data-slot="context-menu-radio-item"
      className={cn(menuItemClasses, menuItemCheckedClasses, className)}
      {...props}
    >
      <span className="inline-flex items-center gap-2.5">{children}</span>
      <ContextMenuPrimitive.ItemIndicator>
        <Check strokeWidth={2.2} aria-hidden="true" />
      </ContextMenuPrimitive.ItemIndicator>
    </ContextMenuPrimitive.RadioItem>
  )
}

function ContextMenuSubImpl(props: React.ComponentProps<typeof ContextMenuPrimitive.Sub>) {
  return <ContextMenuPrimitive.Sub data-slot="context-menu-sub" {...props} />
}

function ContextMenuSubTriggerImpl({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.SubTrigger>) {
  return (
    <ContextMenuPrimitive.SubTrigger
      data-slot="context-menu-sub-trigger"
      className={cn(menuItemClasses, menuSubTriggerClasses, className)}
      {...props}
    >
      {children}
      <ChevronRight aria-hidden="true" className="ml-auto text-icon" />
    </ContextMenuPrimitive.SubTrigger>
  )
}

function ContextMenuSubContentImpl({ className, ...props }: React.ComponentProps<typeof ContextMenuPrimitive.SubContent>) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.SubContent
        data-slot="context-menu-sub-content"
        className={cn(menuSubContentClasses, className)}
        {...props}
      />
    </ContextMenuPrimitive.Portal>
  )
}

function ContextMenuLabelImpl({ className, ...props }: React.ComponentProps<typeof ContextMenuPrimitive.Label>) {
  return <ContextMenuPrimitive.Label data-slot="context-menu-label" className={cn(menuLabelClasses, className)} {...props} />
}

function ContextMenuSeparatorImpl({ className, ...props }: React.ComponentProps<typeof ContextMenuPrimitive.Separator>) {
  return (
    <ContextMenuPrimitive.Separator data-slot="context-menu-separator" className={cn(menuSeparatorClasses, className)} {...props} />
  )
}

function ContextMenuShortcutImpl({ className, ...props }: React.ComponentProps<"kbd">) {
  return <Kbd data-slot="context-menu-shortcut" className={cn("ml-auto", className)} {...props} />
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const ContextMenu = withRef(ContextMenuImpl, "ContextMenu")
const ContextMenuTrigger = withRef(ContextMenuTriggerImpl, "ContextMenuTrigger")
const ContextMenuGroup = withRef(ContextMenuGroupImpl, "ContextMenuGroup")
const ContextMenuContent = withRef(ContextMenuContentImpl, "ContextMenuContent")
const ContextMenuItem = withRef(ContextMenuItemImpl, "ContextMenuItem")
const ContextMenuCheckboxItem = withRef(ContextMenuCheckboxItemImpl, "ContextMenuCheckboxItem")
const ContextMenuRadioGroup = withRef(ContextMenuRadioGroupImpl, "ContextMenuRadioGroup")
const ContextMenuRadioItem = withRef(ContextMenuRadioItemImpl, "ContextMenuRadioItem")
const ContextMenuSub = withRef(ContextMenuSubImpl, "ContextMenuSub")
const ContextMenuSubTrigger = withRef(ContextMenuSubTriggerImpl, "ContextMenuSubTrigger")
const ContextMenuSubContent = withRef(ContextMenuSubContentImpl, "ContextMenuSubContent")
const ContextMenuLabel = withRef(ContextMenuLabelImpl, "ContextMenuLabel")
const ContextMenuSeparator = withRef(ContextMenuSeparatorImpl, "ContextMenuSeparator")
const ContextMenuShortcut = withRef(ContextMenuShortcutImpl, "ContextMenuShortcut")

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSub,
  ContextMenuSubTrigger,
  ContextMenuSubContent,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
}
