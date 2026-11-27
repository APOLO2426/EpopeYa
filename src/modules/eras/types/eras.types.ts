import { z } from "zod"

// El id es el slug de la era. Cuando existan capitulos, capitulo.era guardara este id.
export const eraSchema = z.object({
  id: z.string().min(1),
  orden: z.number().int().positive(),
  nombre: z.string().min(1),
  disponible: z.boolean(),
})

export type Era = z.infer<typeof eraSchema>
