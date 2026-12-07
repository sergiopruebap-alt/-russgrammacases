# Guía de revisión de traducciones (con contexto)

App «Падежи·Trainer» (Kalinka): ejercicios para aprender los casos del ruso (A1–B2). El original está en
español. Las traducciones (EN, RU, AR) las hicieron traductores automáticos y ya pasaron una validación de
**forma**: ids completos, texto ruso intacto, sin restos de español, sin etiquetas HTML. Lo que falta es la
revisión de **sentido**: son notas telegráficas y una palabra española polisémica pudo traducirse con el
sentido equivocado. Ejemplo real ya encontrado:

```
id 1038   español: Masc.: +ом. перед = antes de.        ejercicio: «Перед завтраком я принимаю душ»
          inglés:  Masc.: +ом. перед = in front of.     ← MAL: es «antes del desayuno», not «delante de»
```

El validador automático no puede detectar esto. Tú sí, porque ves el ejercicio.

## Qué revisas

Hoja `<idioma>-<bloque><n>.tsv` con una línea por texto y cinco columnas separadas por tabulador:

| id | tipo | contexto | español | traducción |
|---|---|---|---|---|
| 1038 | EXPLICACIÓN tras responder | Перед ___ (завтрак) я принимаю душ. → завтраком | Masc.: +ом. перед = antes de. | Masc.: +ом. перед = in front of. |

`tipo` dice qué es el texto (título, pista entre paréntesis, opción, explicación…) y `contexto` muestra el
ejercicio donde aparece: pregunta → respuesta correcta. Úsalo para decidir el sentido.

Para cada línea pregúntate: **¿la traducción dice lo mismo que el español en ese ejercicio, y es correcto
como afirmación sobre el ruso, y suena natural en el idioma?**

## Qué corregir (por orden de importancia)

1. **Errores de sentido**: palabra polisémica con el sentido equivocado (tiempo = time/weather; capital;
   ser/estar; antes de / delante de; instrumento = herramienta / uso del instrumental…), negación cambiada,
   nombre de caso equivocado, regla invertida, sujeto y objeto intercambiados.
2. **Notas que solo tenían sentido en español** (sobre todo en RU): el original explica una palabra rusa
   con su traducción al español (`под = debajo de.`) y la traducción se volvió tautológica (`под = под.`).
   → reescribe con una definición breve en el idioma destino (`под = внизу чего-либо.`).
3. **Terminología** distinta del glosario de la guía del idioma (`tools/guide-<idioma>.md`) o de otras
   líneas del mismo bloque.
4. Restos de español, cifras orientales en árabe, caracteres extraños, erratas.
5. Frases claramente poco naturales o con gramática rota en el idioma destino.

Lo que **no** se toca: preferencias de estilo, sinónimos válidos, formato de la puntuación, mayúsculas de
títulos. Si la traducción es correcta, déjala. El objetivo es un archivo de correcciones pequeño y preciso,
no una reescritura.

## Cómo entregas las correcciones

Archivo `build/i18n/review/<idioma>-<bloque>.fix.tsv`, una línea por texto corregido:

```
id<TAB>traducción corregida<TAB>motivo breve en español
1038	Masc.: +ом. перед = before.	"antes de" era temporal: перед завтраком = antes del desayuno
```

Reglas de la columna «traducción corregida»:

- Copia el texto ruso del español **idéntico, carácter a carácter** (letras, `ё`, mayúsculas, comillas).
- Conserva `→` `⚠️` `+` `=` `/` `;` `:` `(` `)` `-` y el punto final. Misma brevedad que el original.
- Sin tabuladores dentro del texto ni etiquetas HTML. El motivo va en la tercera columna, sin tabuladores.

Valida hasta que no haya problemas (la validación comprueba ids, texto ruso intacto, restos de español):

```
cd "/c/Users/Sergio Grata/Desktop/appKALINKA" && node tools/review-apply.js <idioma> build/i18n/review/<idioma>-<bloque>.fix.tsv --check
```

**Usa siempre `--check`.** No ejecutes el comando sin `--check`: el coordinador aplica todas las
correcciones al final para que los revisores no se pisen.

## Teoría (HTML)

Si tu asignación incluye archivos de `build/i18n/theory/<idioma>/`, revísalos también: lee el original
`build/i18n/theory/es/<archivo>` y la traducción línea a línea y corrige **en el mismo archivo de
traducción**, con la herramienta Edit y tocando solo el texto traducido (nunca etiquetas, atributos ni lo
que haya dentro de `<span class="ru">…</span>`). Después valida:

```
cd "/c/Users/Sergio Grata/Desktop/appKALINKA" && node tools/qa.js <idioma> --html build/i18n/theory/es build/i18n/theory/<idioma>
```

Debe terminar con 0 errores. Anota en tu informe qué cambiaste en la teoría.

## Errores del original en español

Si ves un **error factual claro** en el original español (terminación equivocada, caso equivocado, afirmación
falsa sobre el ruso), no lo "arregles" en la traducción: apúntalo en
`build/i18n/review/<idioma>-<bloque>.notes.md` con `id · texto español · qué está mal · corrección sugerida`.
Solo errores claros, no imprecisiones de estilo.

## Límites estrictos

- No ejecutes `tools/packets.js`, `tools/merge.js` ni `tools/build.js`.
- No modifiques nada dentro de `build/i18n/out/`, `build/i18n/packets/`, ni `src.json`.
- No modifiques hojas, correcciones ni notas de otros bloques o idiomas.
- No uses `git`.

## Informe final (breve)

1. Cuántas líneas corregiste en la hoja y cuántas en la teoría, por tipo de error (1–5).
2. Patrones sistemáticos que encontraste (p. ej. «todas las notas de tiempo → weather»).
3. Errores del original español apuntados en `.notes.md` (id y qué).
4. Si quedan líneas dudosas que preferiste no tocar: ids y duda.
