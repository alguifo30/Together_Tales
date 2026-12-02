# TogetherTales — Demo

**Esta noche, tu hijo es el héroe de su propia historia.**
Un ritual para padres e hijos: el padre cuenta de su hijo y la lección que quiere enseñarle, y recibe un cuento personalizado para leer o escuchar juntos antes de dormir. Landing bilingüe (ES/EN), con un ejemplo narrado, videos animados y formularios conectados a Google.

## Qué hay en esta carpeta

```
index.html                  La página completa (HTML + CSS + JS, sin dependencias)
assets/video/cap0-4.mp4     Videos del ejemplo y de las lecciones (sin audio)
assets/audio/es/cap0-4.mp3  Narración del ejemplo en español (ElevenLabs)
assets/audio/en/cap0-4.mp3  Narración del ejemplo en inglés (ElevenLabs)
assets/img/                 Portada, cuadros, logo sin fondo y favicon
.nojekyll                   Le indica a GitHub Pages que sirva los archivos tal cual
previews/                   Capturas de la página en celular, tablet y escritorio (no hacen falta para que funcione)
```

## Publicar en GitHub Pages

1. En github.com, pulsa **New repository**, nómbralo `togethertales`, márcalo **Public** y pulsa **Create repository**.
2. Haz clic en **uploading an existing file**.
3. Arrastra **el contenido** de esta carpeta (index.html, assets, README.md, .nojekyll), no la carpeta en sí.
4. Pulsa **Commit changes**.
5. Ve a **Settings > Pages**. En *Branch* elige `main` y `/ (root)`, y pulsa **Save**.
6. Espera 1–2 minutos. Tu web estará en `https://TU-USUARIO.github.io/togethertales/`.

Para probarla antes de subirla, abre `index.html` con doble clic.

## Cómo llegan los pedidos y las opiniones

GitHub solo muestra la página. Los datos van a tu cuenta de Google:

- **"Crear la historia de mi hijo"**: el padre escribe en la web su nombre, el nombre y la edad de su hijo, lo que le encanta, la lección y su email. Se abre el formulario de Google *La historia de esta noche* con todo eso ya escrito; solo confirma idioma, formato (gratis o Premium US$19) y la autorización. Las respuestas caen en la hoja *TogetherTales — Demo*, pestaña **Historias**.
- **"Dejar mi opinión"** abre el formulario de opinión. Las respuestas caen en la pestaña **Opiniones**.
- La pestaña **Panel** resume todo: historias pedidas, % Premium, lecciones más pedidas, emoción, NPS y disposición a pagar.
- Cada pedido dispara correos automáticos: confirmación para el padre ("Esta noche, [nombre] es el héroe") y aviso para ti.

### Entregar un cuento

1. Escribe e ilustra el cuento con el nombre del niño, lo que le encanta y la lección elegida.
2. Súbelo (PDF, imagen o video) a Google Drive con acceso "Cualquier persona con el enlace".
3. Pega el enlace en la columna **Enlace del resultado** de esa fila.
4. En la columna **Estado**, elige **Enviar ahora**. Al padre le llega "La historia de [nombre] está lista para esta noche" y la celda cambia a "Enviado + fecha".

## Cambiar enlaces o textos

- **Formularios**: en `index.html`, busca `STORY_PREFILL_URL` y `docs.google.com/forms` (botón de opinión). El script que crea los formularios y envía los correos vive en tu cuenta: script.google.com › *TogetherTales — Formularios*.
- **Textos ES/EN**: en `index.html`, busca `var T =`. Cada clave tiene su versión `es` y `en` con el mismo mensaje.
- **Ejemplo narrado** ("Escucha un ejemplo"): en `index.html`, busca `var SCENES =`.

## Celular, tablet y escritorio

La página se adapta sola al tamaño de la pantalla. Se probó en:

| Pantalla | Ancho | Cómo se ve |
|---|---|---|
| Celular pequeño | 360 px | Imagen arriba, texto debajo; menú compacto (logo + ES/EN) |
| iPhone / Android | 390–430 px | Igual, con botón "Crear historia" en el menú desde 431 px |
| Tablet vertical | 768 px | Imagen arriba; lecciones en 2 columnas; reproductor 4:3 |
| Tablet horizontal | 1024 px | Imagen a la derecha y texto a la izquierda sin taparse |
| Laptop y escritorio | 1280–1440 px | Diseño completo |

En la carpeta `previews/` está cada tamaño: `-inicio.jpg` (lo primero que se ve) y `-pagina-completa.jpg`. `todas-las-pantallas.jpg` las muestra lado a lado.

## Idioma

La página abre en español si el navegador está en español, y en inglés en cualquier otro caso. El botón ES | EN cambia todo, incluida la narración y el formulario, y recuerda la elección.

## Privacidad

La página muestra a una niña real en versión caricatura. Antes de compartir el enlace, revisa que no aparezcan nombres completos, colegio u otros datos que permitan identificarla. El formulario pide una autorización explícita de madre, padre o tutor.
