# MEMORY.md - modulo eras
Sin spec en `specs/`: se implemento segun lo pedido por el usuario.

## Estructura
- `types/eras.types.ts`: zod `eraSchema` (id slug, orden, nombre, disponible) y tipo `Era`.
- `utils/erasCatalog.ts`: catalogo oficial fijo (5 eras). Sin services: no hay tabla de eras en la BD.
- `hooks/useEras.ts`: eras ordenadas y `selectEra` (solo dispara si la era esta disponible).
- `_components/EraCard.tsx`: tarjeta; bloqueada = deshabilitada, icono Lock, "Proximamente".
- `eras.tsx`: lista mobile-first. Recibe `onSelectEra`.

## Decisiones
- Eras oficiales: raices-precoloniales, la-plata-colonial, el-grito-de-la-fundacion (UNICA disponible, tendra el capitulo 1), la-capital-en-disputa, sucre-moderna-y-patrimonio-vivo.
- `capitulo.era` (text) deberia guardar el id slug de la era.
- Disponibilidad hoy es un flag del catalogo, no depende de la BD.

## Pendiente
- Modulo de capitulos (capitulo 1 en "el-grito-de-la-fundacion"). Hoy App.tsx muestra un placeholder al elegirla.
- Sin router: la navegacion usa estado local en `App.tsx`.
- Si las eras deben gestionarse desde la BD, crear tabla `era` (preguntar antes).
