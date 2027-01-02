# Gráficos de El rey del mate

El juego ya incluye los gráficos originales en [dist/art/](../dist/art/). Para modificar los modelos y generar nuevas imágenes, usá Blender 4.3, Node.js 20.9 o posterior y npm.

| Archivo | Función |
| --- | --- |
| [ronda.py](ronda.py) | Modela el mate, los termos, los ingredientes y los demás objetos de la mesa. Genera 16 imágenes en una cuadrícula de 4 × 4. |
| [ronda_gente.py](ronda_gente.py) | Genera dos expresiones para cada una de las ocho personas de la ronda. |
| [studio.py](studio.py) | Define la cámara, las luces, los materiales y las funciones de modelado compartidas. |
| [encode.cjs](encode.cjs) | Convierte las dos cuadrículas en [objetos.webp](../dist/art/objetos.webp) y [amigos.webp](../dist/art/amigos.webp) con Sharp. |
| [logo.cjs](logo.cjs) | Dibuja el [logo](../dist/logo.svg) y el [ícono](../dist/icon.svg) en SVG. |

## Regenerar el arte

Ejecutá los comandos desde la **raíz del repositorio** para que Blender encuentre los módulos en `art/`.

```sh
npm install
blender --background --python art/ronda.py
blender --background --python art/ronda_gente.py
npm run art
```

Blender guarda dos archivos intermedios en `art/`, llamados `objetos.png` y `amigos.png`. Git los ignora. El último comando reconstruye los WebP y los SVG. Al volver a renderizar pueden aparecer pequeñas variaciones de color.

Si cambiaste solo los personajes, ejecutá el comando de Blender para `ronda_gente.py` y después `node art/encode.cjs amigos`. Para actualizar únicamente el logo y el ícono usá `node art/logo.cjs`.

## Actualizar el juego sin conexión

Para incorporar los gráficos nuevos al [index.html de la raíz](../index.html) y comprobar que coincidan con los del juego web, ejecutá lo siguiente.

```sh
npm run build
npm test
npm run check
```
