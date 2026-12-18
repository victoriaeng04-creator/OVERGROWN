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


gsap.set('.libro', { xPercent: -50, yPercent: -50 });
const anchoPagina = () => OG.$('.libro').offsetWidth / 2;
const enMovil = (lado) => () => (OG.movil() ? (lado * anchoPagina()) / 2 : 0); 

const tlRevista = gsap.timeline({ defaults: { ease: 'none' } })

  .fromTo('#revista .pantalla', { backgroundColor: '#F4F2EC' }, { backgroundColor: '#F3F500', duration: 0.6 }, 0)
  .from('.libro', { scale: 0.6, autoAlpha: 0, duration: 0.8, ease: 'power2.out' }, 0)

  .fromTo('.libro', { x: enMovil(-1) }, { x: enMovil(1), duration: 1.2, ease: 'power1.inOut' }, 0.9)
  .to('.hoja', { rotationY: -180, duration: 1.2, ease: 'power1.inOut' }, 0.9)
  .fromTo('.hoja .frente', { boxShadow: '0 0 0 rgb(22 22 22 / 0)' }, { boxShadow: '-40px 20px 50px rgb(22 22 22 / .35)', duration: 0.6, yoyo: true, repeat: 1 }, 0.9)
  .to('.libro', { x: enMovil(-1), duration: 0.8, ease: 'power1.inOut' }, 2.4)
  .to({}, { duration: 0.4 });

if (OG.escritorio && !OG.reducido) {
  OG.$$('.reticula line').forEach((l) => { l.style.strokeDasharray = 3000; l.style.strokeDashoffset = 3000; });
  tlRevista.to('.reticula line', { strokeDashoffset: 0, duration: 0.8, stagger: 0.03 }, 0.2);
}

const pliego = OG.$('.pliego');
tlRevista.eventCallback('onUpdate', () => { pliego.textContent = tlRevista.time() > 1.5 ? 'PLIEGO 2 / 2' : 'PLIEGO 1 / 2'; });
const stRevista = ScrollTrigger.create({ trigger: '#revista', start: 'top top', end: '+=320%', pin: true, scrub: OG.scrub(), animation: tlRevista, invalidateOnRefresh: true });
OG.tramo(4, '04 / 08 — Revista', '#161616', () => stRevista.start - innerHeight * 0.3);

/* ----- parte 5 tarjetas de servicios    ----- */
const pistaH = OG.$('.pista-h');
const recorrido = () => pistaH.scrollWidth - innerWidth;

const tlServ = gsap.timeline({ defaults: { ease: 'none' } })
  .to(pistaH, { x: () => -recorrido(), duration: 1 }, 0)
  .to('.avance-serv b', { scaleX: 1, duration: 1 }, 0);
const stServ = ScrollTrigger.create({
  trigger: '#servicios', start: 'top top', end: () => '+=' + recorrido() * 1.8,
  pin: true, scrub: OG.scrub(), animation: tlServ, invalidateOnRefresh: true,
});
const movH = tlServ.getChildren()[0];
OG.$$('.tarjeta .icono').forEach((icono) => gsap.from(icono, {
  rotation: -120, scale: 0.3, duration: 0.7, ease: 'back.out(1.6)',
  scrollTrigger: { trigger: icono, containerAnimation: movH, start: 'left 85%', toggleActions: 'play none none reverse' },
}));
OG.tramo(5, '05 / 08 — Servicios', '#F4F2EC', () => stServ.start - innerHeight * 0.5);
/* ===== FIN PARTE DE SERGIO ===== */
 
 
/* ===== PARTE DE SOFÍA: 06 Tu silla, 07 Pide hora y 08 De vuelta ===== */
 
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