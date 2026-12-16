/* FUNCIONES DE LA WEB. Los textos y precios están en datos.js */
'use strict';
const ICONOS = {
diag:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M7 12h2l2-4 2 8 2-4h2"/>',
llave:'<path d="M7 10h3V7L6.5 3.5a6 6 0 0 1 8 8l6 6a2.1 2.1 0 0 1-3 3l-6-6a6 6 0 0 1-8-8z"/>',
pc:'<path d="M3 19h18M5 6a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/>',
apps:'<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/><path d="M14 7h6M17 4v6"/>',
limpio:'<path d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>',
chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M10 10h4v4h-4zM3 10h3M3 14h3M18 10h3M18 14h3M10 3v3M14 3v3M10 18v3M14 18v3"/>',
giro:'<path d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5v4h4M4 13a8.1 8.1 0 0 0 15.5 2M20 19v-4h-4"/>',
escudo:'<path d="M12 3a12 12 0 0 0 8 3 12 12 0 0 1-8 15A12 12 0 0 1 4 6a12 12 0 0 0 8-3"/>',
disco:'<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.300 8-3V6M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3"/>',
ok:'<path d="M5 12l5 5L20 7"/>',mas:'<path d="M12 5v14M5 12h14"/>',menu:'<path d="M4 8h16M4 16h16"/>',
wa:'<path d="M3 21l1.650-3.800a9 9 0 1 1 3.400 2.900L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/>',
luna:'<path d="M12 3a6.500 6.500 0 0 0 8.500 8.500A8.600 8.600 0 1 1 12 3z"/>',
sol:'<circle cx="12" cy="12" r="4"/><path d="M12 3v1M12 20v1M3 12h1M20 12h1M5.600 5.600l.7.7M17.700 17.700l.7.7M18.400 5.600l-.7.7M6.300 17.700l-.7.7"/>',
lugar:'<circle cx="12" cy="11" r="3"/><path d="M17.700 16.700L12 22l-5.700-5.300a8 8 0 1 1 11.400 0z"/>',
reloj:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
quitar:'<path d="M6 6l12 12M18 6L6 18"/>',izq:'<path d="M15 5l-7 7 7 7"/>',der:'<path d="M9 5l7 7-7 7"/>',
estrella:'<path d="M12 2.500l2.900 6 6.600.900-4.800 4.600 1.200 6.500L12 17.300l-5.900 3.200 1.200-6.500L2.500 9.400l6.600-.900z"/>',
video:'<rect x="3" y="6" width="12" height="12" rx="3"/><path d="M15 10.500l5-3v9l-5-3z"/>',tel:'<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
micro:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',foto:'<path d="M5 7h2l2-2.500h6L17 7h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z"/><circle cx="12" cy="13" r="3.500"/>',
persona:'<circle cx="12" cy="9" r="4"/><path d="M4.500 20.500a7.500 7.500 0 0 1 15 0"/>',puntos:'<path d="M12 5v.01M12 12v.01M12 19v.01"/>',flecha:'<path d="M20 12H4M10 6l-6 6 6 6"/>',
cara:'<path d="M20 12V7a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h6l7-7zM13 20v-4a3 3 0 0 1 3-3h4M9 9v.01M15 9v.01M8.500 13a4 4 0 0 0 3 1.500"/>',clip:'<path d="M15 7l-6.500 6.500a1.500 1.500 0 0 0 3 3L18 10a3 3 0 0 0-6-6l-6.500 6.500a4.500 4.500 0 0 0 9 9L21 13"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v4h1"/>',baja:'<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M7 11l5 5 5-5M12 4v12"/>'
};
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const quieto = { matches: 'quieto' in document.documentElement.dataset }; // quien pide menos movimiento en su equipo (se decide en index.html)
const ico = (n, c = '') => `<svg class="ico ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICONOS[n]}</svg>`;
// Modo móvil: cada apartado ocupa una pantalla. Es la misma condición que en estilos.css
const movil = matchMedia('(max-width:640px) and (min-height:440px)');
// Ordenador: pantallas donde cabe un apartado completo
const salto = matchMedia('(min-width:641px) and (min-height:560px)');
const enlaceWa = t => `https://wa.me/${WHATSAPP}${t ? '?text=' + encodeURIComponent(t) : ''}`;
$$('[data-ico]').forEach(e => e.insertAdjacentHTML('afterbegin', ico(e.dataset.ico)));
$$('[data-wa]').forEach(e => { e.href = enlaceWa(); e.target = '_blank'; e.rel = 'noopener'; });

