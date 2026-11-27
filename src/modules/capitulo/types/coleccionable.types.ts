import { z } from "zod"

// Refleja public.coleccionable
export const coleccionableSchema = z.object({
  id: z.uuid(),
  capitulo_id: z.uuid().nullable(),
  nombre: z.string(),
  descripcion: z.string().nullable(),
  rareza: z.enum(["comun", "rara", "epica", "legendaria"]).nullable(),
  tipo: z.enum(["historia", "gachapon", "cartas"]).nullable(),
  imagen_url: z.string().nullable(),
  modelo_3d: z.string().nullable(),
})

export type Coleccionable = z.infer<typeof coleccionableSchema>
