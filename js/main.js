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
/* ----- 01 · Espacio: la portada se va, la Tierra gira sola hasta Murcia y el giro se bloquea.
   #viaje es una sola escena fijada (pin + scrub) con el timeline OG.tlViaje; el 02 sigue en el mismo timeline. ----- */
OG.tlViaje = gsap.timeline({ defaults: { ease: 'none' } });
OG.stViaje = ScrollTrigger.create({
  trigger: '#viaje', start: 'top top', end: '+=650%',
  pin: true, scrub: OG.scrub(), animation: OG.tlViaje, invalidateOnRefresh: true,
});

OG.scrollDe = (t) => OG.stViaje.start + (OG.stViaje.end - OG.stViaje.start) * (t / Math.max(OG.tlViaje.duration(), 0.001));

const tierra = OG.$('#tierra');
const tl = OG.tlViaje;
let thetaInicio = -120;
const giro = { k: 0 };

gsap.set('#viaje .tierra-caja', { xPercent: -50, yPercent: -50, scale: 0.5, autoAlpha: 0 });
gsap.set('#viaje .palo', { scaleY: 0 });
gsap.set(['#viaje .cartel', '#viaje .aviso-giro', '#viaje .texto-tierra'], { autoAlpha: 0 });
gsap.set('#viaje .peg-llegados', { scale: 0 });

tl

  .to('#viaje .portada', { filter: 'blur(18px)', autoAlpha: 0, scale: 1.08, duration: 1 }, 0)
  .to('#viaje .tierra-caja', { scale: 1, autoAlpha: 1, duration: 1, ease: 'power2.out' }, 0.3)

  .addLabel('girar', 1.3)
  .to(giro, {
    k: 1, duration: 1, ease: 'power2.inOut',
    onUpdate: () => { if (giro.k > 0) tierra.cameraOrbit = `${OG.mezcla(thetaInicio, 0, giro.k)}deg 60deg 105%`; },
  }, 'girar')

  .to('#viaje .palo', { scaleY: 1, duration: 0.5, ease: 'power3.out' }, 1.9)
  .to('#viaje .cartel', { autoAlpha: 1, duration: 0.4 }, 2.3)
  .from('#viaje .cartel', { scale: 0.6, rotation: -14, duration: 0.4, ease: 'back.out(2)' }, 2.3)
  .to(['#viaje .aviso-giro', '#viaje .texto-tierra'], { autoAlpha: 1, duration: 0.4 }, 2.4)
  .to('#viaje .peg-llegados', { scale: 1, duration: 0.4, ease: 'back.out(2)' }, 2.5)

  .addLabel('bloqueo', 2.9)
  .to({}, { duration: 1 }, 'bloqueo');

OG.tramo(1, '01 / 08 — Espacio', '#F4F2EC', () => 0);


tl.eventCallback('onUpdate', () => {
  const libre = tl.time() < tl.labels.girar;
  tierra.toggleAttribute('camera-controls', libre);

  if (libre && tierra.getCameraOrbit) thetaInicio = (tierra.getCameraOrbit().theta * 180) / Math.PI;
});


OG.puntoBloqueo = () => OG.scrollDe(tl.labels.bloqueo + 0.5);
OG.alBloqueo = () => {
  const suavizado = OG.stViaje.getTween();
  if (suavizado) suavizado.progress(1);
  tierra.cameraOrbit = '0deg 60deg 105%';
  if (tierra.jumpCameraToGoal) tierra.jumpCameraToGoal();
};
/* ----- 02 · El barrio: zoom a la Tierra, nubes, la ciudad y el tractor que corta el césped ----- */
const tlv = OG.tlViaje;

gsap.set('#viaje .ciudad', { autoAlpha: 0 });
gsap.set('#viaje .edificios', { xPercent: -50 });

tlv
  .addLabel('zoom', 3.9)
  .to(['#viaje .marcador', '#viaje .aviso-giro', '#viaje .texto-tierra', '#viaje .peg-llegados'], { autoAlpha: 0, duration: 0.25 }, 'zoom')

  .to('#viaje .tierra-caja', { scale: 16, duration: 1.2, ease: 'power3.in' }, 'zoom')
  .to('#viaje .tierra-caja', { filter: 'blur(14px)', duration: 0.6, ease: 'power2.in' }, 4.3)
  .to('#viaje .tierra-caja', { autoAlpha: 0, duration: 0.35 }, 4.65);