/* ---------- Menú y tema ---------- */
const menu = $('.menu'), abrir = $('.abrir');
const verMenu = v => { menu.classList.toggle('abierto', v); abrir.setAttribute('aria-expanded', v); };
abrir.onclick = () => verMenu(!menu.classList.contains('abierto'));
$$('.menu li a').forEach(a => a.onclick = () => verMenu(false));
$('.marca').onclick = e => { if (movil.matches) { e.preventDefault(); verMenu(false); $('.portada').scrollIntoView(); } };
addEventListener('keydown', e => e.key === 'Escape' && verMenu(false));
$('.tema').onclick = () => {
  const t = document.documentElement.dataset.tema === 'oscuro' ? 'claro' : 'oscuro';
  document.documentElement.dataset.tema = t;
  try { localStorage.setItem('tema', t); } catch { /* navegación privada */ }
};

/* ---------- Portátil: se abre y marca cada tarea según bajas; si subes, se desmarca ---------- */
$('#diag').innerHTML = [['disco', 'Disco'], ['chip', 'Controladores'], ['giro', 'Windows'], ['apps', 'Microsoft 365'], ['diag', 'Informe']]
  .map(([i, a]) => `<li>${ico(i)}${a}<i>${ico('ok')}</i></li>`).join('');
const fijo = $('.fijo'), portatil = $('.portatil'), tareas = $$('#diag li');
const RECORRIDO = .22;   // parte de la pantalla que hay que bajar para marcar los cinco checks. Menos, más rápido
const RITMO = 90;        // milisegundos entre check y check si se baja de golpe, para que siempre se vean uno a uno
let pedido = 0, meta = 0, hechos = 0, reloj = 0;
function marcar() {
  hechos += Math.sign(meta - hechos);
  tareas.forEach((li, i) => li.classList.toggle('hecho', i < hechos));
  reloj = hechos === meta ? 0 : setTimeout(marcar, RITMO);
}
function avance() {
  pedido = 0;
  const alto = innerHeight;
  // «falta»: cuánto queda para que el portátil esté en su sitio, en pantallas
  const falta = salto.matches ? fijo.getBoundingClientRect().top / alto : portatil.getBoundingClientRect().top / alto - .3;
  portatil.style.setProperty('--abre', quieto.matches ? 1 : Math.max(0, Math.min(1, (.62 - falta) / .42)));
  const p = (.2 - falta) / RECORRIDO;
  meta = quieto.matches ? 5 : Math.max(0, Math.min(5, Math.ceil(p * 5)));
  if (meta !== hechos && !reloj) marcar();
}
const pideAvance = () => { pedido ||= requestAnimationFrame(avance); };
addEventListener('scroll', pideAvance, { passive: true, capture: true }); addEventListener('resize', pideAvance); avance();

/* ---------- Ventanas ---------- */
$$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-cerrar]')) d.close(); }));

/* ---------- Solicitud ---------- */
const solicitud = { equipo: new Set(), programas: new Set(), modo: 'En remoto', zona: '' };
let grupo = 0;
function pintarProgramas() {
  const g = PROGRAMAS[grupo];
  $('#t-prog').textContent = g.grupo;
  $('#lista-prog').innerHTML = g.lista.map(([n, p]) => { const si = solicitud.programas.has(n); return `<li><button data-tipo="programas" data-nombre="${n}" aria-pressed="${si}"><div><h3>${n}</h3>${p ? `<p>${p}</p>` : ''}</div><span class="punto">${ico(si ? 'ok' : 'mas')}</span></button></li>`; }).join('');
}
$('#estante').innerHTML = PROGRAMAS.map((g, i) => `<button class="caja ${!g.img ? 'sola' : g.img === 'planos' ? 'corte' : ''}" data-grupo="${i}" aria-haspopup="dialog">${g.img ? `<img src="img/${g.img}.webp" alt="" loading="lazy">` : ico('baja')}<h3>${g.grupo}</h3><span class="mas">${ico('mas')}</span></button>`).join('');
$('#estante').onclick = e => { const b = e.target.closest('button'); if (b) { grupo = +b.dataset.grupo; pintarProgramas(); $('#v-programas').showModal(); } };

