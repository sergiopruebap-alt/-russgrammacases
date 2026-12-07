# Падежи·Trainer · versión publicada

Esta carpeta es lo que se publica en Vercel: la app completa (`index.html`) y la función que guarda los
perfiles (`api/prof.js`, con su lógica en `lib/`). No tiene dependencias: no hay nada que instalar.

## Qué hay aquí

| Archivo | Para qué |
|---|---|
| `index.html` | La app. Se genera desde el proyecto (`node tools/deploy.js`); no se edita a mano. |
| `api/prof.js` | La única función: perfiles (nombre + PIN de 4 números), guardado del avance y administración. |
| `lib/core.js`, `lib/store.js` | La lógica de la función y el acceso a la base de datos (Redis de Upstash por HTTPS). |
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

2. **Conectar Vercel.** Entra en vercel.com con tu cuenta de GitHub → «Add New… → Project» → «Import» sobre
   el repositorio → deja todas las opciones como estén → «Deploy». Al terminar tendrás la dirección
   `https://NOMBRE-DEL-PROYECTO.vercel.app`.

3. **Crear la base de datos.** Dentro del proyecto en Vercel, pestaña «Storage» → «Upstash for Redis» →
   acepta y crea una base con el plan **Free** y la región más cercana (si dudas, Washington). Vercel
   conecta las credenciales al proyecto. Si pide redesplegar, hazlo.

4. **Crear la clave de administrador.** En el proyecto: «Settings → Environment Variables» → añade una
   variable llamada `ADMIN_KEY` con una frase larga que solo tú conozcas (8 caracteres como mínimo) →
   «Save». Después, en «Deployments», abre los tres puntos del último despliegue → «Redeploy», para que la
   función reciba la clave. Sin ella la app funciona igual para todos, pero no hay panel de administrador:
   el botón «Administrador» no aparece.

5. **Comprobar.** Abre `https://NOMBRE-DEL-PROYECTO.vercel.app/api/prof`. Tiene que mostrar `"ok":true`,
   `"store":true` y `"admin":true`. Si `"store"` es `false`, falta el paso 3; si `"admin"` es `false`,
   falta el 4.

## Actualizar la app sin perder el avance de nadie

En la carpeta del proyecto:

```
node tools/deploy.js "C:/Users/TU-USUARIO/Downloads/Padeji_Trainer_Completo_v5.html"
node tools/apitest.js
```

Se regenera `deploy/index.html` y se comprueba la función (69 pruebas de la lógica y 20 de la conexión con
Upstash). Sube los cambios a GitHub y Vercel publica solo. El avance de cada persona vive en la base de
datos, no en la página, así que no se pierde.

## Perfiles: cada uno con su avance

Al abrir la app aparece «¿Quién quiere practicar?», como en Netflix.

- **Elegir un perfil**: toca su nombre, escribe su PIN y sigue donde lo dejó. Cada perfil guarda su avance
  en la nube, separado del de los demás: al entrar, la app descarga el avance de ese perfil y lo pone en el
  dispositivo, así que uno nunca ve lo del otro.
- **Añadir perfil**: nombre y PIN de 4 números. Sirve en cualquier teléfono o ordenador con ese nombre y
  ese PIN.
- **Tu perfil en un dispositivo nuevo**: «Ya tengo perfil y no aparece aquí» → nombre y PIN.
- **Probar sin perfil**: la app funciona, pero el avance queda solo en ese dispositivo.
- En el menú del perfil (botón con tu inicial, arriba a la derecha): **Cambiar PIN** (pidiendo el actual) y
  **Cambiar de perfil**, que guarda lo pendiente en la nube y deja el dispositivo como nuevo.

Detalles:

- El PIN no se guarda: solo un derivado lento con sal (scrypt). 5 PIN equivocados en 15 minutos dejan el
  perfil en espera 10 minutos. También hay un límite de perfiles nuevos por conexión y día.
- La sesión dura 180 días y va en una cookie que solo viaja por HTTPS y no se puede leer desde la página.
- El avance se sube solo unos segundos después de cada respuesta. Al abrir la app se baja el avance de la
  nube; si este dispositivo tenía cambios sin subir, se suben, y si la nube cambió mientras tanto la app
  pregunta cuál conservar.
- Crear un perfil sin haber entrado antes sube con él el avance que ya hubiera en ese dispositivo.

## Administrador: cuando alguien olvida su PIN

Tú puedes ver todos los perfiles y ponerles un PIN nuevo, sin tocar su avance. El botón **Administrador**
está en la pantalla «¿Quién quiere practicar?» y también en el menú de tu propio perfil.

1. Toca «Administrador» y escribe tu clave (la de `ADMIN_KEY`, tal cual: los espacios cuentan). La clave no
   se guarda en el navegador: se pide cada vez que se abre el panel.
2. Verás la lista de perfiles con sus palabras guardadas.
3. Toca **Renovar PIN** junto al nombre de esa persona → escribe un PIN nuevo de 4 números → «Guardar» →
   pásaselo por otro medio (un mensaje, por ejemplo). Con el PIN nuevo entra en seguida, aunque su perfil
   estuviera en espera por intentos equivocados, y los dispositivos donde ya estaba abierto siguen abiertos.
4. **Borrar** elimina un perfil con todo su avance y no se puede deshacer. Si borras el perfil que tienes
   abierto en ese dispositivo, la app vuelve a la pantalla de perfiles.

«Salir del administrador» cierra el panel y olvida la clave. Tras 10 claves equivocadas desde una misma
conexión, el panel queda en espera 15 minutos.

### Mostrar todos los perfiles al entrar

Al final del panel hay un interruptor:

- **No** (por defecto): cada perfil aparece como ficha solo en los dispositivos donde se ha usado; en uno
  nuevo hay que escribir nombre y PIN. Nadie ve los nombres de los demás.
- **Sí**: quien abra la app verá las fichas con el nombre de todos los perfiles y elegirá el suyo (el PIN
  sigue haciendo falta). Es la pantalla de Netflix, pero los nombres se ven para cualquiera que tenga la
  dirección.

## Variables de entorno

- Base de datos: valen los dos nombres que existen, `KV_REST_API_URL` / `KV_REST_API_TOKEN` (las crea la
  integración de Vercel) o `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` (las de Upstash). Sin
  ninguna, la función responde con un error en vez de fingir que guarda. `KALINKA_LOCAL=1` guarda en
  memoria, solo para pruebas.
- `ADMIN_KEY`: la clave del administrador, de 8 caracteres como mínimo. Sin ella no hay panel de
  administrador.

Claves en la base de datos: `u:<nombre>` (perfil y avance), `s:<token>` (sesiones), `a:` y `l:` (intentos y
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
