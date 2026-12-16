# OVERGROWN®
 
Web de scroll storytelling de una peluquería ficticia de concepto contemporáneo en Murcia.
Proyecto final de **Maquetación Web con Hojas de Estilo** (UDIT 2026/27).
 
**Equipo:** Sergio Buitrago, Victoria Eng y Sofía Piedrahita.
 
 
## El recorrido
 
1. **Portada y espacio:** la Tierra en 3D, que se gira en horizontal. Al bajar gira sola hasta Murcia, sale la etiqueta del estudio y el giro se bloquea.
2. **El barrio:** zoom muy rápido, nubes y un tractor que corta el césped con el scroll.
3. **Era pelo:** el césped era pelo; la cara llena la pantalla y los ojos bajan hacia la revista.
4. **Revista Puro Pelo:** el libro aparece desde el papel y pasa una hoja en 3D.
5. **Servicios:** un telón en zigzag sube y las tarjetas se desplazan en horizontal.
6. **Tu silla:** la silla en 3D gira con el scroll; luego la cámara entra en el asiento.
7. **Pide hora:** formulario con validación.
8. **De vuelta:** directos al espacio. El último fotograma es igual al del paso 1 y la página vuelve al inicio sin que se note.
 
## Reparto y ramas
 
| Quién, Rama , Partes 

| Victoria (Vicky) | `vicky` | Interfaz (menú, INFO, barra de recorrido), 01 Espacio, 02 El barrio, 03 Era pelo |
| Sergio | `sergio` | 04 Revista, 05 Servicios |
| Sofía | `sofia` | 06 Tu silla, 07 Pide hora, 08 De vuelta |
 
Cada rama se une a `main` con un pull request.
 
## Tecnologías
 
- HTML5 semántico.
- **Tailwind CSS v4** (Play CDN) con `@theme` para la paleta y las tipografías.
- CSS propio en capas (`@layer theme, base, components, utilities`) y animaciones con `@keyframes`.
- **GSAP 3** + **ScrollTrigger** (timelines, `pin`, `scrub`, `toggleActions`, `containerAnimation`).
- **Lenis** para el scroll suave, sincronizado con ScrollTrigger.
- **model-viewer 4** con dos modelos `.glb` propios (`models/tierra.glb` y `models/silla.glb`) y pantalla de carga propia.
- JavaScript nativo para el menú, el formulario y las pegatinas arrastrables.
- Diseño mobile first; respeta `prefers-reduced-motion` (sin bucle ni suavizado).
 
## Cómo abrirla en local
 
Los modelos 3D no cargan abriendo `index.html` con doble clic (el navegador bloquea los archivos locales).
Abre la carpeta en VS Code y usa **Live Server** (clic derecho en `index.html` → *Open with Live Server*).
 
## Estructura
 
```
index.html      lo común + un bloque para cada persona (PARTE DE VICKY / SERGIO / SOFÍA)
css/styles.css  lo común + un bloque para cada persona
js/main.js      lo común + un bloque para cada persona + la interfaz al final
img/            escena/ iconos/ logo/ cursor/ cortes/
models/         tierra.glb · silla.glb
```
 
Cada uno escribe solo dentro de su bloque, entre los comentarios `PARTE DE …` y `FIN PARTE DE …`, para que los merges no den conflictos.
 
## Créditos
 
- Ilustraciones, iconos y modelos 3D: propios del equipo.
- Fotografías de los cortes: collages propios del equipo.
- Tipografías: Archivo Black y Space Grotesk (Google Fonts, licencia OFL).
- Librerías: Tailwind CSS, GSAP, Lenis y model-viewer.