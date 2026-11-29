import * as React from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { withRef } from "@/lib/with-ref"
import { AnimatePresence, motion } from "motion/react"
import { RrdlMotion, fades, springs } from "@/lib/motion"

interface SaveBarProps extends Omit<React.ComponentProps<"div">, "children"> {
  /** Número de alterações não salvas. A barra só aparece quando > 0. */
  count: number
  onSave: () => void
  onDiscard: () => void
  saving?: boolean
  saveLabel?: string
  discardLabel?: string
  /** `fixed` (padrão) prende ao rodapé da tela; `static` para documentação. */
  position?: "fixed" | "static"
}

function pluralize(count: number) {
  return count === 1 ? "1 alteração não salva" : `${count} alterações não salvas`
}

/** Barra de "N alterações não salvas". Referência: `.savebar`. */
function SaveBarImpl({
  count,
  onSave,
  onDiscard,
  saving,
  saveLabel = "Salvar",
  discardLabel = "Descartar",
  position = "fixed",
  className,
  ...props
}: SaveBarProps) {
  // A posição fica no wrapper; o motion anima só a barra (o transform dela é do motion).
  return (
    <RrdlMotion>
      <AnimatePresence>
        {count > 0 ? (
          <div
            key="save-bar"
            className={cn(
              "z-40 inline-flex max-w-full",
              position === "fixed" &&
                "fixed bottom-6 left-1/2 -translate-x-1/2 max-sm:right-3 max-sm:left-3 max-sm:translate-x-0"
            )}
          >
            <SaveBarPanel
              count={count}
              onSave={onSave}
              onDiscard={onDiscard}
              saving={saving}
              saveLabel={saveLabel}
              discardLabel={discardLabel}
              className={className}
              {...props}
            />
          </div>
        ) : null}
      </AnimatePresence>
    </RrdlMotion>
  )
}

function SaveBarPanel({
  count,
  onSave,
  onDiscard,
  saving,
  saveLabel,
  discardLabel,
  className,
  ...props
}: Omit<SaveBarProps, "position">) {
  return (
    <motion.div
      data-slot="save-bar"
      role="status"
      className={cn(
        "inline-flex w-full max-w-full items-center gap-2 rounded-2xl bg-inverse py-2 pr-2 pl-[18px] text-inverse-foreground shadow-lg",
        className
      )}
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1, transition: springs.smooth }}
      exit={{ opacity: 0, y: 16, transition: fades.out }}
      {...(props as React.ComponentProps<typeof motion.div>)}
    >
      <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-savebar-dot" />
      <motion.span
        key={count}
        initial={{ opacity: 0.4, y: -3 }}
        animate={{ opacity: 1, y: 0 }}
        className="mr-2 min-w-0 flex-1 text-sm leading-snug font-medium"
      >
        {pluralize(count)}
      </motion.span>
      <button
        type="button"
        onClick={onDiscard}
        disabled={saving}
        className="h-10 shrink-0 cursor-pointer rounded-md border-0 bg-transparent px-3.5 text-sm font-medium text-inverse-muted focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-45"
      >
        {discardLabel}
      </button>
      <Button onClick={onSave} loading={saving} className="max-sm:h-10">
        {saveLabel}
      </Button>
    </motion.div>
  )
}

// React 18: repassa `ref` aos componentes (ver lib/with-ref).
const SaveBar = withRef(SaveBarImpl, "SaveBar")

export { SaveBar }
export type { SaveBarProps }
