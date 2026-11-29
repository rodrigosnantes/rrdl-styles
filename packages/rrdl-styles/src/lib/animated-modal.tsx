import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { cn } from "@/lib/utils"
import { RrdlMotion, overlayMotion } from "@/lib/motion"

/** Referência: `.overlay` (a animação vem do motion). Mesmo valor de `overlayClasses` do dialog. */
const overlayClasses = "fixed inset-0 z-50 bg-backdrop"

interface ModalPrimitives {
  Portal: React.ElementType
  Overlay: React.ElementType
  Content: React.ElementType
}

interface AnimatedModalProps extends Record<string, unknown> {
  /** Estado do Root do rrdl (`null` fora dele). */
  open: boolean | null
  primitives: ModalPrimitives
  overlaySlot: string
  contentClassName: string
  /** Classes extras para o modo sem animação (fora de um Root do rrdl). */
  fallbackClassName?: string
  contentMotion: Record<string, unknown>
  children?: React.ReactNode
}

/**
 * Overlay + conteúdo com entrada e saída animadas (Dialog, AlertDialog, Sheet).
 * Usa `forceMount` do Radix dentro de `AnimatePresence`, para o conteúdo ficar
 * montado enquanto a animação de saída roda.
 */
export function AnimatedModal({
  open,
  primitives: { Portal, Overlay, Content },
  overlaySlot,
  contentClassName,
  fallbackClassName,
  contentMotion,
  children,
  ...contentProps
}: AnimatedModalProps) {
  if (open === null) {
    return (
      <Portal>
        <Overlay data-slot={overlaySlot} className={overlayClasses} />
        <Content className={cn(contentClassName, fallbackClassName)} {...contentProps}>
          {children}
        </Content>
      </Portal>
    )
  }
  return (
    <RrdlMotion>
      <AnimatePresence>
        {open ? (
          <Portal forceMount key="modal">
            <Overlay forceMount asChild>
              <motion.div data-slot={overlaySlot} className={overlayClasses} {...overlayMotion} />
            </Overlay>
            <Content forceMount asChild {...contentProps}>
              <motion.div className={contentClassName} {...contentMotion}>
                {children}
              </motion.div>
            </Content>
          </Portal>
        ) : null}
      </AnimatePresence>
    </RrdlMotion>
  )
}
