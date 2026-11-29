import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import { TriangleAlert } from "lucide-react"

import { cn } from "@/lib/utils"
import { Spinner } from "@/components/ui/spinner"
import { withRef } from "@/lib/with-ref"

/** Referência: `.btn`, `.btn-sm`, `.btn-lg`, `.btn-icon`, `.btn-*` em Styleguide.reference.html */
const buttonVariants = cva(
  [
    "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap",
    "border border-transparent font-semibold leading-none no-underline",
    "transition-[background-color,border-color,color,box-shadow,scale] duration-150",
    // Retorno de toque: escala no :active (CSS, sem custo de JS em cada botão).
    "active:not-disabled:not-aria-disabled:scale-[0.97] motion-reduce:active:scale-100",
    "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
    "disabled:cursor-not-allowed disabled:opacity-45 aria-disabled:cursor-not-allowed aria-disabled:opacity-45",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-primary-hover hover:text-primary-foreground",
        secondary:
          "border-border bg-secondary text-secondary-foreground hover:border-border-strong hover:bg-muted hover:text-secondary-foreground",
        ghost: "bg-transparent text-foreground-2 hover:bg-muted hover:text-foreground",
        inverse: "bg-inverse text-inverse-foreground hover:bg-inverse-hover hover:text-inverse-foreground",
        destructive:
          "bg-destructive-solid text-destructive-foreground hover:bg-destructive-solid-hover hover:text-destructive-foreground",
        "destructive-soft": "border-destructive-border bg-destructive-bg text-destructive hover:text-destructive",
        pae: "bg-pae text-destructive-foreground hover:bg-pae-hover hover:text-destructive-foreground",
        dashed: "border-[1.5px] border-dashed border-border-strong bg-transparent text-foreground-2 hover:bg-muted",
      },
      size: {
        sm: "h-8 rounded-sm px-3 text-[13px]",
        md: "h-10 rounded-md px-4 text-sm max-sm:h-11",
        lg: "h-12 rounded-lg px-5 text-[15px]",
        icon: "size-10 rounded-md p-0 max-sm:size-11",
        "icon-sm": "size-8 rounded-sm p-0",
        "icon-lg": "size-12 rounded-lg p-0",
      },
    },
    compoundVariants: [
      // Área de envio ("Enviar nova CAV"): altura e raio próprios.
      { variant: "dashed", class: "h-[52px] rounded-xl px-4 text-sm max-sm:h-[52px]" },
    ],
    defaultVariants: { variant: "primary", size: "md" },
  }
)

type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>["variant"]>
type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>["size"]>

interface ButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  /** Mostra o spinner de 16px, marca `aria-busy` e bloqueia cliques. */
  loading?: boolean
}

function ButtonImpl({
  className,
  variant = "primary",
  size = "md",
  asChild = false,
  loading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button"
  const isPae = variant === "pae"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={asChild ? undefined : disabled || loading}
      aria-busy={loading || undefined}
      {...(asChild ? {} : { type: props.type ?? "button" })}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {loading ? <Spinner /> : isPae ? <TriangleAlert size={16} strokeWidth={2} aria-hidden="true" /> : null}
          {children}
        </>
      )}
    </Comp>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Button = withRef(ButtonImpl, "Button")

export { Button, buttonVariants }
export type { ButtonProps, ButtonVariant, ButtonSize }
