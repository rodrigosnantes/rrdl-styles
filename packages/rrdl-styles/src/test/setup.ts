import "@testing-library/jest-dom/vitest"
import { MotionGlobalConfig } from "motion/react"

// Testes não esperam animações: entradas e saídas do motion terminam na hora.
MotionGlobalConfig.skipAnimations = true

// jsdom não implementa algumas APIs usadas pelos primitivos Radix.
class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver ??= ResizeObserverMock as unknown as typeof ResizeObserver
window.matchMedia ??= ((query: string) => ({
  matches: false,
  media: query,
  onchange: null,
  addListener() {},
  removeListener() {},
  addEventListener() {},
  removeEventListener() {},
  dispatchEvent: () => false,
})) as unknown as typeof window.matchMedia
Element.prototype.scrollIntoView ??= function () {}
Element.prototype.hasPointerCapture ??= () => false
Element.prototype.releasePointerCapture ??= () => {}
