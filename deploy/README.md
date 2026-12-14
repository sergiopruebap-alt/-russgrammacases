# Падежи·Trainer · versión publicada

Esta carpeta es lo que se publica en Vercel: la app completa (`index.html`) y la función que guarda los
perfiles (`api/prof.js`, con su lógica en `lib/`). No tiene dependencias: no hay nada que instalar.

## Qué hay aquí

| Archivo | Para qué |
|---|---|
| `index.html` | La app. Se genera desde el proyecto (`node tools/deploy.js`); no se edita a mano. |
| `api/prof.js` | La única función: perfiles (nombre + PIN de 4 números), guardado del avance y administración. |
| `lib/core.js`, `lib/store.js` | La lógica de la función y el acceso a la base de datos (Redis de Upstash por HTTPS). |
| `lib/merge.js` | Cómo se juntan dos copias del avance de un mismo perfil. Lo usa la función y, copiado dentro de la página, la app. |
| `vercel.json` | Dos cabeceras de seguridad. |
| `package.json` | Solo declara el formato de módulos de JavaScript. |

## Publicar (una sola vez, unos 10 minutos)

1. **Subir esta carpeta a GitHub.** Crea un repositorio privado y vacío (sin README). Luego, con GitHub
   Desktop: «File → Add Local Repository» eligiendo esta carpeta → «Create a repository» → «Publish
   repository» (deja marcado «Keep this code private»). O con git, dentro de esta carpeta:

   ```
   git init
   git add .
   git commit -m "Primera versión"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/NOMBRE-REPOSITORIO.git
   git push -u origin main
   ```

   También vale subir la carpeta entera del proyecto, con `deploy/` dentro. En ese caso, en Vercel, «Settings
   → General → Root Directory» tiene que ser `deploy`.

2. **Conectar Vercel.** Entra en vercel.com con tu cuenta de GitHub → «Add New… → Project» → «Import» sobre
   el repositorio → deja todas las opciones como estén → «Deploy». Al terminar tendrás la dirección
   `https://NOMBRE-DEL-PROYECTO.vercel.app`.

3. **Crear la base de datos.** Dentro del proyecto en Vercel, pestaña «Storage» → «Upstash for Redis» →
   acepta y crea una base con el plan **Free** y la región más cercana (si dudas, Washington). Vercel
   conecta las credenciales al proyecto. Si pide redesplegar, hazlo.

4. **Crear la clave de administrador.** En el proyecto: «Settings → Environment Variables» → añade una
   variable llamada `ADMIN_KEY` con una frase larga que solo tú conozcas (8 caracteres como mínimo) →
   «Save». Después, en «Deployments», abre los tres puntos del último despliegue → «Redeploy», para que la
   función reciba la clave. Sin ella la app funciona igual para todos, pero nadie puede hacerse
   administrador.

5. **Comprobar.** Abre `https://NOMBRE-DEL-PROYECTO.vercel.app/api/prof`. Tiene que mostrar `"ok":true`,
   `"store":true` y `"admin":true`. Si `"store"` es `false`, falta el paso 3; si `"admin"` es `false`,
   falta el 4.

## Actualizar la app sin perder el avance de nadie

En la carpeta del proyecto:

```
node tools/deploy.js "C:/Users/TU-USUARIO/Downloads/Padeji_Trainer_Completo_v5.html"
node tools/apitest.js
```

Se regenera `deploy/index.html` y se comprueba la función (123 pruebas de la lógica y 20 de la conexión con
Upstash). `node tools/mergetest.js` comprueba aparte cómo se juntan dos copias del avance (34 pruebas). Luego
sube los cambios a GitHub y Vercel publica solo. El repositorio puede ser esta carpeta sola
o la carpeta entera del proyecto con `deploy/` dentro (es lo que hay ahora): con git,

```
git add -A
git commit -m "Administrador permanente y Cómo van"
git push
```

o con GitHub Desktop: «Commit» y después «Push origin». El avance de cada persona vive en la base de datos,
no en la página, así que no se pierde.

## Perfiles: cada uno con su avance

