import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

/**
 * tailwind-merge precisa conhecer os tokens próprios (raio "hero", sombras e
 * tamanhos de texto arbitrários) para não descartar classes válidas.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ["hero"],
      shadow: ["xs", "lg"],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
