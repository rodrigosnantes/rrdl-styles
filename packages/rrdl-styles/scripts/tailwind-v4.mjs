/**
 * Roda a CLI do Tailwind v4 (`@tailwindcss/cli`) com os argumentos recebidos.
 *
 * O pacote também tem o Tailwind v3 (alias `tailwindcss-v3`, usado por
 * build-components-css.mjs), e os dois declaram o binário `tailwindcss`:
 * qual deles fica em node_modules/.bin depende da ordem de instalação.
 * Este script resolve a CLI v4 pelo pacote, sem depender do .bin.
 */
import { createRequire } from "node:module"
import path from "node:path"
import { pathToFileURL } from "node:url"

const require = createRequire(import.meta.url)
const pkgPath = require.resolve("@tailwindcss/cli/package.json")
const { bin } = require(pkgPath)
await import(pathToFileURL(path.join(path.dirname(pkgPath), bin.tailwindcss)).href)
