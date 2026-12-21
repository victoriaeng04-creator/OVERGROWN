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

   const silla = OG.$('#silla3d');
   const cam = { theta: -35, phi: 72, radio: 105, fov: 30, y: 0.85 };
   const aplicaCam = () => {
     silla.cameraOrbit = `${cam.theta}deg ${cam.phi}deg ${cam.radio}%`;
     silla.fieldOfView = `${cam.fov}deg`;
     silla.cameraTarget = `0m ${cam.y}m 0m`;
   };
   silla.interpolationDecay = 30;
   gsap.set('.silla-caja', { yPercent: () => (OG.movil() ? 0 : -50) });
   
   const tlSilla = gsap.timeline({ defaults: { ease: 'none' }, onUpdate: aplicaCam })
     // zoom a la silla hasta que ocupa media pantalla, girando con el scroll
     .from('.silla-caja', { scale: 0.55, duration: 1, ease: 'power2.out' }, 0)
     .to(cam, { theta: 325, duration: 2.2 }, 0)
     .from('.silla-texto h2', { y: 60, autoAlpha: 0, duration: 0.4 }, 0.1)
     // las frases son pegatinas que caen una a una
     .from('.silla-texto .frase', { y: -innerHeight * 0.6, rotation: () => gsap.utils.random(-30, 30), autoAlpha: 0, duration: 0.5, ease: 'bounce.out', stagger: 0.3 }, 0.4)
     .from('.silla-texto .boton', { autoAlpha: 0, duration: 0.3 }, 1.8);
     tlSilla
 
  .addLabel('sentarse', 2.3)
  .to(['.silla-texto', '.pista-giro'], { autoAlpha: 0, duration: 0.3 }, 'sentarse')
  .to('.silla-caja', { x: () => { const r = OG.$('.silla-caja').getBoundingClientRect(); return innerWidth / 2 - (r.left + r.width / 2); }, duration: 0.7, ease: 'power2.inOut' }, 'sentarse')
  .to(cam, { theta: 360, phi: 80, duration: 0.7, ease: 'power2.inOut' }, 'sentarse')
  .to(cam, { fov: 7, y: 0.66, duration: 1.1, ease: 'power3.in' }, 3.0)
  .to('.silla-caja', { scale: 1.6, duration: 1.1, ease: 'power3.in' }, 3.0)
  .to('.velo-rojo', { opacity: 1, duration: 0.3 }, 3.8);
   const stSilla = ScrollTrigger.create({ trigger: '#silla', start: 'top top', end: '+=420%', pin: true, scrub: OG.scrub(), animation: tlSilla, invalidateOnRefresh: true });
   OG.tramo(6, '06 / 08 — Tu silla', '#161616', () => stSilla.start);
   const form = OG.$('.formulario');

const hoy = new Date(); hoy.setMinutes(hoy.getMinutes() - hoy.getTimezoneOffset());
form.dia.min = hoy.toISOString().slice(0, 10);

function marca(campo, mensaje) {
  campo.setAttribute('aria-invalid', mensaje ? 'true' : 'false');
  const error = campo.closest('label').querySelector('.error');
  if (error) error.textContent = mensaje || '';
  return !mensaje;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const ok = [
    marca(form.nombre, form.nombre.value.trim() ? '' : 'Dinos cómo te llamas.'),
    marca(form.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.value) ? '' : 'Revisa el email.'),
    marca(form.dia, form.dia.value && form.dia.value >= form.dia.min ? '' : 'Elige un día a partir de hoy.'),
  ].every(Boolean);
  OG.$('[data-error-acepto]').textContent = form.acepto.checked ? '' : 'Necesitamos tu permiso para guardar los datos.';
  if (!ok || !form.acepto.checked) return;
  // aquí iría el envío real; en esta web solo se confirma en pantalla
  OG.$$('label, fieldset, button, [data-error-acepto]', form).forEach((el) => (el.hidden = true));
  OG.$('.hecho', form).classList.add('visible');
});

// el formulario entra cuando la sección llega a la pantalla (toggleActions): se lanza una vez al entrar y se deshace al volver
gsap.from('#cita .formulario > label, #cita .formulario > fieldset, #cita .formulario > button', {
  y: 30, autoAlpha: 0, duration: 0.5, stagger: 0.05, ease: 'power2.out',
  scrollTrigger: { trigger: '#cita', start: 'top 60%', toggleActions: 'play none none reverse' },
});

const stCita = ScrollTrigger.create({ trigger: '#cita', start: 'top top' });
OG.tramo(7, '07 / 08 — Cita', '#161616', () => stCita.start - innerHeight * 0.5);
const capasFinales = ['#regreso .marcador', '#regreso .aviso-giro', '#regreso .texto-tierra', '#regreso .peg-llegados'];
gsap.set('#regreso .tierra-caja', { xPercent: -50, yPercent: -50, autoAlpha: 0 });
gsap.set(capasFinales, { autoAlpha: 0 });

const tlRegreso = gsap.timeline({ defaults: { ease: 'none' } })
  .fromTo('#regreso .tierra-caja', { scale: 0.5, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1, ease: 'power2.out', immediateRender: false }, 0.2)
  .to(capasFinales, { autoAlpha: 1, duration: 0.3 }, 1.3)
  .to({}, { duration: 0.6 });

let saltando = false;
const stRegreso = ScrollTrigger.create({
  trigger: '#regreso', start: 'top top', end: '+=200%', pin: true, scrub: OG.scrub(), animation: tlRegreso, invalidateOnRefresh: true,
  onUpdate: (self) => {
    // con movimiento reducido no hay bucle
    if (OG.reducido || saltando || self.direction < 0 || self.progress < 0.995 || !OG.puntoBloqueo) return;
    saltando = true;
    OG.lenis.scrollTo(OG.puntoBloqueo(), { immediate: true, force: true });
    ScrollTrigger.update();
    OG.alBloqueo();
    requestAnimationFrame(() => (saltando = false));
  },
});
OG.tramo(8, '08 / 08 — De vuelta', '#F4F2EC', () => stRegreso.start);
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