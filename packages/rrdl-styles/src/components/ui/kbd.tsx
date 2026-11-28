import * as React from "react"

import { cn } from "@/lib/utils"

/** Referência: `.kbd` */
function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "inline-flex items-center rounded-[6px] border border-border px-1.5 py-0.5",
        "font-mono text-[11px] font-medium leading-none text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Kbd }
