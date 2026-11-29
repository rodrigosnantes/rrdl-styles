import * as React from "react"
import { AlertDialog as AlertDialogPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { Button, type ButtonVariant } from "@/components/ui/button"
import {
  DialogFooter,
  DialogIcon,
  dialogContentClasses,
  dialogDescriptionClasses,
  dialogTitleClasses,
  overlayClasses,
} from "@/components/ui/dialog"
import { withRef } from "@/lib/with-ref"

/** Para confirmações irreversíveis (ex.: "Excluir CAV anterior?"). */
function AlertDialogImpl(props: React.ComponentProps<typeof AlertDialogPrimitive.Root>) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />
}

function AlertDialogTriggerImpl(props: React.ComponentProps<typeof AlertDialogPrimitive.Trigger>) {
  return <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
}

function AlertDialogContentImpl({ className, ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Content>) {
  return (
    <AlertDialogPrimitive.Portal>
      <AlertDialogPrimitive.Overlay data-slot="alert-dialog-overlay" className={overlayClasses} />
      <AlertDialogPrimitive.Content
        data-slot="alert-dialog-content"
        className={cn(dialogContentClasses, className)}
        {...props}
      />
    </AlertDialogPrimitive.Portal>
  )
}

function AlertDialogHeaderImpl({
  className,
  icon,
  children,
  ...props
}: React.ComponentProps<"div"> & { icon?: React.ReactNode }) {
  return (
    <div data-slot="alert-dialog-header" className={cn("flex items-start gap-3.5", className)} {...props}>
      {icon}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}

function AlertDialogTitleImpl({ className, ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Title>) {
  return <AlertDialogPrimitive.Title data-slot="alert-dialog-title" className={cn(dialogTitleClasses, className)} {...props} />
}

function AlertDialogDescriptionImpl({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Description>) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={cn(dialogDescriptionClasses, className)}
      {...props}
    />
  )
}

/** Ação principal: `destructive` por padrão. */
function AlertDialogActionImpl({
  variant = "destructive",
  children,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Action> & { variant?: ButtonVariant }) {
  return (
    <AlertDialogPrimitive.Action asChild {...props}>
      <Button variant={variant}>{children}</Button>
    </AlertDialogPrimitive.Action>
  )
}

/** "Cancelar" em `secondary`. */
function AlertDialogCancelImpl({ children = "Cancelar", ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Cancel>) {
  return (
    <AlertDialogPrimitive.Cancel asChild {...props}>
      <Button variant="secondary">{children}</Button>
    </AlertDialogPrimitive.Cancel>
  )
}

const AlertDialogFooter = DialogFooter
const AlertDialogIcon = DialogIcon

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const AlertDialog = withRef(AlertDialogImpl, "AlertDialog")
const AlertDialogTrigger = withRef(AlertDialogTriggerImpl, "AlertDialogTrigger")
const AlertDialogContent = withRef(AlertDialogContentImpl, "AlertDialogContent")
const AlertDialogHeader = withRef(AlertDialogHeaderImpl, "AlertDialogHeader")
const AlertDialogTitle = withRef(AlertDialogTitleImpl, "AlertDialogTitle")
const AlertDialogDescription = withRef(AlertDialogDescriptionImpl, "AlertDialogDescription")
const AlertDialogAction = withRef(AlertDialogActionImpl, "AlertDialogAction")
const AlertDialogCancel = withRef(AlertDialogCancelImpl, "AlertDialogCancel")

export {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogIcon,
}
