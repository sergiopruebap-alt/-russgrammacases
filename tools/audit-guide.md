# Guía de auditoría de ejercicios («doble respuesta correcta»)

App «Падежи·Trainer» (Kalinka): ejercicios para aprender los casos del ruso (A1–B2). En los ejercicios con
opciones, el alumno ve la respuesta correcta mezclada con 1–3 «opciones erróneas» (trampas). El autor de la
app detectó ejercicios con **dos respuestas correctas**: una trampa que también era válida. Ya se eliminaron
las trampas idénticas a la respuesta; tu trabajo es encontrar las que **sin ser idénticas** también son
correctas, o cualquier otro defecto del ítem.

## Hoja

`build/audit/items-<n>.tsv`, un ítem por línea, columnas separadas por tabulador:

| id | tipo | pregunta | respuesta correcta | opciones erróneas | explicación | ejercicio |
|---|---|---|---|---|---|---|

- `pregunta`: lo que ve el alumno (___ es el hueco; entre paréntesis va la palabra que hay que transformar).
- `respuesta correcta`: lo que la app acepta. En tipo CLASIFICAR es la columna donde va la palabra.
- `opciones erróneas`: lo que la app muestra como distractores y califica como mal (separadas por ✗).

## Qué buscas (en este orden)

- **A · Doble respuesta correcta**: alguna opción errónea es también una respuesta correcta o aceptable para
  la pregunta tal como está planteada (ruso estándar, nivel A1–B2, teniendo en cuenta la pista entre
  paréntesis y la explicación). Casos típicos: formas iguales salvo la `ё`; dos casos que encajan igual
  («ждать» + gen. o ac.); dos preposiciones igual de válidas; tiempo/aspecto ambos posibles; la pregunta
  admite dos interpretaciones.
- **B · Respuesta rechazada**: existe otra respuesta natural que un alumno escribiría en el modo de teclado y
  la app marcaría mal sin motivo (p. ej. con `ё` o sin ella NO cuenta: la app exige la forma exacta; piensa
  en variantes léxicas o gramaticales igual de correctas). Solo casos claros.
- **C · Respuesta oficial incorrecta**: la respuesta que la app da por buena tiene un error de gramática,
  ortografía o no corresponde a la pregunta.
- **D · Clasificación ambigua** (tipo CLASIFICAR): la palabra también podría ir legítimamente en otra
  columna, o está en la columna equivocada.
- **E · Ítem defectuoso**: hueco ambiguo, pista que no cuadra, explicación que se contradice con la respuesta.

Qué **no** reportar: distractores claramente erróneos por mucho que parezcan verosímiles (es su función);
imprecisiones de estilo de la explicación; la falta de una opción más. Si el ítem está bien, no lo menciones.

## Entrega

Archivo `build/audit/<hoja>.fix.tsv` con una línea por problema, tabuladores entre columnas:

```
id<TAB>letra (A–E)<TAB>opción o respuesta en cuestión<TAB>por qué es un problema<TAB>corrección sugerida
A1PREP[5].0	A	лесом	Encajaría si la frase fuera instrumental… (ejemplo)	Sustituir por «леса»
```

- `id`: tal cual aparece en la hoja (p. ej. `A1NOM[1].7`, `EXAM.3`).
- `corrección sugerida`: para A, una trampa nueva claramente errónea (o «aceptar también: …» si de verdad
  ambas son correctas); para B, la forma que debería aceptarse; para C/D, la respuesta correcta.
- Texto ruso exacto, sin tabuladores dentro de los campos.

Si no hay problemas en tu hoja, escribe un archivo con una única línea de comentario `# sin problemas`.

## Límites estrictos

- Solo lees la hoja y escribes tu archivo `.fix.tsv`. No modifiques ningún otro archivo del proyecto.
- No ejecutes nada dentro de `tools/`. No uses `git`. Escribe el archivo con la herramienta Write (UTF-8).

## Informe final (breve, en español)

1. Nº de problemas por letra (A–E) en tu hoja.
2. Los casos A (doble respuesta correcta) uno por uno: id, opción y motivo en una línea.
3. Patrones sistemáticos, si los hay (p. ej. «todo el ejercicio X admite también…»).
