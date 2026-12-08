# Inglés · J. F. Olivar

Mi app de inglés para llegar al **B1**: un rato al día, con cartas, fichas y voz.
Web: https://jfolivarl.github.io/eng-b1/

## Pestañas
- **Hoy**: un panel con la fecha, tu racha 🔥, los 3 pasos del día y la semana (lunes a domingo). Debajo, los **3 retos del día en carrusel**, que empieza por el que te toca:
  1. **Repaso de cartas**: las que te tocan más 6 nuevas. Las que sabes vuelven a 1, 3, 7, 14 y 30 días; las que fallas, al día siguiente. Siempre hay algo que repasar.
  2. **Ficha del día**: la primera que aún no has superado (vale cualquier ficha).
  3. **Frase del día**: para decirla en voz alta con «Dilo».
  Cada paso tiene **↩ Deshacer**. Debajo están **tus fallos** de las fichas.
- **Fichas**: 18 fichas en 5 niveles. Se supera cada una con 8 de 10 en su ejercicio.
  - **Nivel 1**: Pronouns · English sentences · Numbers
  - **Nivel 2**: La hora · Dinero · In/On/At · Directions · Make vs Do · Modal verbs
  - **Nivel 3**: Regular & irregular verbs · Phrasal verbs · Comparatives · Connectors · Describe a picture
  - **Nivel 4**: Conditionals · I wish / If only
  - **Mi trabajo**: Travel agent · Environment & land planning
- **Vocabulario**: todo el vocabulario de la app, una sola vez, en cartas que se giran, con un único filtro y «Solo las que me faltan». Los 100 verbos llevan **foto** a toda la carta; por detrás, qué es (verbo irregular, modal…), sus formas y un ejemplo.

## Fichas por dentro
- Todas tienen **1 · Explicación** (se abre al tocarla), **2 · Aprende** y **3 · Ejercicios** (10 preguntas). Cada ficha lleva un cuadro «🃏 Vocabulario» que te lleva a sus cartas.
- **Pronouns**: los 5 tipos en conjuntos cerrados, la familia de cada persona, el «su» por dueño, el juego «¿quién es quién?», un mosaico para cambiar nombres por pronombres y la tabla.
- **English sentences**: 5 pestañas: orden de la frase, be/do/have, preguntas, 12 tiempos y «con tus verbos».
- **Numbers**: calculadora que lee en inglés las cuentas, los años y los decimales.
- **La hora**: la hora explicada arriba y un reloj grande que se mueve con el dedo.
- **Modal verbs**: una carta por modal y dos pirámides (¿cómo de seguro? y ¿cómo de obligatorio?).
- **Regular & irregular**: el -ed en carrusel (reglas y sonidos), un juego y los irregulares por patrón.
- **Phrasal verbs**: eliges el verbo (GET, TAKE…) y solo salen sus partículas; al tocar una ves la traducción, el ejemplo y qué significa la partícula.
- **Comparatives**: podio con dibujos, las reglas en carrusel y el juego «¿quién gana?».
- **Connectors**: construyes una respuesta en 6 pasos cambiando los conectores, y un juego.
- **Conditionals**: la misma frase en cada condicional, un juego y una carta por tipo en carrusel.
- **I wish**: todas las combinaciones en cartas con dibujo.
- **Travel agent / Environment**: secuencia de trabajo paso a paso.

## Archivos (todos sueltos en la raíz)
- `index.html`: estructura, pestañas, panel de audio y secuencia a pantalla completa.
- `style.css`: estilo, siempre en modo oscuro.
- `main.js`: fichas, vocabulario, ejercicios, juegos, carruseles, reloj, calculadora y navegación.
- `data.js`: todo el contenido (verbos, frases, ejemplos y el diccionario de pronunciación `DICC`).
- `verbo-be.jpg` … `verbo-pull.jpg`: las 100 fotos de los verbos (1024 px). Para cambiar una, sube otra con el mismo nombre.
- `logo.png`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png` y `apple-touch-icon.png`: logo e iconos para instalarla como app.

## Cómo actualizar
- **Un verbo**: en `data.js`, dentro de `VERBOS`, y su foto `verbo-<verbo>.jpg`.
- **Una palabra**: añádela a su lista de `data.js` (por ejemplo `TURISMO`); sale sola en Vocabulario y en el repaso.
- Después sube solo lo que cambies: **Add file › Upload files**, commit y espera el tic verde.

## Audio
- Todo lo que está en inglés se puede tocar: suena con la voz del iPhone y se abre un panel con **Escuchar**, **Despacio** y **Dilo** (te marca en verde lo que dices bien).
- Pronunciación a la española: la tilde es la sílaba fuerte, `j` es la h inglesa y `z` la th.
- La primera vez pide permiso para el micrófono (Ajustes › Safari › Micrófono).
