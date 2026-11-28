import * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

/** Referência: `.sw` — trilho 40×24, botão de 18px, deslocamento de 16px. */
function Switch({ className, ...props }: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer relative inline-flex h-6 w-10 shrink-0 cursor-pointer items-center rounded-full bg-border-strong",
        "transition-colors duration-150 data-[state=checked]:bg-primary",
        "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
        "disabled:cursor-not-allowed disabled:opacity-45",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block size-[18px] translate-x-[3px] rounded-full bg-white shadow-[var(--shadow-thumb)]",
          "transition-transform duration-150 data-[state=checked]:translate-x-[19px]"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
