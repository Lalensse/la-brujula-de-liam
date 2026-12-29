const fs = require("fs");
const path = require("path");

const rutaJson = path.join(__dirname, "data", "proyecto.json");
const datos = JSON.parse(fs.readFileSync(rutaJson, "utf8"));

const insectosMexico = [
  {
    id: "abeja-melipona",
    nombre: "Abeja sin aguijón maya",
    cientifico: "Melipona beecheii",
    grupo: "insecto",
    grupoNombre: "Insecto",
    regiones: ["mexico", "centroamerica"],
    dondeViveTexto: "Selvas húmedas del sureste de México y Centroamérica",
    dietaCategoria: "hojas",
    dietaTexto: "Néctar y polen de flores de la selva",
    tamanoCm: null,
    tamanoTexto: "Dato no disponible (pendiente de verificación)",
    pesoTexto: "Dato no disponible (pendiente de verificación)",
    escalaComparador: "mano",
    colorFondo: "#FFF8E1",
    icono: "🐝",
    texto: "La abeja sin aguijón maya vive en colonias dentro de troncos huecos en las selvas de México y Centroamérica. Como su nombre indica, no tiene aguijón para picar, pero es una trabajadora incansable que poliniza muchísimas flores y produce una miel muy apreciada desde hace siglos.",
    curiosidad: "No guarda su miel en panales hexagonales como la abeja común, sino en pequeños recipientes de cera con forma de tinaja.",
    pistas: [
      "Vivo en troncos huecos de las selvas de México.",
      "No tengo aguijón para picar.",
      "Guardo mi miel en pequeñas vasijas de cera."
    ],
    refuerzoAlimento: "¡Exacto! Esta abeja se alimenta del néctar y el polen de las flores y plantas de la selva.",
    uicn: {
      categoria: "Dato no disponible",
      anio: "Pendiente de verificación",
      explicacion: "Estado de conservación y año de evaluación pendientes de verificación directa en la Lista Roja de la UICN."
    },
    amenazas: "Dato no disponible (pendiente de verificación)",
    imagen: {
      rutaLocal: "",
      alt: "Ilustración provisional de la abeja sin aguijón maya (fotografía verificada pendiente)",
      autor: "Dato no disponible",
      licencia: "Dato no disponible",
      enlaceOrigen: "Dato no disponible"
    },
    fuentesAdultos: {
      organismoObjetivo: "CONABIO; UNAM; artículos entomológicos revisados",
      enlace: "Dato no disponible",
      anio: "Pendiente",
      dudasPendientes: "Verificar longitud corporal en milímetros y si cuenta con evaluación UICN."
    }
  },
  {
    id: "hormiga-arriera-mexicana",
    nombre: "Hormiga arriera mexicana",
    cientifico: "Atta mexicana",
    grupo: "insecto",
    grupoNombre: "Insecto",
    regiones: ["mexico", "centroamerica"],
    dondeViveTexto: "Selvas y bosques húmedos de México y parte de Centroamérica",
    dietaCategoria: "hojas",
    dietaTexto: "Hongo que cultiva bajo tierra usando trozos de hojas",
    tamanoCm: null,
    tamanoTexto: "Dato no disponible (pendiente de verificación)",
    pesoTexto: "Dato no disponible (pendiente de verificación)",
    escalaComparador: "mano",
    colorFondo: "#EFEBE9",
    icono: "🐜",
    texto: "La hormiga arriera mexicana forma largas filas por el suelo y los troncos cargando trozos de hojas mucho más grandes que ella. No se come esas hojas directamente: las lleva a su hormiguero subterráneo para cultivar un hongo especial del que se alimenta toda la colonia.",
    curiosidad: "Es una de las agricultoras más antiguas de la naturaleza: cultiva su propio alimento bajo tierra en cámaras húmedas.",
    pistas: [
      "Camino en filas largas cargando trozos de hojas verdes.",
      "Vivo en grandes hormigueros bajo tierra.",
      "Uso las hojas para cultivar un hongo que me sirve de comida."
    ],
    refuerzoAlimento: "¡Muy bien! Corta hojas y plantas para cultivar el hongo que alimenta a toda la colonia.",
    uicn: {
      categoria: "Dato no disponible",
      anio: "Pendiente de verificación",
      explicacion: "Estado de conservación y año de evaluación pendientes de verificación directa en la Lista Roja de la UICN."
    },
    amenazas: "Dato no disponible (pendiente de verificación)",
    imagen: {
      rutaLocal: "",
      alt: "Ilustración provisional de la hormiga arriera mexicana (fotografía verificada pendiente)",
      autor: "Dato no disponible",
      licencia: "Dato no disponible",
      enlaceOrigen: "Dato no disponible"
    },
    fuentesAdultos: {
      organismoObjetivo: "CONABIO; AntWeb; artículos entomológicos revisados",
      enlace: "Dato no disponible",
      anio: "Pendiente",
      dudasPendientes: "Confirmar rango de tamaño entre obreras y soldados y comprobar estado UICN."
    }
  },
  {
    id: "mariposa-alas-cristal",
    nombre: "Mariposa alas de cristal",
    cientifico: "Greta oto",
    grupo: "insecto",
    grupoNombre: "Insecto",
    regiones: ["mexico", "centroamerica"],
    dondeViveTexto: "Selvas húmedas y bosques nubosos de México y Centroamérica",
    dietaCategoria: "hojas",
    dietaTexto: "Néctar de flores de plantas selváticas",
    tamanoCm: null,
    tamanoTexto: "Dato no disponible (pendiente de verificación)",
    pesoTexto: "Dato no disponible (pendiente de verificación)",
    escalaComparador: "mano",
    colorFondo: "#E3F2FD",
    icono: "🦋",
    texto: "La mariposa alas de cristal parece mágica porque la mayor parte de sus alas es completamente transparente, con solo un borde marrón o anaranjado. Gracias a esa transparencia, se confunde con el fondo de la selva mientras vuela buscando flores.",
    curiosidad: "Sus alas apenas reflejan la luz gracias a unas diminutas estructuras microscópicas que evitan brillos delatores.",
    pistas: [
      "Mis alas son casi transparentes como el vidrio.",
      "Solo tengo color en los bordes de las alas.",
      "Vuelo por las selvas húmedas buscando néctar de flores."
    ],
    refuerzoAlimento: "¡Correcto! Esta mariposa se alimenta del néctar de las flores y plantas de la selva.",
    uicn: {
      categoria: "Dato no disponible",
      anio: "Pendiente de verificación",
      explicacion: "Estado de conservación y año de evaluación pendientes de verificación directa en la Lista Roja de la UICN."
    },
    amenazas: "Dato no disponible (pendiente de verificación)",
    imagen: {
      rutaLocal: "",
      alt: "Ilustración provisional de la mariposa alas de cristal (fotografía verificada pendiente)",
      autor: "Dato no disponible",
      licencia: "Dato no disponible",
      enlaceOrigen: "Dato no disponible"
    },
    fuentesAdultos: {
      organismoObjetivo: "CONABIO; Butterflies and Moths of North America; artículos revisados",
      enlace: "Dato no disponible",
      anio: "Pendiente",
      dudasPendientes: "Verificar envergadura alar exacta y estado UICN."
    }
  },
  {
    id: "mariposa-cuatro-espejos",
    nombre: "Mariposa cuatro espejos",
    cientifico: "Rothschildia orizaba",
    grupo: "insecto",
    grupoNombre: "Insecto",
    regiones: ["mexico", "centroamerica"],
    dondeViveTexto: "Bosques húmedos y selvas de montaña de México y Centroamérica",
    dietaCategoria: "hojas",
    dietaTexto: "Hojas de árboles cuando es oruga",
    tamanoCm: null,
    tamanoTexto: "Dato no disponible (pendiente de verificación)",
    pesoTexto: "Dato no disponible (pendiente de verificación)",
    escalaComparador: "mano",
    colorFondo: "#FBE9E7",
    icono: "🦋",
    texto: "La mariposa cuatro espejos es una polilla nocturna de gran tamaño con alas de tonos marrones y rojizos. En cada una de sus cuatro alas tiene una pequeña ventana transparente con forma de triángulo o gota que parece un pequeño espejo.",
    curiosidad: "Cuando llega a ser adulta no se alimenta: vive gracias a la energía que acumuló comiendo hojas cuando era oruga.",
    pistas: [
      "Soy una polilla nocturna muy grande.",
      "Tengo cuatro pequeñas ventanas transparentes en las alas.",
      "De oruga como muchas hojas para guardar energía."
    ],
    refuerzoAlimento: "¡Genial! Cuando es oruga come hojas de árboles para crecer y guardar toda su energía.",
    uicn: {
      categoria: "Dato no disponible",
      anio: "Pendiente de verificación",
      explicacion: "Estado de conservación y año de evaluación pendientes de verificación directa en la Lista Roja de la UICN."
    },
    amenazas: "Dato no disponible (pendiente de verificación)",
    imagen: {
      rutaLocal: "",
      alt: "Ilustración provisional de la mariposa cuatro espejos (fotografía verificada pendiente)",
      autor: "Dato no disponible",
      licencia: "Dato no disponible",
      enlaceOrigen: "Dato no disponible"
    },
    fuentesAdultos: {
      organismoObjetivo: "CONABIO; Butterflies and Moths of North America",
      enlace: "Dato no disponible",
      anio: "Pendiente",
      dudasPendientes: "Verificar rango de envergadura alar y comprobar si figura en UICN."
    }
  },
  {
    id: "escarabajo-rinoceronte-mexicano",
    nombre: "Escarabajo rinoceronte mexicano",
    cientifico: "Dynastes hyllus",
    grupo: "insecto",
    grupoNombre: "Insecto",
    regiones: ["mexico", "centroamerica"],
    dondeViveTexto: "Bosques húmedos y selvas de México y norte de Centroamérica",
    dietaCategoria: "frutas",
    dietaTexto: "Savia de árboles y frutas muy maduras",
    tamanoCm: null,
    tamanoTexto: "Dato no disponible (pendiente de verificación)",
    pesoTexto: "Dato no disponible (pendiente de verificación)",
    escalaComparador: "mano",
    colorFondo: "#F3E5F5",
    icono: "🪲",
    texto: "El escarabajo rinoceronte mexicano tiene un caparazón amarillento con manchas oscuras. Los machos desarrollan grandes cuernos en la cabeza y el tórax que usan para empujarse suavemente en las ramas cuando compiten, sin hacerse daño grave.",
    curiosidad: "A pesar de su aspecto imponente con cuernos, es un insecto inofensivo para las personas que se alimenta de savia y fruta.",
    pistas: [
      "Los machos de mi especie tenemos grandes cuernos.",
      "Mi caparazón es amarillento con manchas oscuras.",
      "Me gustan la savia de los árboles y las frutas maduras."
    ],
    refuerzoAlimento: "¡Acertaste! Este escarabajo bebe savia y come frutas muy maduras.",
    uicn: {
      categoria: "Dato no disponible",
      anio: "Pendiente de verificación",
      explicacion: "Estado de conservación y año de evaluación pendientes de verificación directa en la Lista Roja de la UICN."
    },
    amenazas: "Dato no disponible (pendiente de verificación)",
    imagen: {
      rutaLocal: "",
      alt: "Ilustración provisional del escarabajo rinoceronte mexicano (fotografía verificada pendiente)",
      autor: "Dato no disponible",
      licencia: "Dato no disponible",
      enlaceOrigen: "Dato no disponible"
    },
    fuentesAdultos: {
      organismoObjetivo: "CONABIO; colecciones entomológicas universitarias",
      enlace: "Dato no disponible",
      anio: "Pendiente",
      dudasPendientes: "Confirmar longitud máxima de machos con cuerno y estado UICN."
    }
  },
  {
    id: "escarabajo-joya-verde",
    nombre: "Escarabajo joya verde",
    cientifico: "Chrysina macropus",
    grupo: "insecto",
    grupoNombre: "Insecto",
    regiones: ["mexico"],
    dondeViveTexto: "Bosques nubosos y selvas de montaña de México",
    dietaCategoria: "hojas",
    dietaTexto: "Hojas y brotes tiernos de árboles",
    tamanoCm: null,
    tamanoTexto: "Dato no disponible (pendiente de verificación)",
    pesoTexto: "Dato no disponible (pendiente de verificación)",
    escalaComparador: "mano",
    colorFondo: "#E8F5E9",
    icono: "🪲",
    texto: "El escarabajo joya verde habita en los bosques húmedos de montaña de México. Su cuerpo brilla con un color verde esmeralda intenso y patas con reflejos metálicos, lo que le ayuda a camuflarse entre las hojas mojadas por la niebla.",
    curiosidad: "Su brillo metálico funciona como un espejo natural que confunde a las aves entre las gotas de lluvia de las hojas.",
    pistas: [
      "Vivo en bosques húmedos de montaña de México.",
      "Mi caparazón brilla como una joya de color verde esmeralda.",
      "Me alimento de hojas y brotes tiernos."
    ],
    refuerzoAlimento: "¡Muy bien! El escarabajo joya verde come hojas y brotes en los árboles.",
    uicn: {
      categoria: "Dato no disponible",
      anio: "Pendiente de verificación",
      explicacion: "Estado de conservación y año de evaluación pendientes de verificación directa en la Lista Roja de la UICN."
    },
    amenazas: "Dato no disponible (pendiente de verificación)",
    imagen: {
      rutaLocal: "",
      alt: "Ilustración provisional del escarabajo joya verde (fotografía verificada pendiente)",
      autor: "Dato no disponible",
      licencia: "Dato no disponible",
      enlaceOrigen: "Dato no disponible"
    },
    fuentesAdultos: {
      organismoObjetivo: "CONABIO; artículos entomológicos sobre el género Chrysina",
      enlace: "Dato no disponible",
      anio: "Pendiente",
      dudasPendientes: "Verificar longitud exacta y comprobar evaluación UICN."
    }
  },
  {
    id: "caballito-helicoptero",
    nombre: "Caballito del diablo helicóptero",
    cientifico: "Megaloprepus caerulatus",
    grupo: "insecto",
    grupoNombre: "Insecto",
    regiones: ["mexico", "centroamerica", "sudamerica"],
    dondeViveTexto: "Interior de selvas húmedas desde México hasta Sudamérica",
    dietaCategoria: "insectos",
    dietaTexto: "Arañas y pequeños insectos que atrapa al vuelo",
    tamanoCm: null,
    tamanoTexto: "Dato no disponible (pendiente de verificación)",
    pesoTexto: "Dato no disponible (pendiente de verificación)",
    escalaComparador: "mano",
    colorFondo: "#E0F7FA",
    icono: "🪰",
    texto: "El caballito del diablo helicóptero es uno de los odonatos más grandes del planeta. Sus cuatro alas largas tienen bandas azules y blancas que se mueven de forma independiente, permitiéndole quedarse quieto en el aire como un helicóptero.",
    curiosidad: "Se acerca volando despacio a las telarañas para atrapar arañas directamente sin quedar pegado en la tela.",
    pistas: [
      "Puedo quedarme quieto en el aire como un helicóptero.",
      "Tengo cuatro alas larguísimas con manchas azules.",
      "Cazo arañas y pequeños insectos en la selva."
    ],
    refuerzoAlimento: "¡Exacto! Es un cazador aéreo que atrapa arañas y pequeños insectos.",
    uicn: {
      categoria: "Dato no disponible",
      anio: "Pendiente de verificación",
      explicacion: "Estado de conservación y año de evaluación pendientes de verificación directa en la Lista Roja de la UICN."
    },
    amenazas: "Dato no disponible (pendiente de verificación)",
    imagen: {
      rutaLocal: "",
      alt: "Ilustración provisional del caballito del diablo helicóptero (fotografía verificada pendiente)",
      autor: "Dato no disponible",
      licencia: "Dato no disponible",
      enlaceOrigen: "Dato no disponible"
    },
    fuentesAdultos: {
      organismoObjetivo: "Lista Roja UICN; Smithsonian Tropical Research Institute (STRI)",
      enlace: "Dato no disponible",
      anio: "Pendiente",
      dudasPendientes: "Verificar envergadura alar exacta y año de evaluación UICN."
    }
  },
  {
    id: "insecto-cacahuete",
    nombre: "Insecto cacahuete o machaca",
    cientifico: "Fulgora laternaria",
    grupo: "insecto",
    grupoNombre: "Insecto",
    regiones: ["mexico", "centroamerica", "sudamerica"],
    dondeViveTexto: "Troncos de árboles en selvas de México, Centroamérica y Sudamérica",
    dietaCategoria: "hojas",
    dietaTexto: "Savia de árboles y plantas de la selva",
    tamanoCm: null,
    tamanoTexto: "Dato no disponible (pendiente de verificación)",
    pesoTexto: "Dato no disponible (pendiente de verificación)",
    escalaComparador: "mano",
    colorFondo: "#FFF3E0",
    icono: "🦗",
    texto: "El insecto cacahuete tiene una cabeza hueca y alargada que recuerda a un cacahuete o a la cabeza de un pequeño lagarto. Pasa el día pegado a la corteza de los árboles bebiendo savia y, si se siente en peligro, abre las alas para mostrar dos grandes manchas con forma de ojos.",
    curiosidad: "Aunque existen leyendas sobre él, es totalmente inofensivo y no tiene veneno ni muerde a las personas.",
    pistas: [
      "Mi cabeza alargada parece un cacahuete.",
      "Bebo savia de los árboles de la selva.",
      "Si me asusto, abro las alas para enseñar dos ojos falsos."
    ],
    refuerzoAlimento: "¡Correcto! Se alimenta de la savia de los árboles y plantas selváticas.",
    uicn: {
      categoria: "Dato no disponible",
      anio: "Pendiente de verificación",
      explicacion: "Estado de conservación y año de evaluación pendientes de verificación directa en la Lista Roja de la UICN."
    },
    amenazas: "Dato no disponible (pendiente de verificación)",
    imagen: {
      rutaLocal: "",
      alt: "Ilustración provisional del insecto cacahuete (fotografía verificada pendiente)",
      autor: "Dato no disponible",
      licencia: "Dato no disponible",
      enlaceOrigen: "Dato no disponible"
    },
    fuentesAdultos: {
      organismoObjetivo: "CONABIO; Animal Diversity Web; artículos entomológicos revisados",
      enlace: "Dato no disponible",
      anio: "Pendiente",
      dudasPendientes: "Confirmar longitud corporal y envergadura alar exacta."
    }
  },
  {
    id: "mariposa-buho-gigante",
    nombre: "Mariposa búho gigante",
    cientifico: "Caligo memnon",
    grupo: "insecto",
    grupoNombre: "Insecto",
    regiones: ["mexico", "centroamerica", "sudamerica"],
    dondeViveTexto: "Sotobosque de selvas húmedas de México, Centroamérica y norte de Sudamérica",
    dietaCategoria: "frutas",
    dietaTexto: "Jugo de frutas muy maduras caídas en el suelo",
    tamanoCm: null,
    tamanoTexto: "Dato no disponible (pendiente de verificación)",
    pesoTexto: "Dato no disponible (pendiente de verificación)",
    escalaComparador: "mano",
    colorFondo: "#EFEBE9",
    icono: "🦋",
    texto: "La mariposa búho gigante vuela sobre todo al amanecer y al atardecer entre las sombras de la selva. Cuando cierra sus grandes alas, muestra dos enormes círculos oscuros rodeados de amarillo que imitan los ojos de un búho para asustar a lagartijas y aves.",
    curiosidad: "Suele volar cuando el sol está muy bajo, momento en que muchos de sus depredadores descansan.",
    pistas: [
      "Tengo dos manchas enormes en las alas que parecen ojos de búho.",
      "Prefiero volar al amanecer y al atardecer.",
      "Me encanta el jugo de las frutas maduras."
    ],
    refuerzoAlimento: "¡Muy bien! La mariposa búho gigante bebe el jugo de frutas muy maduras.",
    uicn: {
      categoria: "Dato no disponible",
      anio: "Pendiente de verificación",
      explicacion: "Estado de conservación y año de evaluación pendientes de verificación directa en la Lista Roja de la UICN."
    },
    amenazas: "Dato no disponible (pendiente de verificación)",
    imagen: {
      rutaLocal: "",
      alt: "Ilustración provisional de la mariposa búho gigante (fotografía verificada pendiente)",
      autor: "Dato no disponible",
      licencia: "Dato no disponible",
      enlaceOrigen: "Dato no disponible"
    },
    fuentesAdultos: {
      organismoObjetivo: "CONABIO; Butterflies and Moths of North America",
      enlace: "Dato no disponible",
      anio: "Pendiente",
      dudasPendientes: "Confirmar envergadura alar exacta y estado UICN."
    }
  },
  {
    id: "polilla-bruja-negra",
    nombre: "Polilla bruja negra",
    cientifico: "Ascalapha odorata",
    grupo: "insecto",
    grupoNombre: "Insecto",
    regiones: ["mexico", "centroamerica", "caribe", "sudamerica"],
    dondeViveTexto: "Selvas y bosques húmedos de México, Centroamérica, Caribe y Sudamérica",
    dietaCategoria: "frutas",
    dietaTexto: "Jugo de frutas maduras y néctar",
    tamanoCm: null,
    tamanoTexto: "Dato no disponible (pendiente de verificación)",
    pesoTexto: "Dato no disponible (pendiente de verificación)",
    escalaComparador: "mano",
    colorFondo: "#ECEFF1",
    icono: "🦋",
    texto: "La polilla bruja negra es una de las polillas más grandes que vuelan de noche por las selvas mexicanas. Sus alas oscuras tienen reflejos morados y dibujos ondulados que le permiten esconderse en los troncos durante el día.",
    curiosidad: "Es completamente inofensiva y ayuda a polinizar plantas nocturnas mientras busca jugo de fruta.",
    pistas: [
      "Soy una polilla nocturna muy grande de color oscuro.",
      "Durante el día descanso escondida en troncos y paredes.",
      "Bebo jugo de frutas maduras y néctar."
    ],
    refuerzoAlimento: "¡Genial! La polilla bruja negra se alimenta de jugo de frutas maduras y néctar.",
    uicn: {
      categoria: "Dato no disponible",
      anio: "Pendiente de verificación",
      explicacion: "Estado de conservación y año de evaluación pendientes de verificación directa en la Lista Roja de la UICN."
    },
    amenazas: "Dato no disponible (pendiente de verificación)",
    imagen: {
      rutaLocal: "",
      alt: "Ilustración provisional de la polilla bruja negra (fotografía verificada pendiente)",
      autor: "Dato no disponible",
      licencia: "Dato no disponible",
      enlaceOrigen: "Dato no disponible"
    },
    fuentesAdultos: {
      organismoObjetivo: "CONABIO; Butterflies and Moths of North America",
      enlace: "Dato no disponible",
      anio: "Pendiente",
      dudasPendientes: "Verificar rango de envergadura alar y comprobar estado UICN."
    }
  }
];

const mundo = datos.mundos.find((m) => m.id === "selvas-america");
if (!mundo) {
  console.error("No se encontró el mundo 'selvas-america' en data/proyecto.json");
  process.exit(1);
}

const idsExistentes = new Set(mundo.animales.map((a) => a.id));
let agregados = 0;

for (const insecto of insectosMexico) {
  if (!idsExistentes.has(insecto.id)) {
    mundo.animales.push(insecto);
    agregados++;
  }
}

fs.writeFileSync(rutaJson, JSON.stringify(datos, null, 2), "utf8");
console.log(`Listo: se han añadido ${agregados} insectos de México. Total de animales: ${mundo.animales.length}`);