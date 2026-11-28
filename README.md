# Stravoneus — sitio

Sitio de la empresa: servicios, trabajo, proceso, capacidades y contacto.
HTML + CSS + un poco de JS. Sin build, sin dependencias: se abre `index.html` y anda.

## Estructura

```
index.html    rail de índice, hero, servicios, casos, placas, proceso, capacidades y contacto
styles.css    sistema de diseño (tokens en :root); el dorado de la marca es --gold / --gold-ink
app.js        aparición al hacer scroll y año del pie
assets/       capturas reales de los proyectos, en webp
```

## Publicarlo

Vive en el repo `stravoneus/stravoneus.github.io` (rama `main`, raíz), que GitHub Pages sirve
en `https://stravoneus.github.io`. El remoto `origin` es ese; `legacy` apunta al repo viejo
(`eduardofleitass.github.io`), que hoy solo tiene una página que redirige al nuevo.

Para mudarlo a un dominio propio (por ejemplo `stravoneus.com`) alcanza con un archivo `CNAME`
en la raíz con el dominio y apuntar el DNS a GitHub Pages.

```bash
git add -A
git commit -m "…"
git push
```

## Cambiar contenido

- Un caso de estudio: bloque `<article class="case">`. Con `case--flip` la imagen pasa a la
  derecha; con `case__media--contain` la captura se muestra entera en vez de recortada.
- Un proyecto chico: bloque `<article class="plate">` dentro de `.plates` (van de a tres).
- Un servicio: bloque `<li>` dentro de `.services`.
- El índice del rail y los números de sección (01–05) están escritos a mano: si agregás o
  sacás una sección, actualizá los dos.
- Colores y tipografía: tokens al principio de `styles.css`. El dorado de la marca es
  `--gold` para bordes y marcas, `--gold-ink` para texto sobre papel (contraste).
- Las capturas van en webp de 1440 px de ancho; `object-position: top left` muestra la
  parte de arriba de cada screenshot.
