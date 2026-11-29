import * as React from "react"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"
import { withRef } from "@/lib/with-ref"

/** Referência: `.help` */
function FieldDescriptionImpl({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p data-slot="field-description" className={cn("m-0 text-xs text-muted-foreground", className)} {...props} />
  )
}

/** Referência: `.help.err` */
function FieldErrorImpl({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="field-error" className={cn("m-0 text-xs text-destructive", className)} {...props} />
}

interface FieldProps extends Omit<React.ComponentProps<"div">, "children"> {
  label?: React.ReactNode
  required?: boolean
  description?: React.ReactNode
  /** Mensagem de erro. Quando presente, o controle recebe `aria-invalid` e `aria-describedby`. */
  error?: React.ReactNode
  /** id do controle. Gerado automaticamente se omitido. */
  id?: string
  /**
   * Um único controle (Input, Textarea, NativeSelect, SelectTrigger…). Recebe `id`,
   * `aria-invalid`, `aria-describedby` e `required`. Para controles compostos
   * (Segmented, Select), passe uma função que recebe esses atributos.
   */
  children: React.ReactElement | ((control: FieldControlProps) => React.ReactNode)
}

interface FieldControlProps {
  id: string
  "aria-invalid"?: true
  "aria-describedby"?: string
  "aria-labelledby": string
  required?: boolean
}

/** Rótulo acima, controle, ajuda ou erro abaixo. Referência: `.field` */
function FieldImpl({ label, required, description, error, id, className, children, ...props }: FieldProps) {
  const autoId = React.useId()
  const controlId = id ?? `field-${autoId}`
  const labelId = `${controlId}-label`
  const helpId = `${controlId}-help`
  const hasHelp = error != null || description != null

  const control: FieldControlProps = {
    id: controlId,
    "aria-labelledby": labelId,
    ...(error != null ? { "aria-invalid": true as const } : {}),
    ...(hasHelp ? { "aria-describedby": helpId } : {}),
    ...(required ? { required: true } : {}),
  }

  let rendered: React.ReactNode
  if (typeof children === "function") {
    rendered = children(control)
  } else {
    const child = children as React.ReactElement<Record<string, unknown>>
    const { "aria-labelledby": _ignored, ...rest } = control
    void _ignored
    rendered = React.cloneElement(child, { ...rest, ...child.props, id: (child.props.id as string) ?? controlId })
  }

  return (
    <div data-slot="field" className={cn("flex min-w-0 flex-col gap-1.5", className)} {...props}>
      {label != null ? (
        <Label id={labelId} htmlFor={controlId} required={required}>
          {label}
        </Label>
      ) : null}
      {rendered}
      {error != null ? (
        <FieldError id={helpId}>{error}</FieldError>
      ) : description != null ? (
        <FieldDescription id={helpId}>{description}</FieldDescription>
      ) : null}
    </div>
  )
}

/** Grade responsiva de campos sem breakpoint: `minmax(min(100%,200px),1fr)`. */
function FieldGridImpl({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-grid"
      className={cn("grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-4", className)}
      {...props}
    />
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const FieldDescription = withRef(FieldDescriptionImpl, "FieldDescription")
const FieldError = withRef(FieldErrorImpl, "FieldError")
const Field = withRef(FieldImpl, "Field")
const FieldGrid = withRef(FieldGridImpl, "FieldGrid")

export { Field, FieldDescription, FieldError, FieldGrid }
export type { FieldProps, FieldControlProps }
