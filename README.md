# Sonakay · landing

Web estática de presentación de Sonakay (`sonakay.app`, con `sonakay.es` redirigiendo a ella).
Sin dependencias ni servicios externos: HTML, CSS y un poco de JS. Las fuentes están dentro de `fonts/`
(no se carga nada de Google Fonts, por privacidad).

## Ver en local

```bash
python3 -m http.server 5199
```

y abrir http://127.0.0.1:5199/

## Estructura

- `index.html`, `styles.css`, `main.js`: la página.
- `img/`: capturas reales de la app y el rótulo "Sonakay" (renderizado desde la fuente Festive de la app).
- `fonts/`: Montserrat (Regular, SemiBold y Bold).
- `favicon.svg`, `robots.txt`, `sitemap.xml`.

## Publicar (hosting gratuito)

Opción recomendada, **Cloudflare Pages**:

1. Subir esta carpeta a un repositorio de GitHub.
2. En Cloudflare: Workers & Pages → Create → Pages → conectar el repositorio. Sin comando de build; la carpeta de salida es la raíz (`/`).
3. En el proyecto: Custom domains → añadir `sonakay.app` y `www.sonakay.app`.
4. Para `sonakay.es`: añadirlo también y crear una regla de redirección a `https://sonakay.app/`.
5. Los dominios deben usar los *nameservers* de Cloudflare (gratis), que se cambian en el registrador.

Alternativas: GitHub Pages (repositorio público) o Firebase Hosting.

## Pendiente

- Crear el buzón `hola@sonakay.app` (por ejemplo con Cloudflare Email Routing): el botón "Avísame" apunta ahí.
- Página de privacidad (necesaria para App Store y Google Play).
- Sustituir las capturas cuando cambie el diseño de la app, y añadir los botones de las tiendas cuando haya publicación.
- Revisar la licencia de la fuente Festive y de las imágenes antes de publicar.
