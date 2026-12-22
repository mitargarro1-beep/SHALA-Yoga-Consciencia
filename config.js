/* config.js — ÚNICO archivo que se edita para adaptar el sitio. */
const CONFIG = {
  negocio: {
    nombre: "SHALA - Yoga + Consciencia", // Nombre que se ve en toda la web
    nicho: "Estudio de yoga",
    anios: 5, // Años de experiencia (sección "Sobre SHALA")
    direccion: "9 de Julio 630 Este, Capital, San Juan", // Texto de la dirección
    mapaLink: "https://www.google.com/maps/search/?api=1&query=9+de+Julio+630+Este+San+Juan+Argentina", // Enlace "Cómo llegar"
    mapaEmbed: "https://maps.google.com/maps?q=9+de+Julio+630+Este+San+Juan+Argentina&output=embed", // Mapa incrustado
    instagram: "https://www.instagram.com/shala.yoga.mas.consciencia/", // Link de Instagram
    instagramUsuario: "@shala.yoga.mas.consciencia", // Usuario que se muestra en el tooltip
    logo: "assets/logo.png", // Logo (carpeta assets, junto a index.html)
    modalidad: "Clases presenciales" // Solo presencial
  },
  whatsapp: "5492645440381", // Formato internacional sin +
  terminologia: { persona: "alumno", personas: "alumnos", reserva: "clase", verbo: "Reservar" }, // Cambiá palabras acá
  tema: { // Colores y tipografías (las fuentes se cargan en index.html)
    colores: { rosa: "#f8c8dc", rosaClaro: "#fde8f0", rosaOscuro: "#d9558b", negro: "#0d0d0d" },
    fuenteTitulos: "'Boldonse', 'Arial Black', sans-serif",
    fuenteTexto: "'Plus Jakarta Sans', system-ui, sans-serif"
  },
  animacion: { // Movimiento (todo corre en un único loop junto con Lenis)
    suavidad: 0.09, // Inercia del scroll con Lenis: más bajo = más suave/lento (0.05 a 0.15)
    parallaxMaxPx: 24, // Desplazamiento vertical máximo de cada elemento (sube = más profundidad)
    logoGiroSegundos: 90, // Segundos por vuelta completa del logo (0 = sin giro)
    logoGiroScroll: 0.03, // Grados extra de giro por cada píxel de scroll
    logoParallax: 0.12 // Cuánto sube el logo al bajar (0 = quieto)
  },
  servicios: [ // nombre, descripción, duracionMin, img (3:4). precio es opcional
    { id: "integral", nombre: "Yoga integral", duracionMin: 60, img: "assets/integral.jpeg",
      desc: "Posturas, respiración y relajación final en una práctica completa y amable con tu ritmo." },
    { id: "terapeutico", nombre: "Yoga terapéutico", duracionMin: 60, img: "assets/terapeutico.jpeg",
      desc: "Movimientos suaves y conscientes para acompañar el cuidado del cuerpo, con atención personalizada." },
    { id: "adaptado", nombre: "Yoga adaptado", duracionMin: 60, img: "assets/adaptado.jpeg",
      desc: "Una práctica pensada para que cada persona la haga a su manera, con variantes y apoyos." },
    { id: "embarazo", nombre: "Yoga/Pilates para embarazadas y posparto", duracionMin: 60, img: "assets/embarazo.jpeg",
      desc: "Un espacio tranquilo para moverte y respirar durante el embarazo y después del parto. Consultá antes con tu médico." },
    { id: "mindfulness", nombre: "Taller: Mindfulness", duracionMin: 60, img: "assets/mindfulness.jpeg",
      desc: "Un encuentro para practicar la atención plena y hacer una pausa en el día a día." },
    { id: "esferodinamia", nombre: "Taller: esferodinamia", duracionMin: 60, img: "assets/esferodinamia.jpeg",
      desc: "Ejercicios de movilidad y postura con pelotas, en un taller dinámico y accesible." }
  ],
  camposFormulario: [ // id, etiqueta, tipo (text/tel/select/textarea/checkbox), obligatorio, opciones, ayuda
    { id: "nombre", etiqueta: "Nombre y apellido", tipo: "text", obligatorio: true },
    { id: "telefono", etiqueta: "Teléfono (WhatsApp)", tipo: "tel", obligatorio: true, ayuda: "Ej.: 264 544-0381" },
    { id: "clase", etiqueta: "¿Qué clase querés?", tipo: "select", obligatorio: true, opciones: "servicios" }, // "servicios" = lista de arriba
    { id: "tipo", etiqueta: "Tipo de reserva", tipo: "select", obligatorio: true, opciones: ["Clase de prueba", "Clase suelta", "Pack", "Mensual"] },
    { id: "nivel", etiqueta: "Nivel", tipo: "select", obligatorio: true, opciones: ["Primera vez", "Principiante", "Intermedio", "Avanzado"] },
    { id: "mat", etiqueta: "¿Traés tu mat?", tipo: "select", obligatorio: true, opciones: ["Sí", "No"] },
    { id: "lesiones", etiqueta: "Lesiones o cuidados (opcional)", tipo: "textarea", obligatorio: false, ayuda: "Contanos si hay algo que debamos saber" },
    { id: "consentimiento", etiqueta: "Acepto que mis datos se envíen por WhatsApp al estudio para gestionar mi solicitud.", tipo: "checkbox", obligatorio: true }
  ],
  horarios: { 1: [["08:30", "21:30"]], 2: [["08:30", "21:30"]], 3: [["08:30", "21:30"]], 4: [["08:30", "21:30"]], 5: [["08:30", "21:30"]] }, // 0=dom … 6=sáb. Franjas partidas: [["08:30","12:00"],["17:00","21:30"]]
  feriados: ["2026-12-25", "2027-01-01", "2027-02-08", "2027-02-09", "2027-03-24", "2027-03-26", "2027-04-02"], // Nacionales (verificalos). Sumá acá los de San Juan: "AAAA-MM-DD"
  diasBloqueados: [], // Días sin clase: "AAAA-MM-DD"
  horariosOcupados: [], // Ej.: { fecha: "2026-12-18", desde: "10:30", hasta: "11:30" }
  antelacionMinimaHoras: 3, // Horas mínimas antes de la clase
  antelacionMaximaDias: 7, // Se puede reservar hasta 1 semana adelante
  intervaloMin: 60, // Paso entre horarios
  bufferMin: 0, // Descanso entre clases
  cancelacionHoras: 12, // Política de cancelación
  sena: null,
  plantillaMensaje: "Hola {negocio}! Quiero SOLICITAR una {reserva} (queda sujeta a su confirmación).\n\n{datos}\n\nAgendar: {gcal}",
  mensajes: {
    cancelar: "Hola! Necesito cancelar o reprogramar mi {reserva}.",
    errNombre: "Ingresá tu nombre y apellido.", errTel: "Revisá el teléfono: usá característica y número, ej. 264 544-0381.",
    errFecha: "Elegí un día y un horario.", errCampo: "Completá: ", errConsent: "Tenés que aceptar el consentimiento para continuar.",
    sinHorarios: "No hay horarios disponibles en los próximos días. Escribinos por WhatsApp."
  },
  pasos: [["Elegí tu día y horario", "Tenés una semana por delante, de lunes a viernes."], ["Completá tus datos", "Te pedimos solo lo necesario, y la clase que querés."], ["Confirmá por WhatsApp", "Te respondemos y tu lugar queda confirmado."]],
  faq: [
    ["¿Necesito experiencia previa?", "No. Hay clases para quienes practican por primera vez y para quienes ya tienen camino."],
    ["¿La reserva queda confirmada al enviar?", "No: es una solicitud. Queda confirmada cuando el estudio te responde por WhatsApp."],
    ["¿Puedo cancelar o reprogramar?", "Sí, hasta {h} horas antes, desde el botón 'Cancelar o reprogramar'."],
    ["¿Los valores?", "Consultá los valores por WhatsApp."],
    ["¿El yoga reemplaza la consulta médica?", "No. Si tenés una condición de salud, consultá a tu médico. Cada persona practica bajo su responsabilidad."]
  ],
  legal: {
    aviso: "El yoga no reemplaza la consulta médica. Cada persona practica bajo su propia responsabilidad.",
    privacidad: "Tus datos se envían únicamente por WhatsApp al estudio para gestionar tu solicitud. Esta página no almacena datos ni usa cookies de seguimiento. Los datos de salud son opcionales: pedimos lo mínimo. Podés ejercer tus derechos de acceso, rectificación y supresión (Ley 25.326 de Protección de Datos Personales) escribiéndonos por WhatsApp. Texto orientativo: revisalo con un profesional."
  }
};
