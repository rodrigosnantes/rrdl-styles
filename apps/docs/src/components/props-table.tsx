import propsDocs from "virtual:rrdl-props"
import { Badge, useHorizontalOverflow } from "rrdl-styles"

/** Converte `código` e [links](url) de textos curtos em elementos. */
function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code key={i} className="rounded-[5px] bg-muted px-1 py-0.5 font-mono text-[12px] text-foreground">
              {part.slice(1, -1)}
            </code>
          )
        }
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
        if (link) {
          return (
            <a key={i} href={link[2]} target="_blank" rel="noreferrer" className="font-medium text-brand-link underline underline-offset-2">
              {link[1]}
            </a>
          )
        }
        return part
      })}
    </>
  )
}

interface PropsTableProps {
  /** Nome do componente exportado (ex.: "Button"). */
  of: string
  /** Texto exibido quando o componente só repassa props do Radix/HTML. */
  inherits?: string
}

/**
 * Tabela de props gerada dos tipos TypeScript da biblioteca no build.
 * Props herdadas de HTML/Radix não aparecem; use `inherits` para citá-las.
 */
export function PropsTable({ of, inherits }: PropsTableProps) {
  const doc = propsDocs[of]
  const props = doc?.props ?? []
  const [scrollRef, overflowing] = useHorizontalOverflow<HTMLDivElement>()

  return (
    <div className="not-prose my-6">
      {props.length > 0 ? (
        <div
          ref={scrollRef}
          tabIndex={overflowing ? 0 : undefined}
          role={overflowing ? "region" : undefined}
          aria-label={overflowing ? `Props de ${of}` : undefined}
          className="overflow-x-auto rounded-xl border border-border [scrollbar-width:thin] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring"
        >
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-surface-2">
                {["Prop", "Tipo", "Padrão", "Descrição"].map((h) => (
                  <th key={h} className="border-b border-border px-4 py-2.5 text-xs font-semibold tracking-[0.04em] text-muted-foreground uppercase">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {props.map((p) => (
                <tr key={p.name} className="border-b border-border last:border-b-0">
                  <td className="px-4 py-3 align-top whitespace-nowrap">
                    <code className="font-mono text-[13px] font-semibold text-foreground">{p.name}</code>
                    {p.required ? (
                      <Badge variant="brand" size="sm" className="ml-2 align-middle">
                        obrigatória
                      </Badge>
                    ) : null}
                  </td>
                  <td className="px-4 py-3 align-top">
                    <code className="font-mono text-[12.5px] break-words text-brand-text">{p.type}</code>
                  </td>
                  <td className="px-4 py-3 align-top">
                    {p.defaultValue != null ? (
                      <code className="font-mono text-[12.5px] text-foreground-2">{p.defaultValue}</code>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 align-top text-[13px] leading-relaxed text-foreground-2">
                    {p.description ? <RichText text={p.description} /> : <span className="text-muted-foreground">—</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {inherits ? (
        <p className="mt-3 mb-0 text-[13px] text-muted-foreground">
          {props.length > 0 ? "Além dessas, aceita " : "Aceita "}
          <RichText text={inherits} />
        </p>
      ) : null}
    </div>
  )
}
