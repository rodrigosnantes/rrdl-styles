import * as React from "react"
import { Check, Copy } from "lucide-react"
import { IconButton, cn, toast } from "rrdl-styles"

/** Copia texto e mostra um toast curto. */
export function useCopy() {
  const [copied, setCopied] = React.useState(false)
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      toast.success("Copiado para a área de transferência", { duration: 1800 })
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      toast.error("Não foi possível copiar")
    }
  }
  return { copied, copy }
}

export function CopyButton({ text, className }: { text: () => string; className?: string }) {
  const { copied, copy } = useCopy()
  return (
    <IconButton
      label={copied ? "Copiado" : "Copiar código"}
      size="icon-sm"
      className={cn("bg-card/80 backdrop-blur-sm", className)}
      onClick={() => copy(text())}
    >
      {copied ? <Check size={15} strokeWidth={2.2} aria-hidden="true" /> : <Copy size={15} strokeWidth={1.75} aria-hidden="true" />}
    </IconButton>
  )
}

/** `<pre>` das páginas MDX (já destacado pelo Shiki) com botão copiar. */
export function Pre(props: React.ComponentProps<"pre">) {
  const ref = React.useRef<HTMLPreElement>(null)
  const lang = (props as { "data-language"?: string })["data-language"]
  return (
    <div className="group/code relative my-5 overflow-hidden rounded-xl border border-border bg-card">
      {lang ? (
        <div className="flex h-9 items-center border-b border-border px-4 font-mono text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
          {lang}
        </div>
      ) : null}
      <pre
        {...props}
        ref={ref}
        className={cn(props.className, "m-0 overflow-x-auto px-4 py-3.5 [scrollbar-width:thin]")}
        style={{ ...props.style, backgroundColor: "transparent" }}
      />
      <CopyButton
        text={() => ref.current?.textContent ?? ""}
        className={cn("absolute right-2", lang ? "top-[42px]" : "top-2", "opacity-0 transition-opacity group-hover/code:opacity-100 focus-visible:opacity-100")}
      />
    </div>
  )
}

/** Bloco de código a partir de HTML já destacado (usado pelos exemplos). */
export function HighlightedCode({ html, code, maxHeight }: { html: string; code: string; maxHeight?: number }) {
  return (
    <div className="group/code relative">
      <div
        className="overflow-auto px-4 py-3.5 [scrollbar-width:thin] [&_pre]:m-0"
        style={{ maxHeight }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <CopyButton text={() => code} className="absolute top-2 right-2" />
    </div>
  )
}
