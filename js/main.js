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
 
/* ===== FIN PARTE DE SOFÍA ===== */
 
/* ===== INTERFAZ (Vicky): menú, INFO y barra de recorrido ===== */
 const capa = OG.$('#capa-menu');
const botonMenu = OG.$('.boton-menu');

function abrirMenu() {
  capa.classList.add('abierta');
  botonMenu.setAttribute('aria-expanded', 'true');
  OG.lenis.stop();
  if (!OG.reducido) {
    gsap.from(OG.$$('.pegs .peg', capa), { y: -innerHeight, rotation: () => gsap.utils.random(-40, 40), duration: 0.9, ease: 'bounce.out', stagger: 0.07 });
  }
  OG.$('.cerrar', capa).focus();
}
function cerrarMenu() {
  if (!capa.classList.contains('abierta')) return;
  capa.classList.remove('abierta');
  botonMenu.setAttribute('aria-expanded', 'false');
  OG.lenis.start();
  botonMenu.focus();
}
botonMenu.addEventListener('click', abrirMenu);
OG.$('.cerrar', capa).addEventListener('click', cerrarMenu);
OG.$$('[data-ir]', capa).forEach((a) => a.addEventListener('click', cerrarMenu));
addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarMenu(); });

/*  INFO: créditos y contacto (escritorio)  */
const info = OG.$('dialog.info');
OG.$('[data-info]').addEventListener('click', () => info.showModal());
info.addEventListener('click', (e) => { if (e.target === info) info.close(); });

/*  Barra de recorrido */
const ui = OG.$('.ui');
const textoSeccion = OG.$('.seccion-actual');
let actual = -1;

function barra() {
  const tramos = [...OG.tramos].sort((a, b) => a.numero - b.numero);
  if (!tramos.length) return;
  const y = OG.lenis.scroll;
  const inicios = tramos.map((t) => t.inicio()).concat(OG.fin());

  let i = 0;
  while (i < tramos.length - 1 && y >= inicios[i + 1]) i++;

  const dentro = gsap.utils.clamp(0, 1, (y - inicios[i]) / (inicios[i + 1] - inicios[i] || 1));
  const avance = gsap.utils.clamp(0, 1, (tramos[i].numero - 1 + dentro) / 8);
  ui.style.setProperty('--avance', `${(avance * 100).toFixed(2)}%`);

  if (i !== actual) {
    actual = i;
    textoSeccion.textContent = tramos[i].nombre;
    ui.style.setProperty('--tinta-ui', tramos[i].tinta);
  }
}
OG.lenis.on('scroll', barra);
ScrollTrigger.addEventListener('refresh', barra);
barra();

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