import { useState } from "react"
import { Landmark } from "lucide-react"

type SceneBackdropProps = {
  src: string | null
  alt: string
}

// Ilustracion de fondo. Si falta o falla, muestra un fondo neutro con icono.
export function SceneBackdrop({ src, alt }: SceneBackdropProps) {
  const [hasError, setHasError] = useState(false)

  if (!src || hasError) {
    return (
      <div
        className="absolute inset-0 flex items-start justify-center bg-gradient-to-b from-primary to-foreground pt-[30%]"
        aria-hidden="true"
      >
        <Landmark className="size-16 text-primary-foreground/30" />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
      className="absolute inset-0 size-full animate-in object-cover duration-500 fade-in motion-reduce:animate-none"
    />
  )
}