Al abrir la app aparece «¿Quién quiere practicar?», como en Netflix.

- **Elegir un perfil**: toca su nombre y escribe su PIN en las cuatro casillas, como en Netflix (entra solo
  en cuanto pones la cuarta cifra), y sigue donde lo dejó. Cada perfil guarda su avance
  en la nube, separado del de los demás: al entrar, la app descarga el avance de ese perfil y lo pone en el
  dispositivo, así que uno nunca ve lo del otro.
- **Añadir perfil**: nombre y PIN de 4 números. Sirve en cualquier teléfono o ordenador con ese nombre y
  ese PIN.
- **Tu perfil en un dispositivo nuevo**: «Ya tengo perfil y no aparece aquí» → nombre y PIN.
- **Probar sin perfil**: la app funciona, pero el avance queda solo en ese dispositivo.
- En el menú del perfil (botón con tu inicial, arriba a la derecha): **Cambiar PIN** (pidiendo el actual),
  **Cambiar de perfil** (guarda lo pendiente en la nube y deja el dispositivo como nuevo) y, si hay
  administrador, **Administrador**.

Detalles:

- El PIN no se guarda: solo un derivado lento con sal (scrypt). 5 PIN equivocados en 15 minutos dejan el
  perfil en espera 10 minutos. También hay un límite de perfiles nuevos por conexión y día.
- La sesión dura 180 días y va en una cookie que solo viaja por HTTPS y no se puede leer desde la página.
- El avance se sube solo unos segundos después de cada respuesta, y lo de la nube y lo del dispositivo se
  combinan en vez de elegir uno: lee «Cómo se guarda el avance», más abajo.
- Crear un perfil sin haber entrado antes sube con él el avance que ya hubiera en ese dispositivo.

## Cómo se guarda el avance (y por qué ya no se pierde)

El de la nube y el de un dispositivo, si son del mismo perfil, **se combinan en vez de elegir uno**: de cada
palabra se queda la copia que la vio más recientemente y los resultados de cada lección se juntan sin repetirse.
Así lo hecho en un teléfono y lo hecho en un ordenador se suma, y no hay que responder a ningún aviso de «nube o
dispositivo» (ese aviso ya no existe).

- **Al abrir la app o entrar en el perfil**: se combina lo de la nube con lo de este dispositivo y se sube lo que
  a la nube le faltara.
- **Cada guardado**: el servidor vuelve a combinar con lo que ya tenía, así que un dispositivo que guarde con
  una copia atrasada no borra lo que otro guardó después (y recibe lo que le faltaba).
- **Al volver a la app** (de otro programa, de otra pestaña, con el botón atrás) y cada 2 minutos mientras está
  a la vista y alguien la usa: mira si la nube cambió y lo incorpora sin interrumpir el ejercicio. Dejada abierta
  sin tocarla, lo mira cada 15 minutos: cada consulta cuenta en la cuota diaria de la base de datos.
- Si se corta la respuesta de un guardado, se reintenta solo a los 15 segundos. El menú del perfil dice siempre
  cómo va: «Guardado en la nube», «Cambios sin guardar todavía», «Sin conexión…» o «La nube no guarda ahora
  mismo…» (falla el servidor, no tu conexión); en los tres últimos casos hay un botón **Guardar ahora**.
- **Reiniciar el progreso** borra también la nube y deja apuntada la fecha: un dispositivo con una copia vieja no
  puede resucitar lo reiniciado.
- **Copias de seguridad**: cada día se guarda cómo estaba el avance de cada perfil antes del primer guardado, y
  se conserva 30 días. El administrador las ve con el botón **Copias** de cada tarjeta y puede restaurar una:
  sus palabras se suman a las actuales (no se quita nada), el avance que había también queda en copia, y si
  había un reinicio se deshace. Los dispositivos lo reciben al abrir la app.
- **Lo que se perdió con la versión anterior**: esa versión, cuando hacía elegir entre la nube y el dispositivo,
  dejaba una copia escondida del avance del dispositivo. Si al abrir la app esa copia tiene palabras más
  recientes que las actuales, la app las ofrece con «Hay avance guardado solo en este dispositivo» →
  «Recuperarlas». Si se dice que no, no se vuelve a pedir por esa copia.
