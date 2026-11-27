# AGENTS.md - EpopeYa
EpopeYa (Crónicas interactivas de Sucre) es una aplicación web gamificada diseñada para conectar a los jóvenes y visitantes de Sucre, Bolivia, con su patrimonio histórico a través de narrativas interactivas, coleccionables en 3D y mecánicas de juego.

## Convenciones 

- Nombres de variables de la siguiente manera `nombreVariable`
- Nombres de servicios `service_modulo_methot`
- Nombres de funciones `funcionName`
- Nombres de hooks  `NameHook`
- Siempre que generes codigo siempre busca componetizar para cumplir con
  - codigo mantenible
  - codigo escalable
  - responsabilidad unica

- la fuente de verdad de las interfaces seran los types de cada modulo
- cuando crees componentes gestionalo de la siguiente manera:
  - si son utiles para todo el sistema crealo en `shared` de la carpeta `./src/components/`
  - si es un componente util unicamente dentro del modulo crealo en la carpeta `_components` del modulo respectivo
- usamos para cualquier icono la libreria lucide
- usamos shacdn para los componentes 
- ahora para los types usamos zod
- usamos tanstak query para el cache y si es necesario querys y mutatios
## Reglas

- Siempre revisa que no exista algo que ya hace algo que necesitas
- no modifiques codigo que ya funciona sin preguntar 
- no realices instalaciones sin preguntar
- siempre que acabes una modificacion o creacion actualiza su `MEMORY.md`
- los modulos que vayamos a realizar deben estar basados en:
  - `./docs/constitution.md`
  - `./specs/`

## Verificacion

al terminar con cualquier tarea debes darme un resumen de lo que hiciste