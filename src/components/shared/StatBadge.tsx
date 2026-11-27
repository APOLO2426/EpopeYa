import type { LucideIcon } from "lucide-react"

type StatBadgeProps = {
  icon: LucideIcon
  label: string
  value: number | null | undefined
}

// Contador compacto (icono + valor) para boletos, monedas, etc.
export function StatBadge({ icon: Icon, label, value }: StatBadgeProps) {
  return (
    <div
      className="flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-sm font-semibold text-secondary-foreground"
      title={label}
    >
      <Icon className="size-4" aria-hidden="true" />
      <span aria-label={`${label}: ${value ?? "cargando"}`}>
        {value ?? "–"}
      </span>
    </div>
  )
}
