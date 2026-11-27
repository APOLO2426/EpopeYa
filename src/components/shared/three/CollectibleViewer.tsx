import { Suspense, useEffect, useState } from "react"
import { OrbitControls } from "@react-three/drei"
import { Canvas } from "@react-three/fiber"
import { Hand, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { modelRegistry } from "./modelRegistry"

type CollectibleViewerProps = {
  modelKey: string
  nombre: string
  descripcion: string | null
  rareza: string | null
  onClose: () => void
}

const rarezaLabel: Record<string, string> = {
  comun: "Común",
  rara: "Rara",
  epica: "Épica",
  legendaria: "Legendaria",
}

// Visor 3D a pantalla completa: girar, acercar y accion del modelo.
// Se carga con React.lazy para no sumar three.js al bundle inicial.
export function CollectibleViewer({
  modelKey,
  nombre,
  descripcion,
  rareza,
  onClose,
}: CollectibleViewerProps) {
  const entry = modelRegistry[modelKey]
  const ActionIcon = entry?.actionIcon
  const [actionCount, setActionCount] = useState(0)

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="collectible-viewer-title"
      className="fixed inset-0 z-50 flex animate-in flex-col bg-gradient-to-b from-primary to-foreground text-primary-foreground duration-300 fade-in motion-reduce:animate-none"
    >
      <header className="z-10 flex items-start gap-3 px-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          {rareza && (
            <span className="w-fit rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
              {rarezaLabel[rareza] ?? rareza}
            </span>
          )}
          <h2
            id="collectible-viewer-title"
            className="text-xl leading-tight font-bold"
          >
            {nombre}
          </h2>
          {descripcion && (
            <p className="text-sm text-primary-foreground/80">{descripcion}</p>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar visor 3D"
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-foreground/40 backdrop-blur transition-colors outline-none hover:bg-foreground/60 focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <X className="size-5" />
        </button>
      </header>

      <div className="relative min-h-0 flex-1">
        {entry ? (
          <Canvas
            dpr={[1, 2]}
            camera={{
              position: entry.cameraPosition,
              fov: 45,
              near: 0.1,
              far: 100,
            }}
            gl={{ antialias: true, alpha: true }}
            onCreated={({ gl }) => {
              gl.toneMappingExposure = 1.1
            }}
            fallback={
              <p className="p-6 text-center text-sm">
                Tu dispositivo no puede mostrar modelos 3D.
              </p>
            }
            aria-label={`Modelo 3D de ${nombre}`}
          >
            <ambientLight color="#ffe8c2" intensity={0.55} />
            <directionalLight
              color="#ffd082"
              intensity={2.3}
              position={[4, 6, 4]}
            />
            <directionalLight
              color="#93c5fd"
              intensity={0.7}
              position={[-4, 2, -3]}
            />
            <Suspense fallback={null}>
              <entry.Component actionCount={actionCount} />
            </Suspense>
            <OrbitControls
              target={entry.target}
              enableDamping
              enablePan={false}
              minDistance={2.8}
              maxDistance={9}
            />
          </Canvas>
        ) : (
          <p className="p-6 text-center text-sm">
            Este modelo 3D aún no está disponible.
          </p>
        )}
      </div>

      <footer className="z-10 flex flex-col items-center gap-3 px-4 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <p className="flex items-center gap-1.5 text-xs text-primary-foreground/70">
          <Hand className="size-3.5" aria-hidden="true" />
          Arrastra para girar · Pellizca para acercar
        </p>
        {entry?.actionLabel && (
          <Button
            size="lg"
            variant="secondary"
            className="h-12 w-full max-w-sm text-base"
            onClick={() => setActionCount((prev) => prev + 1)}
          >
            {ActionIcon && <ActionIcon />}
            {entry.actionLabel}
          </Button>
        )}
      </footer>
    </div>
  )
}
