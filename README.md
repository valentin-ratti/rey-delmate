<h1 align="center"><img src="dist/logo.svg" width="375" alt="El rey del mate"></h1>

<p align="center"><strong>Pili lo toma amargo. Nico, dulce. Se suma Sol. ¿A quién le toca ahora?</strong><br>
Cebá a punto y respetá el orden de la ronda. Te esperan 45 mates en cinco niveles y un modo Supervivencia.</p>

<p align="center">
  <a href="https://github.com/valentin-ratti/rey-delmate/archive/refs/heads/main.zip"><strong>Descargar el juego en ZIP</strong></a>
  · <a href="index.html">Archivo único</a>
  · <a href="#controles">Controles</a>
  · <a href="#niveles">Niveles</a>
  · <a href="#supervivencia">Supervivencia</a>
  · <a href="#desarrollo">Desarrollo</a>
</p>

## Jugar sin conexión

1. [Descargá el ZIP](https://github.com/valentin-ratti/rey-delmate/archive/refs/heads/main.zip) y descomprimilo.
2. Abrí con doble clic el **`index.html` de la carpeta principal**. Ese archivo contiene el juego completo y podés llevarlo a otra compu.
3. Tocá **Jugar** para arrancar en el último nivel desbloqueado. Desde **Niveles** podés volver a jugar los anteriores.

Si querés descargar solo el juego, abrí [index.html](index.html) en GitHub, elegí **Download raw file** y abrí la copia descargada en tu navegador.

## Tu primera ronda

<img align="right" src="media/pili.jpg" width="250" alt="Pili pide amargo a 70 °C. La aguja quedó en 71 °C y el panel indica Tocá a Pili.">

1. **Leé el pedido.** Fijate quién sigue, qué gusto prefiere y a qué temperatura. Cada mate empieza en **Amargo**.
2. **Mantené apretado Cebar** y soltá cuando la aguja llegue a la franja verde. Apuntá a la línea del centro para sumar 50 puntos extra.
3. **Tocá la cara de quien lo pidió** antes de que se termine el tiempo. El reloj sigue corriendo mientras pasás el mate.

Pili pide un amargo a 70 °C. En la captura, la aguja quedó a 71 °C. Todavía cuenta como perfecto y vale **150 puntos**. Para Nico, elegí **Dulce** y apuntá a 75 °C. Si también sale perfecto, ya tenés **310 puntos**.

<br clear="right">

| Primera vuelta | Segunda vuelta |
| :---: | :---: |
| ![Pili está en el asiento 1 y Nico en el 2. Hay 14 segundos para preparar y entregar el primer mate.](media/inicio.jpg) | ![Sol se sumó en el asiento 3. Con dos mates servidos y 310 puntos, vuelve a tocarle a Pili.](media/ronda.jpg) |
| Cebale primero a **Pili** y después a **Nico**. | Cuando llega **Sol**, volvé al asiento **1**. El orden es **Pili, Nico y Sol**. |

Para cerrar el nivel, Sol quiere el mate con **Limón** a **80 °C**. Si los cinco salen perfectos y mantenés la racha, terminás con **850 puntos** y desbloqueás **La plaza**.

## Controles

| Acción | Mouse o pantalla táctil | Teclado |
| --- | --- | --- |
| Elegir el gusto | Tocá la opción del pedido. | **1** Amargo · **2** Dulce · **3** Yuyos · **4** Limón |
| Cebar | Mantené apretado **Cebar** y soltá en el verde. | Mantené y soltá la **barra espaciadora**. |
| Pasar el mate | Tocá la cara o el nombre de la persona. | Pulsá el número de asiento, del **1** al **8**. |
| Pausar o seguir | Tocá pausa y después **Seguir**. | **P** o **Esc** |
| Activar o silenciar el sonido | Tocá el parlante. | **M** |

Los números cambian de función según el momento. Para el último mate de Sol en **En casa**, usá **4** para elegir Limón, cebá con la barra espaciadora y después apretá **3** para entregárselo.

## Niveles

En cada nivel das **dos vueltas**. Al terminar la primera se suma alguien y el turno vuelve al asiento 1. El tiempo por mate incluye la preparación y la entrega. En el primer pedido, el reloj espera hasta que elijas un gusto o empieces a cebar.

| Nivel | Personas por vuelta | Mates en total | Tiempo por mate | Margen de la zona verde |
| --- | :---: | ---: | ---: | ---: |
| 1 · En casa | 2 → 3 | 5 | 14 s | ±6 °C |
| 2 · La plaza | 3 → 4 | 7 | 11 s | ±5 °C |
| 3 · La facu | 4 → 5 | 9 | 9 s | ±5 °C |
| 4 · El asado | 5 → 6 | 11 | 8 s | ±4 °C |
| 5 · Día del Amigo | 6 → 7 | 13 | 7 s | ±4 °C |

**¿Quién sigue?** En El asado, Día del Amigo y Supervivencia, desde la segunda vuelta se ocultan el nombre del pedido y el resaltado del asiento cuando el mate está listo. Antes de cebar, acordate del número que aparece junto a la cara.

## Vidas y puntaje

Arrancás con **tres vidas**. Si errás el gusto, la temperatura o la persona, o si se acaba el tiempo, perdés una vida y se corta la racha. Mientras te queden vidas, repetís el mismo pedido.

| Jugada | Puntos |
| --- | ---: |
| Entregar el mate correcto | 100 |
| Quedar a 1 °C o menos de la temperatura pedida | +50 |
| Mantener la racha | +10 por cada acierto anterior de la racha, hasta +50 por mate |

Los cinco perfectos seguidos del primer nivel suman **150 + 160 + 170 + 180 + 190 = 850**. A partir del sexto podés ganar hasta **200 puntos por mate**.

## Supervivencia

Podés entrar desde la portada. Empezás con tres personas y en cada vuelta se suma una más hasta llegar a ocho. El orden, los gustos y las temperaturas se sortean al empezar la partida.

Con cada acierto la aguja avanza más rápido y la franja verde se achica. Después de 32 mates tenés **4,6 segundos** por pedido y un margen de **±3 °C**. La partida sigue hasta que te quedás sin vidas.

Si el navegador permite el almacenamiento local, guarda los niveles desbloqueados, los récords, la mejor marca de mates en Supervivencia y tu preferencia de sonido. El progreso queda en ese navegador.

## Desarrollo

El juego usa HTML, CSS, JavaScript, Canvas 2D y Web Audio. Para modificarlo, editá los archivos de [dist/](dist/) y regenerá el HTML de la raíz.

| Archivo | Contenido |
| --- | --- |
| [dist/mate.mjs](dist/mate.mjs) | Pedidos, turnos, temperatura, tiempos, vidas y puntaje |
| [dist/table.mjs](dist/table.mjs) | Mesa y animaciones del termo y el mate |
| [dist/app.mjs](dist/app.mjs) | Menús, controles, efectos de sonido y guardado local |
| [dist/index.html](dist/index.html) y [dist/style.css](dist/style.css) | Estructura y diseño adaptable |
| [art/README.md](art/README.md) | Modelos de Blender y pasos para regenerar los gráficos |
| [tools/build.cjs](tools/build.cjs) | Generación del archivo único |
| [tests/](tests/) | Pruebas de la ronda, los niveles, Supervivencia y el HTML |

### Probar la versión web

Con Python 3 instalado, ejecutá este comando desde la carpeta principal y abrí [http://127.0.0.1:8000/](http://127.0.0.1:8000/).

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory dist
```

En Windows también podés usar `py`. En Linux y macOS, `python3`. Para detener el servidor presioná `Ctrl+C`.

### Regenerar y verificar el archivo único

Usá Node.js 20.9 o posterior y npm desde la raíz del repositorio.

```sh
npm install
npm run build
npm test
npm run check
```

Las pruebas completan los 45 mates de los cinco niveles y simulan 130 entregas en Supervivencia. También verifican el ejemplo de 850 puntos, los turnos ocultos, los errores y los reintentos. El último comando comprueba que el HTML esté actualizado e incluya las imágenes, las tipografías y la licencia de Poppins.

### Publicación opcional en GitHub Pages

En **Settings → Pages**, elegí **Deploy from a branch**, seleccioná **main** y **/ (root)** y guardá los cambios. También podés subir el HTML de la raíz a un servidor estático.

La tipografía Poppins se distribuye con su [licencia SIL Open Font License 1.1](dist/fonts/OFL.txt).
