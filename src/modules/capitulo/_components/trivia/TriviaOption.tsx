import { Check, LoaderCircle, X } from "lucide-react"
import { cn } from "@/lib/utils"

export type TriviaOptionState =
  "idle" | "pending" | "correct" | "incorrect" | "disabled"

type TriviaOptionProps = {
  letter: string
  text: string
  state: TriviaOptionState
  onSelect: () => void
}

const badgeIcon = {
  pending: <LoaderCircle className="size-4 animate-spin" />,
  correct: <Check className="size-4" />,
  incorrect: <X className="size-4" />,
} as const

export function TriviaOption({
  letter,
  text,
  state,
  onSelect,
}: TriviaOptionProps) {
  const isInteractive = state === "idle"

  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={!isInteractive}
      aria-label={
        state === "correct"
          ? `${text}. Respuesta correcta`
          : state === "incorrect"
            ? `${text}. Respuesta incorrecta`
            : text
      }
      className={cn(
        "flex min-h-14 w-full items-center gap-3 rounded-xl border-2 p-3 text-left text-sm leading-snug font-medium transition-all duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        state === "idle" &&
          "border-border/60 bg-card hover:border-primary active:scale-[0.99]",
        state === "pending" && "border-primary bg-card",
        state === "correct" &&
          "animate-in border-primary bg-secondary text-secondary-foreground duration-300 zoom-in-95 motion-reduce:animate-none",
        state === "incorrect" &&
          "animate-in border-destructive bg-destructive/10 duration-300 fade-in motion-reduce:animate-none",
        state === "disabled" && "border-border/40 bg-card opacity-50"
      )}
    >
      <span
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
          state === "incorrect"
            ? "bg-destructive text-background"
            : "bg-primary text-primary-foreground"
        )}
        aria-hidden="true"
      >
        {state === "pending" || state === "correct" || state === "incorrect"
          ? badgeIcon[state]
          : letter}
      </span>
      {text}
    </button>
  )
}