- Quien todavía tenga abierta una versión anterior de la página sigue guardando sin problemas: el servidor
  combina igual lo que mande.

## Administrador

Hay dos maneras de entrar al panel:

- **Con la clave.** Toca el botón **Administrador** (está en la pantalla «¿Quién quiere practicar?» y en el
  menú de tu perfil) y escribe la clave de `ADMIN_KEY`, tal cual: los espacios cuentan. No se guarda en el
  navegador, así que se pide cada vez.
- **Con tu propio perfil, que es administrador para siempre** (es lo cómodo). Entra en tu perfil, abre su
  menú, toca **Administrador** y escribe la clave una última vez. Desde ese momento ese perfil es
  administrador: el panel se abre con tu sesión, sin clave, en cualquier dispositivo donde entres con él.
  Para deshacerlo, toca «Quitar administrador» en su tarjeta.

Tras 10 claves equivocadas desde una misma conexión, el panel queda en espera 15 minutos (no afecta a un
perfil que ya es administrador).

### Cómo van

El panel enseña una tarjeta por perfil, la más reciente primero, con un botón «Actualizar»:

- **Quién y cuándo**: el nombre, su nivel y su última actividad («Ahora mismo», «hace 3 d»…).
- **Lecciones**: cuántas lleva superadas de las que tiene su nivel, con su barra de progreso.
- **Palabras**: las que ha aprendido en el nivel y sus estrellas (★).
- **Tiempo**: el total de práctica y cuántos días ha practicado.
- **Barras**: los minutos de cada uno de sus últimos 14 días.
- **Mejora**: sus últimos 7 días de actividad frente a los 7 anteriores: cuántas lecciones y palabras ganó,
  cuánto tiempo practicó y su porcentaje de aciertos (en verde con ▲ si sube, en rojo con ▼ si baja).

Arriba va el total: cuántos perfiles hay, cuántos practicaron esta semana y el tiempo de práctica de todos.

Cómo se mide: la app cuenta el tiempo mientras está a la vista y hay actividad (si la dejas abierta sin
tocarla más de 3 minutos, deja de contar) y cuenta cada respuesta. Lo sube solo junto con el avance y, si
solo estás leyendo, al menos cada 5 minutos. Los perfiles que no hayan abierto la app desde esta
actualización salen con «Sin datos de actividad». Estas cifras las ve solo el administrador: cada perfil
solo ve las suyas.

### Renovar un PIN olvidado

1. Toca **Renovar PIN** junto al nombre de esa persona → escribe un PIN nuevo de 4 números → «Guardar» →
   pásaselo por otro medio (un mensaje, por ejemplo). Con el PIN nuevo entra en seguida, aunque su perfil
   estuviera en espera por intentos equivocados, y los dispositivos donde ya estaba abierto siguen abiertos.
2. **Borrar** elimina un perfil con todo su avance y no se puede deshacer. Si borras el perfil que tienes
   abierto en ese dispositivo, la app vuelve a la pantalla de perfiles.
3. **Copias** lista las copias de seguridad de ese perfil (una al día, se conservan 30 días) y permite
   restaurar una: se ve «Copias (2)» cuando ya tiene. Al restaurar no se quita nada; los detalles están en
   «Cómo se guarda el avance».

### Mostrar todos los perfiles al entrar

Al final del panel hay un interruptor:

- **No** (por defecto): cada perfil aparece como ficha solo en los dispositivos donde se ha usado; en uno
  nuevo hay que escribir nombre y PIN. Nadie ve los nombres de los demás.
- **Sí**: quien abra la app verá las fichas con el nombre de todos los perfiles y elegirá el suyo (el PIN
  sigue haciendo falta). Es la pantalla de Netflix, pero los nombres se ven para cualquiera que tenga la
  dirección.

## Traducción de los ejercicios (nivel A1)

Al responder un ejercicio con la app en español o inglés, el propio enunciado es el que cambia:

