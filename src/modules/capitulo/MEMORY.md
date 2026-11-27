# MEMORY.md - modulo capitulo
Sin spec en `specs/`. Basado en lo pedido por el usuario y en `docs/agents_md_epopeya_development_specification.md`.

## Ciclo completo
Era -> ChapterIntro (portada) -> ScenePlayer (escenas) -> ChapterCompletePanel -> TriviaScreen -> TriviaResults -> volver a las eras.
- Portada: "Comenzar" / "Continuar" (iniciar_capitulo) o "Ir a la trivia" si el capitulo ya esta completado.
- Escena: lectura narrador -> chinchilla -> accion. Se avanza tocando el texto o la imagen. Accion = DecisionPanel (A/B), ConsequencePanel ("Volver a decidir") o ChapterCompletePanel.
- Trivia: una pregunta a la vez, retoma en la primera sin acertar. Incorrecta: marca la opcion y deja reintentar (gratis, sin revelar la correcta). Correcta: muestra +monedas y "Siguiente pregunta" / "Ver resultados". Al acertar con monedas se invalida `["auth","profile"]` para el header.
- La trivia solo se abre si progreso.estado = completado (el servidor tambien lo exige en completar_test).

## Estructura
- `types/capitulo.types.ts` (capitulo, escena, progreso, respuestas RPC) y `types/trivia.types.ts` (test, test_usuario, completar_test, AnswerFeedback).
- `services/`: getByEra, getEscenas, getProgreso, iniciar, registrarDecision, continuarConsecuencia, getTests, getTestsCompletados, completarTest.
- `hooks/`: uno por service (useChapterByEra, useChapterScenes, useChapterProgress, useStartChapter, useRegisterDecision, useContinueFromConsequence, useChapterTests, useCompletedTests, useAnswerTest) + orquestadores useChapterSession, useScenePlayback, useTriviaSession, usePreloadImages, useInvalidateProgress.
- `_components/`: escenas (SceneFrame, SceneBackdrop, SceneTopBar, ScenePanel, SpeakerBadge, NarrationPanel, DecisionPanel, ConsequencePanel, ChapterCompletePanel, ChapterIntro, ScenePlayer, InlineError) y `trivia/` (TriviaScreen, TriviaHeader, TriviaQuestion, TriviaOption, TriviaFeedbackBar, TriviaResults).
- `utils/`: chapterQueryKeys (+ profileQueryPrefix), getChapterErrorMessage.

## Decisiones
- El cliente nunca conoce respuestas correctas ni destinos: todo lo decide el servidor via RPC.
- Sin router: `capitulo.tsx` elige pantalla con estado local (isTriviaOpen) y useChapterSession.
- test no tiene columna de orden: se ordena por id (estable, no el orden de carga).
- Sin color de exito en la paleta: correcto = primary + secondary; incorrecto = destructive.

## Pendiente
- Verificar en navegador el ciclo completo (no probado).
- Reintento de trivia: hoy gratis. El doc dice que cuesta monedas: confirmar.
- Premio: hoy por pregunta (10 c/u). El doc dice al acertar todas: confirmar.
- Campana 3D: TriviaResults muestra "Proximamente". Falta coleccionable + modelo .glb.
- Orden de preguntas: si importa, agregar columna `orden` a test (migracion, preguntar).
