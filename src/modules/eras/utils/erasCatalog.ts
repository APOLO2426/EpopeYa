import { eraSchema, type Era } from "../types/eras.types"

// Catalogo oficial de eras. Por ahora solo "El grito de la fundación" esta
// disponible (contendra el primer capitulo).
export const erasCatalog: Era[] = eraSchema.array().parse([
  {
    id: "raices-precoloniales",
    orden: 1,
    nombre: "Raíces precoloniales",
    disponible: false,
  },
  {
    id: "la-plata-colonial",
    orden: 2,
    nombre: "La plata colonial",
    disponible: false,
  },
  {
    id: "el-grito-de-la-fundacion",
    orden: 3,
    nombre: "El grito de la fundación",
    disponible: true,
  },
  {
    id: "la-capital-en-disputa",
    orden: 4,
    nombre: "La capital en disputa",
    disponible: false,
  },
  {
    id: "sucre-moderna-y-patrimonio-vivo",
    orden: 5,
    nombre: "Sucre moderna y patrimonio vivo",
    disponible: false,
  },
])