- **La frase se completa.** El hueco se rellena con la forma correcta y desaparece la pista entre paréntesis:
  «Мальчик думает об ___ (игрушки).» pasa a «Мальчик думает об игрушках.». Si acertaste, queda limpia; si
  fallaste, la forma correcta va en verde para que se vea cuál era.
- **La traducción, justo debajo.** Bajo el enunciado y antes de las opciones sale una franja con lo que
  significa la frase completa, con la etiqueta del idioma («ES» o «EN»): no hace falta bajar hasta el
  comentario del ejercicio. También aparece junto a cada error de la pantalla de resultado y del descanso.

Las dos cosas pasan solo al responder (antes, el ejercicio se ve igual) y solo en el nivel A1 (A1–A2) con la
app en español o inglés: en el nivel B1, y con la app en ruso o árabe, no cambia nada.

Las traducciones (1.203 frases en español y en inglés) están en `build/a1tx.js` del proyecto y van dentro de
la app publicada. La regla que completa cada frase es la del propio motor, así que siempre se traduce lo
mismo que se ve. Si algún día cambian los ejercicios del archivo original, se vuelven a generar así, en la
carpeta del proyecto:

```
node tools/a1tx-extract.js "C:/Users/TU-USUARIO/Downloads/Padeji_Trainer_Completo_v5.html"
node tools/a1tx-merge.js
node build/finalcheck.js
```

El primero saca las frases resueltas en `build/a1-tx/solved/in/` (5 partes: id, frase rusa y la traducción
anterior como guía). Cada parte traducida se guarda en `build/a1-tx/solved/out/` con 3 columnas (id, español,
inglés). El segundo las revisa y regenera `build/a1tx.js` (no escribe nada si falta alguna o hay un error), y
el tercero comprueba que no quede ninguna frase sin traducir.

## Variables de entorno

- Base de datos: valen los dos nombres que existen, `KV_REST_API_URL` / `KV_REST_API_TOKEN` (las crea la
  integración de Vercel) o `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` (las de Upstash). Sin
  ninguna, la función responde con un error en vez de fingir que guarda. `KALINKA_LOCAL=1` guarda en
  memoria, solo para pruebas.
- `ADMIN_KEY`: la clave del administrador, de 8 caracteres como mínimo. Sirve para entrar al panel y para
  hacer administrador a tu perfil; después ese perfil entra solo con su sesión.

Claves en la base de datos: `u:<nombre>` (perfil y avance), `s:<token>` (sesiones), `h:<nombre>:<copia>` (las
copias de seguridad del avance, 30 días), `a:` y `l:` (intentos y
bloqueos), `ip:` (límites por conexión, solo una huella irreversible), `p` (la lista de nombres) y
`cfg:public` (si los perfiles se muestran al entrar).

## Probar en el ordenador antes de publicar

```
node tools/deploy.js "C:/Users/TU-USUARIO/Downloads/Padeji_Trainer_Completo_v5.html"
node tools/apitest.js
node tools/devsite.js
```

El último arranca la versión publicada en `http://localhost:8766/`, con la base de datos en memoria. Para
probar también el panel de administrador, arráncalo con una clave cualquiera de prueba:

```
ADMIN_KEY="clave de pruebas" node tools/devsite.js
```

Y, con el servidor arrancado, `node tools/seed-demo.js "clave de pruebas"` (en otra terminal) lo llena con
perfiles de ejemplo y días de práctica, para ver «Cómo van» con datos.

Para probar el guardado con **dos dispositivos a la vez** (un teléfono y un ordenador), está
`tools/devtwo.js`: la misma página en `http://localhost:8766/` y en `http://localhost:8767/`, cada una con su
almacenamiento de navegador como un dispositivo de verdad, las dos hablando con la misma base de datos en
memoria. Pásale como segundo argumento una copia de la página antigua y la sirve en `http://localhost:8768/`
para probar que una versión ya publicada sigue guardando bien con el servidor nuevo:

```
ADMIN_KEY="clave de pruebas" node tools/devtwo.js 8766 build/bak-sync/old-index.html
```
