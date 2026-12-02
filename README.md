# TogetherTales — Demo

Las historias que nos hacen ser quienes somos. Landing bilingüe (ES/EN) con la historia de origen narrada, videos animados y formularios conectados a Google.

## Qué hay en esta carpeta

```
index.html                  La página completa (HTML + CSS + JS, sin dependencias)
assets/video/cap0-4.mp4     Videos de los 5 capítulos (sin audio)
assets/audio/es/cap0-4.mp3  Narración en español (ElevenLabs)
assets/audio/en/cap0-4.mp3  Narración en inglés (ElevenLabs)
assets/img/                 Portada, cuadros de los capítulos, logo sin fondo y favicon
google/TogetherTales_formularios.gs   Copia del script de Google Apps Script (ya instalado)
```

## Publicar en GitHub Pages

1. En github.com, pulsa **New repository**, nómbralo `togethertales`, márcalo **Public** y pulsa **Create repository**.
2. Haz clic en **uploading an existing file**.
3. Arrastra **el contenido** de esta carpeta (index.html, assets, google, README.md), no la carpeta en sí.
4. Pulsa **Commit changes**.
5. Ve a **Settings > Pages**. En *Branch* elige `main` y `/ (root)`, y pulsa **Save**.
6. Espera 1–2 minutos. Tu web estará en `https://TU-USUARIO.github.io/togethertales/`.

Para probarla en tu computadora antes de subirla, abre `index.html` con doble clic. Los videos y audios funcionan igual.

## Cómo llegan las historias y las opiniones

GitHub solo muestra la página. Los datos van a tu cuenta de Google:

- **"Crear mi historia"** abre el formulario de Google con el título y la historia ya escritos. Las respuestas caen en la hoja *TogetherTales — Demo*, pestaña **Historias**.
- **"Dejar mi opinión"** abre el formulario de opinión. Las respuestas caen en la pestaña **Opiniones**.
- La pestaña **Panel** resume todo (historias, % Premium, emoción, NPS, disposición a pagar).
- Cada envío dispara correos automáticos: confirmación para la persona y aviso para ti.

### Entregar un resultado

1. Sube la ilustración o el video a Google Drive con acceso "Cualquier persona con el enlace".
2. Pega el enlace en la columna **Enlace del resultado** de esa persona.
3. En la columna **Estado**, elige **Enviar ahora**. Le llega un correo con su historia y la celda cambia a "Enviado + fecha".

## Cambiar enlaces o textos

- **Enlaces de los formularios**: en `index.html`, busca `STORY_PREFILL_URL` y `docs.google.com/forms` (botón de opinión).
- **Textos ES/EN**: en `index.html`, busca `var T =`. Cada clave tiene su versión `es` y `en`.
- **Capítulos de la historia**: en `index.html`, busca `var SCENES =` (título, texto, audio y video de cada escena).

## Idioma

La página abre en español si el navegador está en español, y en inglés en cualquier otro caso. El botón ES | EN cambia todo, incluida la narración, y recuerda la elección.

## Privacidad

La página muestra a una niña real en versión caricatura. Antes de compartir el enlace, revisa que no aparezcan nombres completos, colegio u otros datos que permitan identificarla.
