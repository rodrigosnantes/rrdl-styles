import * as React from "react"

import { cn } from "@/lib/utils"
import { withRef } from "@/lib/with-ref"

/**
 * Bloco de carregamento em `muted` pulsando. Copie a forma do conteúdo real
 * (mesmas alturas e raios: texto 14px ≈ h-3.5, input h-11 rounded-lg…).
 * É decorativo: anuncie o carregamento no contêiner com `aria-busy`.
 */
function SkeletonImpl({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Skeleton = withRef(SkeletonImpl, "Skeleton")

export { Skeleton }
