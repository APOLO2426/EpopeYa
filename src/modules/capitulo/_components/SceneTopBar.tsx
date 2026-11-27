import { X } from "lucide-react"

type SceneTopBarProps = {
  title: string
  subtitle?: string | null
  onExit: () => void
}

export function SceneTopBar({ title, subtitle, onExit }: SceneTopBarProps) {
  return (
    <div className="absolute inset-x-0 top-0 z-20 flex items-center gap-3 bg-gradient-to-b from-foreground/80 to-transparent px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-8 text-primary-foreground">
      <button
        type="button"
        onClick={onExit}
        aria-label="Salir del capítulo"
        className="flex size-11 shrink-0 items-center justify-center rounded-full bg-foreground/40 backdrop-blur transition-colors outline-none hover:bg-foreground/60 focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <X className="size-5" />
      </button>
      <div className="flex min-w-0 flex-col">
        <span className="truncate text-sm font-semibold">{title}</span>
        {subtitle && (
          <span className="truncate text-xs text-primary-foreground/80">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  )
}
