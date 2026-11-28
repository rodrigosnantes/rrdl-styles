import * as React from "react"

/** Breakpoints do rrdl-styles. */
export const BREAKPOINTS = { mobile: 640, sidebar: 1024 } as const

/** `true` enquanto a media query casar. Seguro para SSR (retorna `false` no servidor). */
export function useMediaQuery(query: string): boolean {
  const subscribe = React.useCallback(
    (cb: () => void) => {
      if (typeof window === "undefined" || !window.matchMedia) return () => {}
      const mql = window.matchMedia(query)
      mql.addEventListener("change", cb)
      return () => mql.removeEventListener("change", cb)
    },
    [query]
  )
  return React.useSyncExternalStore(
    subscribe,
    () => (typeof window !== "undefined" && window.matchMedia ? window.matchMedia(query).matches : false),
    () => false
  )
}

/** Abaixo de 1024px a sidebar vira gaveta. */
export function useIsBelowSidebarBreakpoint() {
  return useMediaQuery(`(max-width: ${BREAKPOINTS.sidebar - 1}px)`)
}

/** Abaixo de 640px (mobile). */
export function useIsMobile() {
  return useMediaQuery(`(max-width: ${BREAKPOINTS.mobile - 1}px)`)
}