const ZONAS = {
  '': 'En Barcelona, Terrassa, Sabadell, Rubí y alrededores. Tu ubicación no se guarda.',
  buscando: 'Comprobando tu ubicación.',
  dentro: 'Estás en nuestra zona. Acordamos la visita por WhatsApp.',
  fuera: 'Estás fuera de nuestra zona. Podemos ayudarte en remoto.',
  sinpermiso: 'No vemos tu ubicación. Dinos tu barrio por WhatsApp.',
};
/* ---------- Mensaje de WhatsApp: los textos de cada servicio están en datos.js ---------- */
const saludo = () => { const h = new Date().getHours(); return `Hola, Ribal. ${h >= 6 && h < 14 ? '¡Buenos días!' : h >= 14 && h < 21 ? '¡Buenas tardes!' : '¡Buenas noches!'}`; };
function pintarSolicitud() {
  const { equipo, programas, modo, zona } = solicitud, n = equipo.size + programas.size;
  const fila = t => x => `<li><div class="fila"><div><h3>${x}</h3></div><button class="redondo" data-tipo="${t}" data-nombre="${x}" aria-label="Quitar ${x}">${ico('quitar')}</button></div></li>`;
  $('#elegidos').innerHTML = [...equipo].map(fila('equipo')).join('') + [...programas].map(fila('programas')).join('');
  $$('.doble').forEach(d => d.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.textContent === solicitud[d.dataset.campo])));
  const presencial = modo === 'Presencial';
  $('#zona').hidden = !presencial; $('#zona p').textContent = ZONAS[zona]; $('#zona button').hidden = zona === 'dentro' || zona === 'buscando';
  const texto = [saludo()];
  const lista = x => [...x].map(y => `* ${y}`).join('\n'), varios = programas.size > 1;
  if (equipo.size === 1) texto.push(SERVICIOS[[...equipo][0]].mensaje);
  else if (equipo.size) texto.push(`Necesito presupuesto para mi ordenador:\n${lista([...equipo].map(x => SERVICIOS[x].corto))}`);
  if (programas.size) texto.push(`${equipo.size ? 'También necesito' : 'Necesito'} presupuesto para ${varios ? 'estos programas' : 'este programa'}:\n${lista(programas)}`);
  texto.push(`Modalidad: ${!presencial ? 'remota' : zona === 'dentro' ? 'presencial (estoy en la zona de Barcelona)' : 'presencial (¿llegáis a mi zona?)'}`);
  texto.push('¡Gracias!');
  $('#enviar').href = enlaceWa(texto.join('\n\n'));
  const antes = $('#cuenta').textContent; $('#cuenta').textContent = `Tu solicitud: ${n}`;
  if (n && antes !== $('#cuenta').textContent && !quieto.matches) $('#barra').animate([{ scale: 1 }, { scale: 1.06 }, { scale: 1 }], { duration: 260, easing: 'ease-out' });
  $('#barra').classList.toggle('fuera', !n);
  $('#pide').textContent = `Solicitud: ${n}`; menu.classList.toggle('con-solicitud', n > 0);
  if (!n && $('#v-solicitud').open) $('#v-solicitud').close();
}
addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const { tipo, nombre } = b.dataset;
  if (nombre) {
    const c = solicitud[tipo], caja = b.closest('#lista-prog');
    c.has(nombre) ? c.delete(nombre) : c.add(nombre);
    pintarProgramas(); pintarSolicitud();
    if (caja) $(`#${caja.id} [data-nombre="${nombre}"]`).focus({ preventScroll: true });
  } else if (b.closest('.doble')) { solicitud[b.closest('.doble').dataset.campo] = b.textContent; pintarSolicitud(); }
});
$('#pedir').addEventListener('click', e => { e.currentTarget.href = enlaceWa(`${saludo()}\n\nNecesito presupuesto. Os cuento:`); });
$('#enviar').addEventListener('click', pintarSolicitud); // el saludo, según la hora a la que se envía
$('#barra').onclick = $('#pide').onclick = () => $('#v-solicitud').showModal();

