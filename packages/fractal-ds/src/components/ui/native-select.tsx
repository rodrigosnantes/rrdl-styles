import * as React from "react"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { inputBaseClasses } from "@/components/ui/input"

/** Referência: `select.inp` + `.chev`. Para listas curtas. */
function NativeSelect({ className, wrapperClassName, ...props }: React.ComponentProps<"select"> & { wrapperClassName?: string }) {
  return (
    <div data-slot="native-select" className={cn("relative w-full min-w-0", wrapperClassName)}>
      <select
        className={cn(inputBaseClasses, "cursor-pointer appearance-none pr-10 disabled:cursor-not-allowed", className)}
        {...props}
      />
      <ChevronDown
        aria-hidden="true"
        size={16}
        strokeWidth={2}
        className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-icon"
      />
    </div>
  )
}

export { NativeSelect }
