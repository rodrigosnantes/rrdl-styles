import * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { withRef } from "@/lib/with-ref"
import { motion } from "motion/react"
import { RrdlMotion, springs } from "@/lib/motion"

/** Referência: `.sw` — trilho 40×24, botão de 18px, deslocamento de 16px. */
function SwitchImpl({
  className,
  checked,
  defaultChecked,
  onCheckedChange,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  const [inner, setInner] = React.useState(defaultChecked ?? false)
  const on = checked ?? inner
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      checked={on}
      onCheckedChange={(next) => {
        if (checked === undefined) setInner(next)
        onCheckedChange?.(next)
      }}
      className={cn(
        "peer relative inline-flex h-6 w-10 shrink-0 cursor-pointer items-center rounded-full bg-border-strong",
        "transition-colors duration-150 data-[state=checked]:bg-primary",
        "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring",
        "disabled:cursor-not-allowed disabled:opacity-45",
        className
      )}
      {...props}
    >
      <RrdlMotion>
        <SwitchPrimitive.Thumb data-slot="switch-thumb" asChild>
          <motion.span
            className="pointer-events-none block size-[18px] rounded-full bg-white shadow-thumb"
            initial={false}
            animate={{ x: on ? 19 : 3 }}
            transition={springs.bouncy}
          />
        </SwitchPrimitive.Thumb>
      </RrdlMotion>
    </SwitchPrimitive.Root>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const Switch = withRef(SwitchImpl, "Switch")

export { Switch }