/* La ubicación solo se pide al pulsar, se compara aquí mismo y no se envía a ningún sitio */
function distanciaKm(a, b, c, d) {
  const r = Math.PI / 180, h = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}
$('#zona button').onclick = () => {
  const fin = z => { solicitud.zona = z; pintarSolicitud(); };
  if (!navigator.geolocation) return fin('sinpermiso');
  fin('buscando');
  navigator.geolocation.getCurrentPosition(
    ({ coords: c }) => fin(distanciaKm(ZONA.lat, ZONA.lon, c.latitude, c.longitude) <= ZONA.km ? 'dentro' : 'fuera'),
    () => fin('sinpermiso'), { timeout: 10000, maximumAge: 600000 });
};
pintarProgramas(); pintarSolicitud();

/* ---------- ¿Qué le pasa a tu ordenador? ---------- */
let sintoma = 0;
$('#gente').innerHTML = SINTOMAS.map(s => `<div class="pose">${['claro', 'oscuro'].map(t => `<img class="en-${t}" src="img/${s.img}-${t}.webp" width="832" height="1040" alt="" loading="lazy">`).join('')}</div>`).join('');
$('#sintomas').innerHTML = SINTOMAS.map((s, i) => `<button class="ficha" data-i="${i}">${s.opcion}</button>`).join('');
function pintarSintoma() {
  const s = SINTOMAS[sintoma], mas = SERVICIOS[s.servicio];
  $$('#sintomas button').forEach((b, i) => b.setAttribute('aria-pressed', i === sintoma));
  $$('#gente .pose').forEach((f, i) => f.classList.toggle('ver', i === sintoma));
  $('#receta').innerHTML = `<div><h3>${s.servicio}</h3>${mas ? `<p>${[mas.info, mas.precio].filter(Boolean).join(', ')}</p>` : ''}</div>${s.ir ? `<a class="btn" href="#${s.ir}">Ver</a>` : `<button class="btn" id="anadir">Lo quiero</button>`}`;
  if (!s.ir) $('#anadir').onclick = () => { solicitud.equipo.add(s.servicio); pintarSolicitud(); $('#v-solicitud').showModal(); };
}
$('#sintomas').onclick = e => { const b = e.target.closest('button'); if (b) { sintoma = +b.dataset.i; pintarSintoma(); } };
pintarSintoma();

