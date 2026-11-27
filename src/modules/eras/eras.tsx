import { EraCard } from "./_components/EraCard"
import { useEras } from "./hooks/useEras"
import type { Era } from "./types/eras.types"

type ErasProps = {
  onSelectEra: (era: Era) => void
}

export function Eras({ onSelectEra }: ErasProps) {
  const { eras, selectEra } = useEras(onSelectEra)

  return (
    <section className="flex w-full animate-in flex-col gap-5 duration-300 fade-in motion-reduce:animate-none">
      <header className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold tracking-tight">Eras de Sucre</h2>
        <p className="text-sm text-muted-foreground">
          Elige una era para comenzar tu crónica.
        </p>
      </header>
      <ul className="flex flex-col gap-3">
        {eras.map((era) => (
          <li key={era.id}>
            <EraCard era={era} onSelect={selectEra} />
          </li>
        ))}
      </ul>
    </section>
  )
}
