import { LoaderCircle } from "lucide-react"

export function AuthLoader() {
  return (
    <div
      className="flex min-h-svh items-center justify-center"
      role="status"
      aria-label="Cargando"
    >
      <LoaderCircle className="size-8 animate-spin text-muted-foreground" />
    </div>
  )
}