/* ---------- Opiniones: WhatsApp, Instagram y Google ---------- */
const estrellas = n => `<div class="estrellas" role="img" aria-label="${n} de 5 estrellas">${[1, 2, 3, 4, 5].map(i => ico('estrella', i > n ? 'no' : '')).join('')}</div>`;
const inicial = (n, c = '#667085') => `<span class="avatar" style="background:${c}" aria-hidden="true">${n[0]}</span>`;
const visto = '<svg class="visto" viewBox="0 0 18 11" aria-hidden="true"><path d="M1 6l3.500 3.500L12 1.500M7.500 8.500l1 1L16.500 1.500"/></svg>';
const onda = [4, 9, 14, 7, 11, 17, 12, 6, 13, 18, 9, 5, 12, 16, 8, 14, 10, 5, 11, 15, 7, 12, 6, 4].map((h, i) => `<rect x="${i * 5}" y="${10 - h / 2}" width="2.500" height="${h}" rx="1.200"/>`).join('');
function mensaje(m, wa) {
  if (!m.de) return `<p class="dia">${m.hora}</p>`;
  const pie = wa ? `<span class="hora">${m.hora}${m.de === 'yo' ? visto : ''}</span>` : '';
  const dentro = m.voz ? `<span class="voz"><span class="diamante claro"></span>${ico('micro')}<i></i><svg viewBox="-7 0 125 20" aria-hidden="true"><circle cx="-2" cy="10" r="4.500"/>${onda}</svg><small>${m.voz}</small></span>`
    : `${m.foto ? `<img src="img/${m.foto}" width="900" height="675" alt="Foto enviada por el cliente" loading="lazy">` : ''}<span>${m.texto}</span>`;
  return `<div class="msj ${m.de} ${m.foto ? 'con-foto' : ''} ${m.reaccion ? 'con-reac' : ''}">${dentro}${pie}${m.reaccion ? `<span class="reac">${m.reaccion}</span>` : ''}</div>`;
}
const G = '<svg class="g" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.600 12.200c0-.8-.1-1.500-.2-2.200H12v4.300h5.900a5.100 5.100 0 0 1-2.200 3.300v2.800h3.600c2.100-1.900 3.300-4.800 3.300-8.200z"/><path fill="#34A853" d="M12 23c3 0 5.500-1 7.300-2.700l-3.600-2.700c-1 .7-2.200 1-3.700 1-2.900 0-5.300-1.900-6.200-4.500H2.200v2.800A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.800 14.100a6.600 6.600 0 0 1 0-4.200V7.100H2.200a11 11 0 0 0 0 9.800z"/><path fill="#EA4335" d="M12 5.400c1.600 0 3.100.6 4.200 1.600l3.200-3.100A11 11 0 0 0 2.200 7.100l3.600 2.800C6.700 7.300 9.100 5.400 12 5.400z"/></svg>';
const ESTADO = '<div class="estado" aria-hidden="true"><b>9:41</b><i class="isla"></i><svg viewBox="0 0 44 12"><path d="M0 8h3v4H0zM5 5.500h3V12H5zM10 3h3v9h-3zM15 0h3v12h-3z"/><rect x="23.500" y=".5" width="17" height="11" rx="3" fill="none" stroke="currentColor"/><rect x="25.500" y="2.500" width="11" height="7" rx="1.500"/><path d="M42 4v4c1.300-.5 1.300-3.500 0-4z"/></svg></div>';
const TARJETAS = {
  whatsapp: o => `<div class="movil wsp">${ESTADO}<header>${ico('flecha')}<span class="avatar vacio">${ico('persona')}</span><div><b>${o.prefijo} <span class="borroso" aria-label="número oculto">600 00 00 00</span></b><small>en línea</small></div>${ico('video')}${ico('tel')}${ico('puntos')}</header><div class="charla"><p class="dia">Hoy</p>${o.mensajes.map(m => mensaje(m, true)).join('')}</div><footer><span>${ico('cara')}<em>Mensaje</em>${ico('clip')}${ico('foto')}</span><i>${ico('micro')}</i></footer></div>`,
  instagram: o => `<div class="movil ig">${ESTADO}<header>${ico('izq')}<span class="aro">${inicial(o.nombre, '#8A5A44')}</span><div><b>${o.nombre}</b><small>En línea</small></div>${ico('tel')}${ico('video')}</header><div class="charla">${o.mensajes.map(m => mensaje(m)).join('')}</div><footer><i>${ico('foto')}</i><span>Enviar mensaje</span></footer></div>`,
  google: o => `<div class="resenas">${o.resenas.map(r => `<article class="resena"><header>${inicial(r.nombre, r.color)}<div><b>${r.nombre}</b><small>${r.fecha}</small></div>${G}</header>${estrellas(r.estrellas)}<p>${r.texto}</p>${r.respuesta ? `<div class="contesta"><b>Respuesta de Ribal</b><p>${r.respuesta}</p></div>` : ''}</article>`).join('')}</div>`,
};
const CANAL = { whatsapp: 'Conversación de WhatsApp', instagram: 'Conversación de Instagram', google: 'Reseñas de Google' };
/* Lo marcado con «muestra: true» no se enseña en la web publicada */
const enCasa = ['', 'localhost', '127.0.0.1'].includes(location.hostname) && !new URLSearchParams(location.search).has('publicada');
const visibles = OPINIONES.filter(o => enCasa || !o.muestra)
  .map(o => o.resenas ? { ...o, resenas: o.resenas.filter(r => enCasa || !r.muestra) } : o).filter(o => !o.resenas || o.resenas.length);
