import { Avatar, Badge, HoverCard, HoverCardContent, HoverCardTrigger } from "rrdl-styles"

export default function Example() {
  return (
    <p className="m-0 text-sm text-foreground-2">
      Atribuído a{" "}
      <HoverCard>
        <HoverCardTrigger asChild>
          <a href="#marina" onClick={(e) => e.preventDefault()} className="font-medium text-brand-link">
            @marina
          </a>
        </HoverCardTrigger>
        <HoverCardContent>
          <div className="flex gap-3">
            <Avatar status="online">MC</Avatar>
            <div>
              <div className="text-sm font-semibold text-foreground">Marina Costa</div>
              <div className="text-[13px] text-muted-foreground">Product designer · Time Atlas</div>
              <Badge variant="success" dot className="mt-2">Disponível</Badge>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>{" "}
      há 2 dias.
    </p>
  )
}
