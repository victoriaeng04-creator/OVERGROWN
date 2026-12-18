/* Lo que usan todas las partes */
gsap.registerPlugin(ScrollTrigger);
 
const OG = {
 reducido: matchMedia('(prefers-reduced-motion: reduce)').matches,
 escritorio: matchMedia('(hover: hover) and (pointer: fine)').matches,
 movil: () => innerWidth < 768,
 $: (s, c = document) => c.querySelector(s),
 $$: (s, c = document) => [...c.querySelectorAll(s)],
 mezcla: (a, b, k) => a + (b - a) * k,
 scrub: () => (OG.reducido ? true : 1),
 tramos: [],
 tramo(numero, nombre, tinta, inicio) { OG.tramos.push({ numero, nombre, tinta, inicio }); },
 fin: () => ScrollTrigger.maxScroll(window),
};
 
OG.lenis = new Lenis({ autoRaf: false, smoothWheel: !OG.reducido });
OG.lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => OG.lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
 
OG.ir = (id) => {
 // con movimiento reducido el salto es inmediato, sin desplazamiento suave
 // si el menú móvil está abierto, Lenis está parado y no haría caso al scrollTo: lo arrancamos antes
 OG.lenis.start();
 const opciones = { duration: 1.6, immediate: OG.reducido };
 if (id === 'inicio') return OG.lenis.scrollTo(0, opciones);
 OG.lenis.scrollTo('#' + id, opciones);
};
OG.$$('[data-ir]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); OG.ir(a.dataset.ir); }));
 
OG.$$('model-viewer').forEach((mv) => {
 const carga = OG.$('.carga', mv), barra = OG.$('.barra-carga b', mv);
 mv.addEventListener('progress', (e) => { if (barra) barra.style.width = `${Math.round(e.detail.totalProgress * 100)}%`; });
 mv.addEventListener('load', () => carga && carga.classList.add('lista'));
});
 
/* ===== PARTE DE VICKY: 01 Espacio, 02 El barrio y 03 Era pelo ===== */
 
/* ===== FIN PARTE DE VICKY ===== */
 
 
/* ===== PARTE DE SERGIO: 04 Revista y 05 Servicios ===== */
 
/* ===== FIN PARTE DE SERGIO ===== */
 
 
/* ===== PARTE DE SOFÍA: 06 Tu silla, 07 Pide hora y 08 De vuelta ===== */

@layer components {
  #silla .pantalla { background: var(--color-magenta); }
  .silla-caja { position: absolute; left: 12vw; top: 24%; width: 76vw; height: 40vh; }
  .silla-caja model-viewer { width: 100%; height: 100%; --poster-color: transparent; }
  .silla-texto { position: absolute; left: 18px; right: 18px; top: 104px; display: flex; flex-direction: column; align-items: flex-start; gap: 10px; }
  .silla-texto h2 { margin-bottom: 6px; font-size: 56px; }
  .silla-texto h2 em { font-style: normal; color: var(--color-acido); }
  .silla-texto .frase { display: none; }
  .silla-texto .frase.movil { display: inline-flex; }
  .silla-texto .frase.movil:first-of-type { margin-top: 44vh; }
  .silla-texto .boton { margin-top: 8px; padding: 14px 22px; border-radius: 999px; background: var(--color-tinta); color: var(--color-papel);
    font-family: var(--font-titular); font-size: 13px; letter-spacing: .04em; text-decoration: none; transition: background-color .2s, color .2s; }
  .silla-texto .boton:hover, .silla-texto .boton:focus-visible { background: var(--color-acido); color: var(--color-tinta); }
  .pista-giro { position: absolute; left: 0; width: 100%; top: 66vh; text-align: center; font-size: 10px; }
  .velo-rojo { position: absolute; inset: 0; background: var(--color-bermellon); opacity: 0; pointer-events: none; }

}
/* ===== FIN PARTE DE SOFÍA ===== */
 
/* ===== INTERFAZ (Vicky): menú, INFO y barra de recorrido ===== */
 
/* ===== FIN INTERFAZ (Vicky) ===== */
 
/*  Pegatinas arrastrables (solo con ratón)  */
if (OG.escritorio) {
 OG.$$('.arrastrable').forEach((el) => {
   let x = 0, y = 0, ox = 0, oy = 0;
   el.addEventListener('pointerdown', (e) => {
     el.setPointerCapture(e.pointerId);
     ox = e.clientX - x; oy = e.clientY - y;
     gsap.to(el, { scale: 1.1, duration: 0.2 });
   });
   el.addEventListener('pointermove', (e) => {
     if (!el.hasPointerCapture(e.pointerId)) return;
     x = e.clientX - ox; y = e.clientY - oy;
     el.style.translate = `${x}px ${y}px`;
   });
   el.addEventListener('pointerup', () => gsap.to(el, { scale: 1, duration: 0.4, ease: 'elastic.out(1, .4)' }));
 });
}
 
/* ----- Movimiento reducido: la web sin animaciones ----- */
if (OG.reducido) {
 const comoScroll = (t) => Object.keys(t.vars).every((k) =>
   ['x', 'y', 'xPercent', 'yPercent', 'ease', 'duration', 'delay', 'parent', 'onUpdate', 'immediateRender', 'overwrite'].includes(k));
 const sinMovimiento = (anim) => {
   const piezas = anim.getChildren ? anim.getChildren(true, true, false) : [anim];
   piezas.forEach((t) => {
     t.vars.ease = comoScroll(t) ? 'none' : 'steps(1)';   // se aplica al refrescar (invalidateOnRefresh)
   });
   if (!anim.getChildren) anim.duration(0.01);   // las que se lanzan con toggleActions: al instante
 };
 ScrollTrigger.getAll().forEach((st) => st.animation && sinMovimiento(st.animation));
 OG.$$('model-viewer[autoplay]').forEach((mv) => mv.removeAttribute('autoplay'));   // la Tierra sin nubes en movimiento
 ScrollTrigger.refresh();
}