$('#opiniones').hidden = !visibles.length;
$('#carrusel').classList.toggle('dos', visibles.length < 3);
$('#carrusel').innerHTML = visibles.map(o => `<figure class="opinion de-${o.tipo}" tabindex="0" aria-label="${CANAL[o.tipo]}">${TARJETAS[o.tipo](o)}</figure>`).join('');
/* Al pulsar una tarjeta pasa delante y se endereza; al pulsarla otra vez vuelve a su sitio */
const traer = f => { const si = !f.classList.contains('delante'); $$('.opinion').forEach(o => o.classList.toggle('delante', o === f && si)); };
$('#carrusel').onclick = e => { const f = e.target.closest('.opinion'); if (f) traer(f); };
$('#carrusel').onkeydown = e => { if (e.key === 'Enter' && e.target.matches('.opinion')) traer(e.target); };
const carrusel = $('#carrusel'), paso = () => (carrusel.firstElementChild?.offsetWidth || 0) + 20;
const flechas = () => {
  $('#ant').parentElement.hidden = carrusel.scrollWidth <= carrusel.clientWidth + 8;   // si caben todas, sobran las flechas
  $('#ant').disabled = carrusel.scrollLeft < 8; $('#sig').disabled = carrusel.scrollLeft + carrusel.clientWidth > carrusel.scrollWidth - 8;
};
const mover = d => carrusel.scrollBy({ left: d * paso(), behavior: quieto.matches ? 'auto' : 'smooth' });
$('#ant').onclick = () => mover(-1); $('#sig').onclick = () => mover(1);
carrusel.addEventListener('scroll', flechas, { passive: true }); addEventListener('resize', flechas); flechas();
/* Los mensajes van llegando uno a uno la primera vez que se ve cada conversación */
if (!quieto.matches && 'IntersectionObserver' in window) {
  const ojo = new IntersectionObserver(vs => vs.forEach(v => { if (v.isIntersecting) { v.target.classList.add('llega'); ojo.unobserve(v.target); } }), { threshold: .35 });
  $$('.charla').forEach(c => { [...c.children].forEach((m, i) => m.style.setProperty('--i', i)); c.classList.add('espera'); ojo.observe(c); });
}

/* ---------- Preguntas ---------- */
const preguntas = n => PREGUNTAS.map(([p, r]) => `<details name="${n}"><summary>${p}${ico('mas')}</summary><p>${r}</p></details>`).join('');
$('#faq').innerHTML = preguntas('faq'); $('#faq-todas').innerHTML = preguntas('faq-todas');
$('#todas').textContent = `Ver las ${PREGUNTAS.length} preguntas`;
/* En el móvil se ven las primeras y las respuestas se abren en una ventana, para que la pantalla no crezca */
const verPreguntas = i => {
  $$('#faq-todas details').forEach((d, n) => { d.open = n === i; });
  $('#v-preguntas').showModal(); $('#v-preguntas').scrollTop = 0;
  if (i > 0) $$('#faq-todas details')[i].scrollIntoView({ block: 'nearest' });
};
$('#todas').onclick = () => verPreguntas(-1);
$('#faq').addEventListener('click', e => {
  const d = movil.matches && e.target.closest('details');
  if (d && e.target.closest('summary')) { e.preventDefault(); verPreguntas([...d.parentElement.children].indexOf(d)); }
});