tlv
  .fromTo('#viaje .n1', { xPercent: -10, yPercent: 60, scale: 0.6, autoAlpha: 0 }, { xPercent: -90, yPercent: -40, scale: 2.6, autoAlpha: 1, duration: 1.1 }, 4.4)
  .fromTo('#viaje .n2', { left: '40%', top: '50%', scale: 0.6, autoAlpha: 0 }, { xPercent: 90, yPercent: -60, scale: 2.8, autoAlpha: 1, duration: 1.1 }, 4.5)

  .to('#viaje .ciudad', { autoAlpha: 1, duration: 0.5 }, 4.9)
  .from('#viaje .edificios', { y: 120, duration: 0.8, ease: 'power2.out' }, 4.9)
  .set(['#viaje .tierra-caja', '#viaje .cielo'], { autoAlpha: 0 }, 5.4)
  .addLabel('barrio', 5.4);

OG.tramo(2, '02 / 08 — El barrio', '#F4F2EC', () => OG.scrollDe(tlv.labels.barrio));

const tractor = OG.$('#viaje .tractor');
const cespedAlto = OG.$('#viaje .cesped.alto');

function cortaCesped() {
  const borde = gsap.getProperty(tractor, 'x') + tractor.offsetWidth * 0.5;
  cespedAlto.style.setProperty('--corte', `${gsap.utils.clamp(0, 100, (borde / innerWidth) * 100)}%`);
}

tlv
  .fromTo(tractor, { x: () => -innerWidth * 0.25 }, { x: () => innerWidth * 1.1, duration: 2, onUpdate: cortaCesped }, 5.6);

// El titular entra con toggleActions: se lanza al llegar al segundo 5,8 de la escena y se deshace al volver atrás.
// No va con scrub: dura sus 0,6 s aunque la rueda se pare.
gsap.from('#viaje .ciudad .titulo', {
  y: 80, autoAlpha: 0, duration: 0.6, ease: 'back.out(1.6)',
  scrollTrigger: { trigger: '#viaje', start: () => OG.scrollDe(5.8), toggleActions: 'play none none reverse' },
});

OG.tlCabeza = gsap.timeline({ defaults: { ease: 'none' } });
OG.stCabeza = ScrollTrigger.create({
  trigger: '#cabeza', start: 'top top', end: '+=320%',
  pin: true, scrub: OG.scrub(), animation: OG.tlCabeza, invalidateOnRefresh: true,
});

OG.tlCabeza
  // el titular se va hacia arriba
  .to('.pelo-texto', { autoAlpha: 0, y: -40, duration: 0.5 }, 0.3)
  // 0 → 1 el lienzo sube media pantalla: la cara la llena y ya no se ve pelo
  .to('.lienzo', { y: () => -innerHeight * 0.5, duration: 1, ease: 'power1.inOut' }, 0)
  // los ojos pasan de mirar el pelo (arriba) a mirar la revista (abajo)
  .to('.pupila', { attr: { transform: 'translate(-14 34)' }, duration: 0.9, ease: 'power2.inOut' }, 0.1);

OG.tramo(3, '03 / 08 — Era pelo', '#161616', () => OG.stCabeza.start);

/*  03  La revista se levanta en las manos de la cara y el zoom entra en el papel. */
// la parte de abajo de la revista queda fuera de la pantalla
gsap.set('.revista-cara', { xPercent: -50, yPercent: 24 });
OG.tlCabeza.to('.revista-cara', { yPercent: 4, rotation: -1, duration: 0.5, ease: 'power2.out' }, 1.0);
OG.tlCabeza
  .addLabel('zoom', 1.6)
  .to('.lienzo', {
    scale: 7, duration: 1.2, ease: 'power3.in',
    transformOrigin: () => {
      const r = OG.$('.revista-cara').getBoundingClientRect();
      return `${innerWidth / 2 - r.width * 0.2}px ${innerHeight * 1.5 - r.height * 0.45}px`;
    },
  }, 'zoom')
  .to('.papel-zoom', { opacity: 1, duration: 0.3 }, 2.5);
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