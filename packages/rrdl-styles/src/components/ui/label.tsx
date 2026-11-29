import * as React from "react"
import { Label as LabelPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { withRef } from "@/lib/with-ref"

interface LabelProps extends React.ComponentProps<typeof LabelPrimitive.Root> {
  /** Mostra o asterisco vermelho (decorativo; marque o campo com `required`). */
  required?: boolean
}

/** Referência: `.label` + `.req` */
function LabelImpl({ className, required, children, ...props }: LabelProps) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "text-[13px] font-medium leading-normal text-foreground-2 select-none",
        "peer-disabled:cursor-not-allowed peer-disabled:opacity-55",
        className
      )}
      {...props}
    >
      {children}
      {required ? (
        <>
          {" "}
          <span aria-hidden="true" className="text-destructive">
            *
          </span>
        </>
      ) : null}
    </LabelPrimitive.Root>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Label = withRef(LabelImpl, "Label")

export { Label }
export type { LabelProps }