/* ---------- Móvil: puntos que dicen en qué pantalla estás ---------- */
const pantallas = ['.portada', '.fijo', '#sintoma', '#programas', '#opiniones', '.final'].map($).filter(p => !p.hidden);
$('#paginas').innerHTML = pantallas.map(() => '<i></i>').join('');
if ('IntersectionObserver' in window) {
  const mira = new IntersectionObserver(vs => vs.forEach(v => $('#paginas').children[pantallas.indexOf(v.target)].classList.toggle('aqui', v.isIntersecting)), { rootMargin: '-50% 0px -50% 0px' });
  pantallas.forEach(p => mira.observe(p));
}
/* Cada conversación se reduce lo justo para caber entera en la pantalla. En ordenador se reducen todas a la vez */
function ajustarOpiniones() {
  const e = carrusel.style; e.width = e.scale = e.transformOrigin = e.margin = '';
  $$('.opinion').forEach(o => { o.firstElementChild.style.zoom = ''; });   // antes de medir, fuera la reducción del móvil
  if (salto.matches) {
    const cabe = Math.min(1180, innerWidth - 40), juntas = innerWidth > 800, ancho = juntas ? Math.max(cabe, 960) : cabe;
    if (juntas) e.width = ancho + 'px';
    const hueco = innerHeight - 196 - $('.op-cab').offsetHeight, alto = Math.max(...$$('.opinion').map(o => o.offsetTop - (juntas ? 0 : carrusel.offsetTop) + o.offsetHeight));
    const z = Math.max(.42, Math.min(1, cabe / ancho, hueco / alto)), c = getComputedStyle(carrusel), arriba = parseFloat(c.marginTop), abajo = parseFloat(c.marginBottom);
    // Se encoge con «scale», que todos los navegadores calculan igual, y se quita el hueco que deja
    const w = juntas ? ancho : document.documentElement.clientWidth / z;
    e.width = w + 'px'; e.scale = z.toFixed(3); e.transformOrigin = 'top center';
    e.margin = `${arriba * z}px 0 ${abajo * z - carrusel.offsetHeight * (1 - z)}px ${(document.documentElement.clientWidth - w) / 2}px`;
  }
  $$('.opinion').forEach(o => {
    const t = o.firstElementChild; t.style.zoom = '';
    if (!movil.matches) return;
    for (let z = 1; z > .58 && t.getBoundingClientRect().height > o.clientHeight + 1; ) t.style.zoom = z = +(z - .03).toFixed(2);
  });
  flechas();
}
document.fonts.ready.then(ajustarOpiniones);

/* ---------- Ordenador: cada gesto lleva al apartado siguiente, completo ----------
   Para quitarlo, pon SALTOS en false. Si un apartado no cabe en la pantalla, se baja por él de forma normal. */
