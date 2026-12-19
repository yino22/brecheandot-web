# BRECHEANDOT — la web (brecheandot.com)

Sitio estático para **GitHub Pages**, alimentado por el Radar BRECHEANDOT (v1.87):

- `noticias.json` — el archivo de datos. **Lo escribe SOLO el Radar** (la API de GitHub, desde la PC de Yino, sin Muse presente): cada publicación a redes se espeja aquí y cada tendencia en caliente entra sola.
- `media/` — las portadas, fotos y videos que el Radar sube junto a cada noticia.
- `index.html` — la portada (diseño aprobado): lee `noticias.json` y pinta todo sola. El Radar **nunca** toca este archivo ni las demás páginas.
- `privacidad.html`, `nosotros.html`, `contacto.html` — las páginas que Google AdSense exige, enlazadas en el pie.
- `ads.txt` — listo para el ID de editor de AdSense (ver abajo).
- `CNAME` — `brecheandot.com` (el dominio ya está comprado en Spaceship, vence 2027-12-19).

## Despliegue — lo que falta, paso a paso

### 1. Crear el repositorio (BLOQUEO actual)
- Desde esta VM **no se pudo crear**: la CLI de GitHub no está autenticada aquí (`gh auth status` → «not logged into any GitHub hosts») y la clave del Radar vive solo en la PC de Yino.
- Hazlo en github.com, con la cuenta **yino22**: **New repository** → nombre exacto **`brecheandot-web`** → **Public** → sin README (vacío).
- Sube el contenido de esta carpeta (`index.html`, `noticias.json`, `ads.txt`, `CNAME`, `.nojekyll`, `privacidad.html`, `nosotros.html`, `contacto.html`, `assets/`, `media/`) a la raíz del repo (web: «uploading an existing file»; o `git push` desde la PC).

### 2. Activar GitHub Pages
- En el repo: **Settings → Pages** → *Build and deployment* → **Deploy from a branch** → rama **`main`**, carpeta **`/` (root)** → Save.
- En *Custom domain* escribe **`brecheandot.com`** y Save (el archivo `CNAME` de esta carpeta ya lo trae).
- Cuando el certificado esté listo (tras el paso 3), marca **Enforce HTTPS**.

### 3. DNS en Spaceship (NO cambiar todavía — hacerlo junto al despliegue)
En el panel de Spaceship → brecheandot.com → **DNS records**, dejar exactamente:

| Tipo  | Nombre (Host) | Valor             |
|-------|---------------|-------------------|
| A     | @             | 185.199.108.153   |
| A     | @             | 185.199.109.153   |
| A     | @             | 185.199.110.153   |
| A     | @             | 185.199.111.153   |
| CNAME | www           | yino22.github.io  |

- Si existe algún registro A/AAAA/CNAME en `@` o `www` que choque con estos, se borra.
- La propagación puede tardar de minutos a unas horas; el HTTPS de GitHub se activa solo después.

### 4. YouTube Shorts (en el Radar, no en este sitio)
- La ACT 87 también publica cada video como **YouTube Short** (el último destino: Facebook → TikTok → Instagram → YouTube), vía el proyecto de Google Cloud **«BRECHEANDOT Clips»**.
- Las credenciales viven en la PC, en la carpeta de datos del Radar: **`youtube_client.json`** (el client JSON OAuth) y **`youtube_token.json`** (el token autorizado). Sin los dos archivos, el destino se muestra «no conectado» en Ajustes → YouTube Shorts y no aparece en las publicaciones; en cuanto estén, se enciende solo.
- Si la app de Google aún no está verificada, YouTube puede dejar el Short **privado**: el Radar lo marca con ⚠️ en la tarjeta y no lo cuenta como publicado (se hace público en YouTube Studio; no se resube, para no duplicarlo).
- Cuando un paquete sale también a YouTube, su enlace aparece en la entrada de esta web junto a los de las demás redes.

### 5. Encender el Radar (tras instalar la ACT 87, con el sí de Yino)
- Panel del Radar → **Ajustes → 🌐 Página web**: pulsa **«Probar la web»**. Tiene que decir «Web conectada: yino22/brecheandot-web con permiso de escritura».
  - Si la clave de GitHub de siempre está limitada al repo de videos (`brecheandot-clips`), el Probar fallará: pega en esa tarjeta una clave que también llegue a `brecheandot-web` (Contents: lectura y escritura).
- Interruptores: **Espejo** ON y **Tendencias** ON, respiro 15 min, tope 12/día (ajustables).
- Comprobación real: publica una noticia a una red → en ~1 minuto aparece en brecheandot.com y la tarjeta del paquete enseña el chip «🌐 En la web». El registro de subidas vive en Ajustes → Página web y en `GET /api/web87/estado`.

## Monetización — Google AdSense

La web ya nace **lista para solicitarlo**; la solicitud se hace **cuando el sitio esté en vivo y con contenido** (unas semanas de noticias del espejo + tendencias ayudan).

**Requisitos (estado):**
- ✅ Dominio propio: brecheandot.com (comprado, en Spaceship).
- ⏳ HTTPS: lo da GitHub Pages al terminar el despliegue (paso 2–3).
- ⏳ Contenido original y diario: lo produce el Radar solo (espejo + tendencias).
- ✅ Páginas exigidas: Política de Privacidad, Sobre Nosotros y Contacto, enlazadas en el pie.
- ✅ Espacios de anuncios discretos en el diseño (cabecera, lateral y entre tarjetas): hoy enseñan un módulo de la casa; con AdSense activo se convierten en anuncios sin tocar el diseño.
- ✅ `ads.txt` en la raíz, listo para el ID de editor.

**Pasos para solicitarlo:**
1. Entra en [adsense.google.com](https://adsense.google.com) con la cuenta de Google de Yino y añade el sitio **brecheandot.com**.
2. Google pedirá verificar el sitio con un código: pega el ID de editor (`ca-pub-XXXX…`) en `index.html`, en la línea `window.BRECHE_ADSENSE = "";` — eso carga el código de Google y convierte los espacios en anuncios.
3. Pon la línea real en `ads.txt`: `google.com, pub-XXXX…, DIRECT, f08c47fec0942fa0` (el ID sin el prefijo `ca-`).
4. Envía la solicitud y espera la revisión (Google suele tardar de días a un par de semanas).

**Nota honesta:** la aprobación la decide Google — nadie la puede garantizar — y el ingreso depende del tráfico real que reciba la página. Nunca se hace clic en los anuncios propios (Google lo penaliza con el cierre de la cuenta).

## Notas de mantenimiento
- El Radar conserva las últimas **120 entradas** en `noticias.json`; los archivos viejos de `media/` quedan en el repo (GitHub avisa si el repo pasa de ~1 GB: entonces toca limpiar la media más vieja).
- `brecheandot-clips` (el repo de hospedar videos para Instagram) es OTRO repo: esta web no lo toca.
