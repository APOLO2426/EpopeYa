import { cn } from "@/lib/utils"
import type { EmailAuthMode } from "../types/auth.types"

const options: { mode: EmailAuthMode; label: string }[] = [
  { mode: "login", label: "Iniciar sesión" },
  { mode: "register", label: "Crear cuenta" },
]

type AuthModeTabsProps = {
  mode: EmailAuthMode
  onChange: (mode: EmailAuthMode) => void
}

// Control segmentado: deja visible la otra opcion sin enlaces escondidos.
export function AuthModeTabs({ mode, onChange }: AuthModeTabsProps) {
  return (
    <div
      role="group"
      aria-label="Tipo de acceso"
      className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1"
    >
      {options.map((option) => (
        <button
          key={option.mode}
          type="button"
          aria-pressed={mode === option.mode}
          onClick={() => onChange(option.mode)}
          className={cn(
            "h-10 rounded-md text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
            mode === option.mode
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
