/* CONTENIDO DE LA WEB. Para cambiar un texto, un precio o un programa, solo se toca este archivo.
   Precios: escribe '35 €' o 'desde 25 €'. Si se deja '' no aparece nada y el cliente lo consulta. */
const WHATSAPP = '34692451960';

// Visitas presenciales: 25 km desde el centro de Barcelona. Dentro quedan Terrassa (24 km), Sabadell (19 km) y Rubí (16 km)
const ZONA = { lat: 41.387, lon: 2.170, km: 25 };

// Servicios para el equipo: se ofrecen en «¿Qué le pasa a tu ordenador?». «mensaje» es lo que te llega por WhatsApp y «corto», si piden varias cosas
const SERVICIOS = {
  'Puesta a punto': { info: 'Sistema actualizado', precio: '', mensaje: 'Mi ordenador va muy lento y necesito presupuesto para una puesta a punto.', corto: 'Puesta a punto (va muy lento)' },
  'Diagnóstico': { info: 'Revisión completa e informe', precio: '', mensaje: 'Mi ordenador no funciona bien y necesito presupuesto para una revisión.', corto: 'Revisión (no funciona bien)' },
  'Equipo nuevo': { info: 'Configurado y listo para usar', precio: '', mensaje: 'Tengo un ordenador nuevo y necesito presupuesto para dejarlo configurado.', corto: 'Configurar un equipo nuevo' },
  'Limpieza': { info: 'Recuperas espacio', precio: '', mensaje: 'No me queda espacio en el ordenador y necesito presupuesto para una limpieza.', corto: 'Limpieza (no queda espacio)' },
};

// Programas: [nombre, precio]. Con el precio en '' solo sale el nombre; los detalles se hablan por WhatsApp
const PROGRAMAS = [
  { grupo: 'Oficina', img: 'libreta', lista: [['Microsoft 365 Básico', ''], ['Microsoft 365 Premium', ''], ['Adobe Premium', '']] },
  { grupo: 'Edición', img: 'camara', lista: [['Adobe Premiere Pro', ''], ['Adobe Photoshop', ''], ['Adobe After Effects', ''], ['CapCut Pro', ''], ['Filmora', '']] },
  { grupo: 'Música', img: 'cascos', lista: [['Ableton Live', '']] },
  { grupo: 'Diseño y planos', img: 'planos', lista: [['AutoCAD', ''], ['CorelDRAW', ''], ['SketchUp Pro', '']] },
  { grupo: 'Sistema operativo', img: 'windows', lista: [['Windows 11 Home', ''], ['Windows 11 Pro', ''], ['Parallels (macOS)', '']] },
  { grupo: 'Emuladores', img: 'mando', lista: [['Dolphin', ''], ['DuckStation', ''], ['melonDS', ''], ['Mesen2', ''], ['Project64', ''], ['PPSSPP', ''], ['PCSX2', '']] },
];

// «¿Qué le pasa a tu ordenador?». Con «ir» lleva a una sección
const SINTOMAS = [
  { opcion: 'Va muy lento', img: 'lento', servicio: 'Puesta a punto' },
  { opcion: 'Algo falla', img: 'fallo', servicio: 'Diagnóstico' },
  { opcion: 'Quiero un programa', img: 'programa', servicio: 'Tus programas', ir: 'programas' },
  { opcion: 'Es nuevo', img: 'nuevo', servicio: 'Equipo nuevo' },
  { opcion: 'No queda espacio', img: 'espacio', servicio: 'Limpieza' },
  { opcion: 'No lo sé', img: 'duda', servicio: 'Diagnóstico' },
];

/* OPINIONES. Tres formatos: 'instagram', 'google' y 'whatsapp'.
   Mensajes: de 'ellos' (cliente) o 'yo' (Ribal). Pueden llevar texto, foto o voz (duración), y reaccion. */
const OPINIONES = [
  { tipo: 'instagram', muestra: false, nombre: 'Maciel', mensajes: [
    { de: 'ellos', texto: 'Hola, ¿confirmamos la hora de conexión remota que te solicité por wsp?' },
    { de: 'yo', texto: 'Hola, Maciel. ¡Sí, claro!<br>Estamos a las 18:00, según lo acordado, y lo dejamos listo.' },
    { de: 'ellos', texto: '¡Súpeeer!' },
    { hora: 'Hoy, 19:42' },
    { de: 'ellos', texto: 'Ya está todo: el correo, Office y hasta la impresora', reaccion: '❤️' },
    { de: 'ellos', texto: 'Os voy a recomendar a toda la oficina 🙌' },
  ] },
  { tipo: 'google', muestra: false, resenas: [
    { nombre: 'Olga', color: '#8D6E63', estrellas: 5, fecha: 'Diciembre de 2026', texto: 'Tardaba muchísimo en arrancar. Se conectaron a distancia, me fueron explicando todo y ahora va como el primer día.' },
    { nombre: 'Bryan', color: '#2F6F8F', estrellas: 5, fecha: 'Diciembre de 2026', texto: 'Necesitaba AutoCAD ese mismo día y me lo dejaron funcionando. El informe final, muy claro.' },
  ] },
  // Solo el prefijo: no se escribe el número de ningún cliente
  { tipo: 'whatsapp', muestra: false, prefijo: '+34', mensajes: [
    { de: 'yo', hora: '09:14', texto: '¿Qué tal quedó la instalación de CapCut Pro?', reaccion: '🙏' },
    { de: 'ellos', hora: '09:16', texto: '¡Quedó genial! Muchísimas gracias. Ahora mismo estoy editando vídeos.' },
    { de: 'ellos', hora: '09:16', foto: 'chat-capcut.jpg', texto: 'Miraaaaa' },
    { de: 'yo', hora: '09:17', voz: '0:14' },
    { de: 'yo', hora: '09:18', texto: '¡Súper!' },
  ] },
];

const PREGUNTAS = [
  ['¿Cuánto cuesta?', 'Depende de lo que necesite tu equipo. Cuéntanos qué le pasa y te decimos el precio antes de empezar.'],
  ['¿Cómo funciona en remoto?', 'Nos conectamos a tu equipo con tu permiso. Ves todo lo que hacemos y puedes cortar cuando quieras.'],
  ['¿Qué necesito para conectarnos?', 'El ordenador encendido y con internet. Te guiamos paso a paso por WhatsApp.'],
  ['¿Puedo perder mis archivos?', 'No tocamos tus documentos ni tus fotos. Antes de cambiar el sistema se crea un punto de restauración.'],
  ['¿Cuánto se tarda?', 'Depende del equipo y de lo que haga falta. Te damos una idea del tiempo antes de empezar.'],
  ['¿Y si mi ordenador no enciende?', 'En remoto hace falta que arranque. Si no enciende, escríbenos y vemos si podemos ir a verte.'],
  ['¿Podéis venir a mi casa?', 'Sí, en Barcelona, Terrassa, Sabadell, Rubí y alrededores. Elige «Presencial» en tu solicitud y lo confirmamos por WhatsApp.'],
  ['¿Los programas son originales?', 'Sí. Licencias oficiales y descargas de la web de cada fabricante.'],
  ['¿Y si ya tengo la licencia?', 'También te lo instalamos. Dínoslo por WhatsApp.'],
  ['¿Qué recibo al terminar?', 'Un informe en PDF con lo que hemos hecho en tu equipo.'],
];
