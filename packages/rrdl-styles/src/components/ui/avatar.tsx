import * as React from "react"
import { Avatar as AvatarPrimitive } from "radix-ui"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { withRef } from "@/lib/with-ref"

/** Referência: `.av`, `.av-xs|sm|lg|xl`, `.av-neutral`, `.av-inv`, `.av-sq` */
const avatarVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center font-semibold leading-none select-none",
  {
    variants: {
      size: {
        xs: "size-6 text-[10px]",
        sm: "size-8 text-xs",
        md: "size-10 text-sm",
        lg: "size-14 text-lg",
        xl: "size-[72px] text-[22px]",
      },
      color: {
        brand: "bg-brand-tint text-brand-text",
        neutral: "bg-muted text-foreground-2",
        inverse: "bg-inverse text-inverse-foreground",
      },
      shape: { circle: "rounded-full", square: "rounded-lg" },
    },
    defaultVariants: { size: "md", color: "brand", shape: "circle" },
  }
)

const statusClasses = {
  online: "bg-success-dot",
  away: "bg-warning-dot",
  offline: "bg-border-strong",
} as const

const statusLabel = { online: "online", away: "ausente", offline: "offline" } as const

interface AvatarProps
  extends Omit<React.ComponentProps<"span">, "color">,
    VariantProps<typeof avatarVariants> {
  src?: string
  /** Nome da pessoa; vira `aria-label` (com o status, se houver). */
  name?: string
  status?: keyof typeof statusClasses
  /** Iniciais ou ícone exibidos sem imagem. */
  children?: React.ReactNode
}

function AvatarImpl({ size, color, shape, src, name, status, className, children, ...props }: AvatarProps) {
  const label = name ? (status ? `${name}, ${statusLabel[status]}` : name) : undefined
  return (
    <span
      data-slot="avatar"
      role={label ? "img" : undefined}
      aria-label={label}
      className={cn(avatarVariants({ size, color, shape }), className)}
      {...props}
    >
      <AvatarPrimitive.Root className="flex size-full items-center justify-center overflow-hidden rounded-[inherit]">
        {src ? <AvatarPrimitive.Image src={src} alt="" className="size-full object-cover" /> : null}
        <AvatarPrimitive.Fallback
          delayMs={src ? 300 : 0}
          aria-hidden={label ? true : undefined}
          className="flex size-full items-center justify-center [&_svg]:size-[45%]"
        >
          {children}
        </AvatarPrimitive.Fallback>
      </AvatarPrimitive.Root>
      {status ? (
        <span
          aria-hidden="true"
          className={cn(
            "absolute -right-px -bottom-px size-[32%] min-h-[9px] min-w-[9px] rounded-full border-2 border-card",
            statusClasses[status]
          )}
        />
      ) : null}
    </span>
  )
}

interface AvatarGroupProps extends React.ComponentProps<"div"> {
  /** Quantas pessoas a mais além das exibidas ("+N"). */
  extra?: number
  size?: VariantProps<typeof avatarVariants>["size"]
}

/** Referência: `.av-group` — sobreposição de -8px e anel de 2px na cor do card. */
function AvatarGroupImpl({ className, children, extra, size = "sm", ...props }: AvatarGroupProps) {
  return (
    <div
      data-slot="avatar-group"
      role="group"
      className={cn(
        "flex items-center [&>[data-slot=avatar]]:ring-2 [&>[data-slot=avatar]]:ring-card [&>[data-slot=avatar]+[data-slot=avatar]]:-ml-2",
        className
      )}
      {...props}
    >
      {children}
      {extra ? (
        <Avatar size={size} color="neutral" aria-label={`mais ${extra}`} role="img">
          +{extra}
        </Avatar>
      ) : null}
    </div>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Avatar = withRef(AvatarImpl, "Avatar")
const AvatarGroup = withRef(AvatarGroupImpl, "AvatarGroup")

export { Avatar, AvatarGroup, avatarVariants }
export type { AvatarProps, AvatarGroupProps }