const SALTOS = true;
const DURA = 1000;   // milisegundos que tarda en pasar de un apartado a otro (más alto = más lento)
const apartados = ['.portada', '.fijo', '#sintoma', '#programas', '#como', '#opiniones', '#preguntas', '.cierre'].map($).filter(a => !a.hidden);
const enPantalla = () => apartados.reduce((m, a, n) => a.offsetHeight && a.getBoundingClientRect().top <= innerHeight * .4 ? n : m, 0);
let viaje = null, ultimo = -1e4, ritmo = 30, valle = 0, pico = 0, desde = -1e4, pendiente = 0;
function viajar(a, alFinal) {
  const r = a.getBoundingClientRect(), y0 = scrollY, y1 = Math.min(document.documentElement.scrollHeight - innerHeight, Math.round(y0 + (alFinal ? r.bottom - innerHeight : r.top)));
  const t0 = performance.now(), este = viaje = { a };
  if (quieto.matches) { viaje = null; return scrollTo({ top: y1, behavior: 'instant' }); }
  (function cuadro(t) {
    if (viaje !== este) return;
    const p = Math.max(0, Math.min(1, (t - t0) / DURA)), s = p * p * (3 - 2 * p);   // arranca y frena suave
    scrollTo({ top: y0 + (y1 - y0) * s, behavior: 'instant' });
    if (p < 1) requestAnimationFrame(cuadro); else { viaje = null; const x = pendiente; pendiente = 0; if (x) pasar(x, performance.now()); }
  })(t0);
}
function pasar(sentido, ahora) {
  const i = enPantalla(), c = apartados[i].getBoundingClientRect(), baja = sentido > 0;
  const d = apartados[(baja ? c.top > 4 : c.top < -4) ? i : i + sentido];
  if (!d) return false;
  desde = ahora; viajar(d, !baja && d.offsetHeight > innerHeight + 4);
  return true;
}
addEventListener('wheel', e => {
  if (!SALTOS || !salto.matches || e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || $('dialog[open]')) return;
  const ahora = e.timeStamp, f = Math.abs(e.deltaY) * (e.deltaMode ? 30 : 1), baja = e.deltaY > 0;
  // Un gesto = un apartado. La inercia del panel táctil va perdiendo fuerza: solo cuenta como gesto nuevo
  // si hubo una pausa, si la fuerza vuelve a subir con claridad o si se sigue empujando un buen rato.
  // En una máquina virtual o por escritorio remoto, el panel llega como muchos giros de rueda cada vez más separados:
  // por eso la pausa se compara con el ritmo que llevaban, y una racha entera cuenta como un solo gesto
  const t = ahora - desde, hueco = ahora - ultimo, pausa = hueco > Math.max(140, Math.min(900, ritmo * 2.5));
  const nuevo = pausa || (t > 450 && f > valle * 1.8 + 20) || (t > 1700 && f >= 80 && f > pico * .7 && hueco < 70 && ritmo < 70);
  pico = nuevo ? f : Math.max(pico, f);
  ultimo = ahora; ritmo = pausa ? 30 : Math.max(30, hueco, ritmo * .7); valle = t < 450 || nuevo ? f : Math.min(valle, f);
  if (viaje) { if (t > 450 && nuevo) pendiente = baja ? 1 : -1; return e.preventDefault(); }   // gesto hecho durante el salto: espera su turno
  const c = apartados[enPantalla()].getBoundingClientRect(), alto = innerHeight;
  if (c.height > alto + 4 && (baja ? c.bottom > alto + 4 : c.top < -4)) return;   // apartado más alto que la pantalla
  if (!nuevo || pasar(baja ? 1 : -1, ahora)) e.preventDefault();
}, { passive: false });
/* Si se arrastra la barra, se toca la pantalla o se usa el teclado, manda la persona */
['pointerdown', 'keydown', 'touchstart'].forEach(x => addEventListener(x, () => { viaje = null; pendiente = 0; }, { passive: true }));

/* Al cambiar el tamaño de la ventana se queda en el mismo apartado */
let actual = apartados[0], guardando = 0, cambio = -1e4, pedidoTam = 0;
addEventListener('scroll', () => { clearTimeout(guardando); guardando = setTimeout(() => { if (performance.now() - cambio > 300) actual = apartados[enPantalla()]; }, 120); }, { passive: true, capture: true });
function recolocar() {
  pedidoTam = 0; ajustarOpiniones();
  let a = actual; if (!a.offsetHeight) a = apartados[apartados.indexOf(a) + 1];
  a = pantallaDe(a);
  if ((salto.matches || movil.matches) && a.offsetHeight <= innerHeight + 4) a.scrollIntoView({ behavior: 'instant' });
}
addEventListener('resize', () => { cambio = performance.now(); viaje = null; pendiente = 0; pedidoTam ||= requestAnimationFrame(recolocar); });

/* Las fotos se preparan con antelación para que ningún apartado espere por ellas */
addEventListener('load', () => (window.requestIdleCallback || (f => setTimeout(f, 300)))(() =>
  $$('#gente img, #estante img, .lado img, .cierre img').filter(i => i.parentElement && getComputedStyle(i).display !== 'none').forEach(i => { i.loading = 'eager'; i.decode?.().catch(() => {}); })));

/* En el móvil, los enlaces llevan al principio de la pantalla donde está ese apartado */
const pantallaDe = e => (movil.matches && e.closest('.final')) || e;
addEventListener('click', e => {
  const a = movil.matches && e.target.closest('a[href^="#"]'), d = a && a.hash.length > 1 && document.getElementById(a.hash.slice(1));
  if (d) { e.preventDefault(); pantallaDe(d).scrollIntoView(); }
});

/* Enlaces directos (#programas): el contenido se crea aquí, así que se coloca la página al terminar de cargar */
addEventListener('load', () => {
  const destino = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  if (destino) document.fonts.ready.then(() => pantallaDe(destino).scrollIntoView({ behavior: 'instant' }));
});
