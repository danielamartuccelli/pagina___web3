# Web zine de Daniela (diciembre 2026)

Sitio estático: HTML, CSS y JavaScript puro. No necesita compilar nada ni internet (fuentes y librerías van en `vendor/`).

## Ver y publicar
- Abrir `index.html` con doble clic. En inglés: `index.html?lang=en`.
- GitHub Pages: subir el **contenido** de esta carpeta (incluido `.nojekyll`). No se publicó nada.
- **Antes de publicar**, resolver los marcadores ✎ (recuadros punteados y etiquetas "confirmar"). Son visibles a propósito.

## Dónde editar
| Qué | Archivo |
|---|---|
| Textos fijos (ES en la etiqueta, EN en `data-en`) | `index.html` |
| Proyectos, tesis, métodos, publicaciones, datos del Lado B, galería | `data.js` |
| Fotos de clase, taller y ponencias | copiar a `img/` y poner la ruta en `SLOTS` (`data.js`) |
| Nuevo modelo 3D en las dos galerías | una línea en `GALLERY` (`data.js`) |
| Colores, tamaños, marcos | `style.css` |
| Khipu y comparador 3D | `tres.js` |

## Pendientes para Daniela

### Datos
1. **Khipus modelados:** la web y tu CV dicen 26; tu avance al 7 de diciembre habla de 23 entregados de forma digital. Confirmar la cifra (portada, eje 2 y los dos CV).
2. **Presencial o remoto:** solo "Nuevas Reglas" (Piura) consta como presencial. Confirmar Empleo juvenil, ESEUP, Valle del Polochic y Horizontes Amazonía (tuviste rol de campo). Los otros 8 figuran como remotos porque indicaste que el trabajo fue virtual. Se cambia en `p.mode` (`data.js`) y en `ASK_PTS` para los puntos del mapa.
3. **Ecuador:** está en el certificado (9 países) pero ningún proyecto de la lista lo nombra.
4. **Pregunta de investigación:** las versiones de párrafo y abstract son borradores míos. Reemplazar con el texto oficial. La línea corta también es redacción mía.
5. **Mapa de la tesis:** revisar los cinco textos; falta con qué autores definiste "resistencia".
6. **Rueda de métodos:** falta un caso aplicado de análisis de redes (solo hay un curso).
7. **Ciclo de proyecto:** la asignación a etapas es criterio mío. "Diseño" usa WCS y proyectos propios; "Monitoreo" usa FAO, ESEUP y WCS. Los 5 estudios (uso del tiempo, protección de NNA, victimización, Fairtrade, calor) no entran en ninguna etapa.

### Permisos
8. **Khipus / UP:** ICOMTA 2026, el artículo en Springer y el capítulo del libro. Confirmar que se pueden anunciar (la adenda restringe la divulgación) y agregar títulos.
9. **FAO:** revisar si hay reglas sobre mencionar tareas internas (índice de replicabilidad, alianzas) en una web personal.
10. **York:** aparece título, rol, fechas y tema. El permiso registrado es para CV y postulaciones; confirmar que vale para una web pública.
11. **Fotos:** faltan clase dictada, taller de Semana Khipus y ponencias. Confirmar que la niña de las fotos eres tú, que los renders y el video son tuyos, y que quien tomó las fotos no objeta.

### Otros
12. Los dos PDF de `files/` son los de la base; revisarlos o reemplazarlos con el mismo nombre.
13. El modelo del comparador "antes y después" es una vasija de ejemplo generada con código. Cuando tengas un modelo tuyo sin textura y terminado, se puede reemplazar.

## Decisiones tomadas
- **Frase cortada** ("un hobbie se paso a ser"): se leyó como "un hobby pasó a ser trabajo e investigación".
- **Proyectos sociales:** integrados al eje 1 como "Impacto social".
- **Quitado:** estrella de portada, selector de temas, testimonios, código de muestra, juegos y chistes.
- **Fotos:** la de stand-up se recortó para sacar a una persona del público (queda en baja resolución; conviene el original). Se dejó fuera la del grafiti porque el mural es obra de otra persona. La foto con estatua muestra un monumento en espacio público.
- **Colores:** hueso, negro, rosa #FE1A6B y lima. El azul del tema original no se usa.
- **Texto sobre rosa:** siempre en negro, por contraste.
- **Khipu 3D:** modelo propio con la convención decimal de nudos; no usa nada del proyecto. El cordón superior suma los otros cinco.
- **Mapa:** contornos de Natural Earth incluidos en la base; sin servicio de mosaicos. En móvil no se arrastra, para no atrapar el desplazamiento.
- **Licencias:** three.js (MIT), Leaflet (BSD-2), fuentes Bricolage Grotesque, DM Sans y JetBrains Mono (SIL OFL).

## Fuentes de los datos
La base `web_nueva`, tu certificado de CliO y CV (vía tu registro de trayectoria) y lo que contaste en chat. No se verificó nada nuevo en internet.
