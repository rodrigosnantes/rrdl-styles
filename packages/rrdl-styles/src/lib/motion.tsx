import * as React from "react"
import { MotionConfig, type Transition } from "motion/react"

/**
 * Animações do rrdl-styles (motion.dev, peerDependency `motion`).
 *
 * - Presets de mola e duração, para todos os componentes se moverem igual.
 * - `useControllableOpen` + `createOpenContext`: o Root (Dialog, Popover…) guarda
 *   o estado `open` e o conteúdo usa `AnimatePresence` com `forceMount` do Radix,
 *   para ter animação de saída.
 * - `RrdlMotion`: respeita `prefers-reduced-motion` (só opacidade, sem movimento).
 */

/** Molas: `snappy` para popovers/menus, `smooth` para dialogs, `bouncy` para indicadores. */
export const springs = {
  snappy: { type: "spring", stiffness: 520, damping: 36, mass: 0.7 },
  smooth: { type: "spring", stiffness: 380, damping: 32, mass: 0.9 },
  bouncy: { type: "spring", stiffness: 500, damping: 30, mass: 0.8 },
} satisfies Record<string, Transition>

/** Fades curtos (overlay, saída). */
export const fades = {
  in: { duration: 0.18, ease: [0.2, 0, 0, 1] },
  out: { duration: 0.12, ease: [0.4, 0, 1, 1] },
} satisfies Record<string, Transition>

/** Respeita a preferência do sistema por menos movimento. */
export function RrdlMotion({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

interface ControllableOpenProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

/** Estado `open` controlado ou não, como no Radix. */
export function useControllableOpen({ open, defaultOpen, onOpenChange }: ControllableOpenProps) {
  const [inner, setInner] = React.useState(defaultOpen ?? false)
  const controlled = open !== undefined
  const current = controlled ? open : inner
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!controlled) setInner(next)
      onOpenChange?.(next)
    },
    [controlled, onOpenChange]
  )
  return [current, setOpen] as const
}

/**
 * Contexto do estado `open` entre Root e Content. Fora de um Root do rrdl
 * (ex.: Radix puro), `useOpen()` devolve `null` e o conteúdo cai no
 * comportamento padrão do Radix (sem animação de saída).
 */
export function createOpenContext(displayName: string) {
  const Context = React.createContext<boolean | null>(null)
  Context.displayName = displayName
  return { Provider: Context.Provider, useOpen: () => React.useContext(Context) }
}

/** Entrada/saída de popovers e menus: escala a partir da origem do gatilho. */
export const floatingMotion = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1, transition: springs.snappy },
  exit: { opacity: 0, scale: 0.97, transition: fades.out },
}

/** Overlay escuro dos dialogs e sheets. */
export const overlayMotion = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: fades.in },
  exit: { opacity: 0, transition: fades.out },
}
