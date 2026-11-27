import { useContinueFromConsequence } from "../hooks/useContinueFromConsequence"
import { useRegisterDecision } from "../hooks/useRegisterDecision"
import { useScenePlayback } from "../hooks/useScenePlayback"
import type { Escena } from "../types/capitulo.types"
import { ChapterCompletePanel } from "./ChapterCompletePanel"
import { ConsequencePanel } from "./ConsequencePanel"
import { DecisionPanel } from "./DecisionPanel"
import { NarrationPanel } from "./NarrationPanel"
import { SceneBackdrop } from "./SceneBackdrop"
import { SceneFrame } from "./SceneFrame"
import { SceneTopBar } from "./SceneTopBar"

type ScenePlayerProps = {
  escena: Escena
  capituloNombre: string
  onStartTrivia: () => void
  onExit: () => void
}

// Montar con key={escena.id} para reiniciar la lectura en cada escena.
export function ScenePlayer({
  escena,
  capituloNombre,
  onStartTrivia,
  onExit,
}: ScenePlayerProps) {
  const { step, advance } = useScenePlayback(escena)
  const decision = useRegisterDecision(escena.capitulo_id)
  const consequence = useContinueFromConsequence(escena.capitulo_id)
  const isReading = step !== "accion"

  return (
    <SceneFrame>
      <SceneBackdrop
        src={escena.asset_url}
        alt={escena.titulo ?? capituloNombre}
      />

      {/* Tocar la ilustracion tambien avanza la lectura */}
      {isReading && (
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={advance}
          className="absolute inset-0 z-10 cursor-pointer"
        />
      )}

      <SceneTopBar
        title={capituloNombre}
        subtitle={escena.titulo}
        onExit={onExit}
      />

      {step === "narrador" && escena.contenido_narrativo && (
        <NarrationPanel
          key="narrador"
          speaker="narrador"
          text={escena.contenido_narrativo}
          onAdvance={advance}
        />
      )}

      {step === "mascota" && escena.dialogo_mascota && (
        <NarrationPanel
          key="mascota"
          speaker="mascota"
          text={escena.dialogo_mascota}
          onAdvance={advance}
        />
      )}

      {step === "accion" && escena.es_final && (
        <ChapterCompletePanel onStartTrivia={onStartTrivia} onExit={onExit} />
      )}

      {step === "accion" && escena.es_consecuencia && (
        <ConsequencePanel
          onRetry={() => consequence.continueFromConsequence(escena.id)}
          isPending={consequence.isPending}
          errorMessage={consequence.errorMessage}
        />
      )}

      {step === "accion" && !escena.es_final && !escena.es_consecuencia && (
        <DecisionPanel
          options={escena.decision}
          onChoose={(opcionId) =>
            decision.registerDecision({ escenaId: escena.id, opcionId })
          }
          pendingOptionId={decision.pendingOptionId}
          isPending={decision.isPending}
          errorMessage={decision.errorMessage}
        />
      )}
    </SceneFrame>
  )
}
