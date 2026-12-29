const fs = require("fs");
const path = require("path");

const rutaJson = path.join(__dirname, "data", "proyecto.json");
const datos = JSON.parse(fs.readFileSync(rutaJson, "utf8"));

const nuevoMundo = {
  id: "insectos-y-aracnidos",
  nombre: "Insectos, arañas y bichos raros",
  introExplorar: "Bajo las hojas y en las ramas de las selvas de América vive un universo en miniatura: arañas gigantes, escorpiones que brillan en la oscuridad, insectos joya y gusanos que parecen de otro planeta.",
  introCuidar: "Aunque a veces nos den impresión, los insectos, arañas y gusanos son los grandes recicladores y polinizadores de la selva. Sin ellos, el bosque no podría sobrevivir.",
  regiones: [
    {
      id: "mexico",
      nombre: "México",
      descripcion: "Selvas húmedas y bosques nubosos donde viven arañas saltarinas translúcidas, escorpiones nocturnos y escarabajos metálicos."
    },
    {
      id: "centroamerica",
      nombre: "Centroamérica",
      descripcion: "Bosques lluviosos repletos de vida nocturna: gusanos de terciopelo, arañas lanzadoras de red y escorpiones de corteza."
    },
    {
      id: "caribe",
      nombre: "Caribe",
      descripcion: "Selvas insulares cálidas con escorpiones nocturnos, escarabajos luminosos y arañas de seda dorada."
    },
    {
      id: "sudamerica",
      nombre: "Sudamérica",
      descripcion: "En la Amazonia y el Chocó habitan algunos de los invertebrados más grandes y sorprendentes del planeta, como la tarántula Goliat."
    }
  ],
  grupos: [
    { id: "todos", nombre: "Todos", icono: "🌍" },
    { id: "insecto", nombre: "Insectos", icono: "🪲" },
    { id: "aracnido", nombre: "Arácnidos", icono: "🕷️" },
    { id: "invertebrado", nombre: "Otros invertebrados", icono: "🪱" }
  ],
  alimentosOpciones: [
    { id: "insectos", etiqueta: "Insectos y pequeños bichos", icono: "🦗" },
    { id: "hojas", etiqueta: "Hojas secas y plantas", icono: "🍃" },
    { id: "frutas", etiqueta: "Frutas y savia", icono: "🥭" },
    { id: "otros-animales", etiqueta: "Pequeños animales", icono: "🐸" }
  ],
  accionesCuidar: [
    {
      icono: "🔍",
      titulo: "Observa sin molestar",
      texto: "Si encuentras una araña o un escarabajo en la naturaleza, míralo con curiosidad y déjalo seguir su camino."
    },
    {
      icono: "🍂",
      titulo: "Respeta la hojarasca",
      texto: "Las hojas secas y los troncos caídos son la casa y la despensa de miles de insectos, milpiés y gusanos."
    },
    {
      icono: "🌸",
      titulo: "Cuida las flores",
      texto: "Plantar flores locales en balcones o jardines ayuda a abejas, mariposas y otros polinizadores."
    },
    {
      icono: "💡",
      titulo: "Apaga luces innecesarias",
      texto: "Demasiada luz artificial por la noche desorienta a polillas, escarabajos y animales nocturnos."
    }
  ],
  animales: [
    {
      id: "gusano-terciopelo",
      nombre: "Gusano de terciopelo",
      cientifico: "Epiperipatus biolleyi",
      grupo: "invertebrado",
      grupoNombre: "Otro invertebrado (onicóforo)",
      regiones: ["centroamerica", "sudamerica"],
      dondeViveTexto: "Suelo húmedo y troncos podridos de Centroamérica y Sudamérica",
      dietaCategoria: "insectos",
      dietaTexto: "Pequeños insectos y otros invertebrados del suelo",
      tamanoCm: null,
      tamanoTexto: "Dato no disponible (pendiente de verificación)",
      pesoTexto: "Dato no disponible (pendiente de verificación)",
      escalaComparador: "mano",
      colorFondo: "#F3E5F5",
      icono: "🪱",
      texto: "Parece sacado de otro planeta, pero es un animal real y antiquísimo de la selva. Tiene el cuerpo cubierto de una piel aterciopelada y decenas de patitas blandas. Sale de noche por el suelo húmedo para cazar.",
      curiosidad: "Para atrapar a sus presas, dispara dos chorros de baba pegajosa que se endurecen al instante como una red.",
      pistas: [
        "Tengo piel de terciopelo y muchas patitas blandas.",
        "Salgo de noche por el suelo húmedo de la selva.",
        "Cazo disparando un chorro de baba pegajosa."
      ],
      refuerzoAlimento: "¡Exacto! El gusano de terciopelo caza pequeños insectos usando su baba pegajosa.",
      uicn: {
        categoria: "Dato no disponible",
        anio: "Pendiente de verificación",
        explicacion: "Estado de conservación y año de evaluación pendientes de verificación directa en la Lista Roja de la UICN."
      },
      amenazas: "Dato no disponible (pendiente de verificación)",
      imagen: {
        rutaLocal: "",
        alt: "Ilustración provisional del gusano de terciopelo (fotografía verificada pendiente)",
        autor: "Dato no disponible",
        licencia: "Dato no disponible",
        enlaceOrigen: "Dato no disponible"
      },
      fuentesAdultos: {
        organismoObjetivo: "Lista Roja UICN; Smithsonian Tropical Research Institute (STRI)",
        enlace: "Dato no disponible",
        anio: "Pendiente",
        dudasPendientes: "Confirmar longitud exacta en cm y evaluación UICN vigente."
      }
    },
    {
      id: "milpies-selva",
      nombre: "Milpiés gigante de selva",
      cientifico: "Orthoporus spp.",
      grupo: "invertebrado",
      grupoNombre: "Otro invertebrado (miriápodo)",
      regiones: ["mexico", "centroamerica", "sudamerica"],
      dondeViveTexto: "Hojarasca y suelo húmedo de selvas de México, Centroamérica y Sudamérica",
      dietaCategoria: "hojas",
      dietaTexto: "Hojas secas, madera en descomposición y restos vegetales",
      tamanoCm: null,
      tamanoTexto: "Dato no disponible (pendiente de verificación)",
      pesoTexto: "Dato no disponible (pendiente de verificación)",
      escalaComparador: "mano",
      colorFondo: "#EFEBE9",
      icono: "🐛",
      texto: "Este milpiés recorre el suelo de la selva moviendo sus patas en olas coordinadas. Es un gran reciclador del bosque: se alimenta de hojas secas y madera caída, ayudando a que la tierra sea fértil.",
      curiosidad: "Cuando se asusta, se enrolla formando una espiral dura para proteger sus patas y su cabeza.",
      pistas: [
        "Muevo muchísimas patas haciendo olas coordinadas.",
        "Me enrollo en espiral si me asusto.",
        "Reciclo hojas secas y madera caída del suelo."
      ],
      refuerzoAlimento: "¡Muy bien! Los milpiés son recicladores que comen hojas secas y restos de plantas.",
      uicn: {
        categoria: "Dato no disponible",
        anio: "Pendiente de verificación",
        explicacion: "Estado de conservación pendiente de verificación según especie concreta."
      },
      amenazas: "Dato no disponible (pendiente de verificación)",
      imagen: {
        rutaLocal: "",
        alt: "Ilustración provisional del milpiés gigante de selva (fotografía verificada pendiente)",
        autor: "Dato no disponible",
        licencia: "Dato no disponible",
        enlaceOrigen: "Dato no disponible"
      },
      fuentesAdultos: {
        organismoObjetivo: "CONABIO; colecciones entomológicas universitarias",
        enlace: "Dato no disponible",
        anio: "Pendiente",
        dudasPendientes: "Definir especie concreta representativa y confirmar longitud media."
      }
    },
    {
      id: "planaria-terrestre",
      nombre: "Planaria terrestre de selva",
      cientifico: "Familia Geoplanidae",
      grupo: "invertebrado",
      grupoNombre: "Otro invertebrado (platelminto)",
      regiones: ["centroamerica", "sudamerica"],
      dondeViveTexto: "Suelo muy húmedo bajo hojas y troncos en Centroamérica y Sudamérica",
      dietaCategoria: "insectos",
      dietaTexto: "Pequeños invertebrados del suelo húmedo",
      tamanoCm: null,
      tamanoTexto: "Dato no disponible (pendiente de verificación)",
      pesoTexto: "Dato no disponible (pendiente de verificación)",
      escalaComparador: "mano",
      colorFondo: "#E0F2F1",
      icono: "🪱",
      texto: "La planaria terrestre es un gusano plano de colores llamativos que se desliza suavemente sobre el suelo húmedo de la selva. Necesita vivir en lugares con mucha humedad para que su cuerpo no se seque.",
      curiosidad: "Tiene una capacidad asombrosa para regenerar partes de su propio cuerpo si sufre una herida.",
      pistas: [
        "Soy un gusano plano de colores vivos.",
        "Me deslizo por el suelo húmedo bajo los troncos.",
        "Puedo regenerar partes de mi cuerpo si me hiero."
      ],
      refuerzoAlimento: "¡Correcto! Se alimenta de pequeños invertebrados que encuentra en el suelo húmedo.",
      uicn: {
        categoria: "Dato no disponible",
        anio: "Pendiente de verificación",
        explicacion: "Estado de conservación pendiente de verificación."
      },
      amenazas: "Dato no disponible (pendiente de verificación)",
      imagen: {
        rutaLocal: "",
        alt: "Ilustración provisional de la planaria terrestre (fotografía verificada pendiente)",
        autor: "Dato no disponible",
        licencia: "Dato no disponible",
        enlaceOrigen: "Dato no disponible"
      },
      fuentesAdultos: {
        organismoObjetivo: "Artículos zoológicos revisados sobre Geoplanidae neotropicales",
        enlace: "Dato no disponible",
        anio: "Pendiente",
        dudasPendientes: "Seleccionar especie concreta y verificar tamaño en cm."
      }
    },
    {
      id: "tarantula-goliat",
      nombre: "Tarántula Goliat",
      cientifico: "Theraphosa blondi",
      grupo: "aracnido",
      grupoNombre: "Arácnido",
      regiones: ["sudamerica"],
      dondeViveTexto: "Madrigueras en el suelo húmedo de la selva amazónica (Sudamérica)",
      dietaCategoria: "insectos",
      dietaTexto: "Insectos grandes, lombrices y pequeños animales del suelo",
      tamanoCm: null,
      tamanoTexto: "Dato no disponible (pendiente de verificación)",
      pesoTexto: "Dato no disponible (pendiente de verificación)",
      escalaComparador: "mano",
      colorFondo: "#EFEBE9",
      icono: "🕷️",
      texto: "La tarántula Goliat es una de las arañas más grandes y pesadas del mundo. Vive en madrigueras excavadas en el suelo húmedo del norte de Sudamérica y sale principalmente de noche a buscar alimento.",
      curiosidad: "Cuando se siente amenazada, frota sus patas para producir un sonido parecido a un silbido que avisa a otros animales.",
      pistas: [
        "Soy una de las arañas más grandes del planeta.",
        "Vivo en madrigueras en la selva amazónica.",
        "Puedo hacer un sonido frotando mis patas."
      ],
      refuerzoAlimento: "¡Genial! Se alimenta sobre todo de insectos grandes y pequeños animales del suelo.",
      uicn: {
        categoria: "Dato no disponible",
        anio: "Pendiente de verificación",
        explicacion: "Estado de conservación y año de evaluación pendientes de verificación directa."
      },
      amenazas: "Dato no disponible (pendiente de verificación)",
      imagen: {
        rutaLocal: "",
        alt: "Ilustración provisional de la tarántula Goliat (fotografía verificada pendiente)",
        autor: "Dato no disponible",
        licencia: "Dato no disponible",
        enlaceOrigen: "Dato no disponible"
      },
      fuentesAdultos: {
        organismoObjetivo: "World Spider Catalog; National Museum of Natural History; UICN",
        enlace: "Dato no disponible",
        anio: "Pendiente",
        dudasPendientes: "Verificar envergadura de patas y peso máximo en fuente científica."
      }
    },
    {
      id: "arana-seda-oro",
      nombre: "Araña de seda de oro",
      cientifico: "Trichonephila clavipes",
      grupo: "aracnido",
      grupoNombre: "Arácnido",
      regiones: ["mexico", "centroamerica", "caribe", "sudamerica"],
      dondeViveTexto: "Claros y senderos de selvas de México, Centroamérica, Caribe y Sudamérica",
      dietaCategoria: "insectos",
      dietaTexto: "Insectos voladores que quedan atrapados en su tela",
      tamanoCm: null,
      tamanoTexto: "Dato no disponible (pendiente de verificación)",
      pesoTexto: "Dato no disponible (pendiente de verificación)",
      escalaComparador: "mano",
      colorFondo: "#FFF8E1",
      icono: "🕸️",
      texto: "La araña de seda de oro teje telarañas gigantes entre los árboles de la selva. Sus hilos son muy resistentes y brillan con un tono dorado espectacular cuando les da la luz del sol.",
      curiosidad: "Su seda dorada es tan fuerte y ligera que los científicos la estudian para inspirar nuevos materiales.",
      pistas: [
        "Tejo telarañas gigantes entre los árboles.",
        "Mis hilos brillan de color dorado al sol.",
        "Atrapo insectos voladores en mi red."
      ],
      refuerzoAlimento: "¡Exacto! Atrapa insectos voladores en su resistente telaraña dorada.",
      uicn: {
        categoria: "Dato no disponible",
        anio: "Pendiente de verificación",
        explicacion: "Estado de conservación pendiente de verificación directa."
      },
      amenazas: "Dato no disponible (pendiente de verificación)",
      imagen: {
        rutaLocal: "",
        alt: "Ilustración provisional de la araña de seda de oro (fotografía verificada pendiente)",
        autor: "Dato no disponible",
        licencia: "Dato no disponible",
        enlaceOrigen: "Dato no disponible"
      },
      fuentesAdultos: {
        organismoObjetivo: "World Spider Catalog; CONABIO; Smithsonian",
        enlace: "Dato no disponible",
        anio: "Pendiente",
        dudasPendientes: "Confirmar tamaño corporal de hembras frente a machos."
      }
    },
    {
      id: "arana-saltarina-verde",
      nombre: "Araña saltarina verde",
      cientifico: "Lyssomanes viridis",
      grupo: "aracnido",
      grupoNombre: "Arácnido",
      regiones: ["mexico", "centroamerica"],
      dondeViveTexto: "Hojas verdes de bosques húmedos de México y Centroamérica",
      dietaCategoria: "insectos",
      dietaTexto: "Insectos diminutos que caza saltando",
      tamanoCm: null,
      tamanoTexto: "Dato no disponible (pendiente de verificación)",
      pesoTexto: "Dato no disponible (pendiente de verificación)",
      escalaComparador: "mano",
      colorFondo: "#E8F5E9",
      icono: "🕷️",
      texto: "Esta pequeña araña tiene un cuerpo verde casi translúcido que se confunde a la perfección con las hojas. No teje telarañas para cazar: acecha a sus presas con sus grandes ojos frontales y salta con precisión.",
      curiosidad: "Tiene una vista excelente entre las arañas y puede mover el interior de sus ojos para enfocar sin girar la cabeza.",
      pistas: [
        "Soy pequeña y de color verde casi transparente.",
        "No uso telarañas para atrapar comida: salto sobre ella.",
        "Tengo unos ojos frontales grandes para calcular mis saltos."
      ],
      refuerzoAlimento: "¡Muy bien! Caza insectos diminutos saltando con mucha precisión.",
      uicn: {
        categoria: "Dato no disponible",
        anio: "Pendiente de verificación",
        explicacion: "Estado de conservación pendiente de verificación."
      },
      amenazas: "Dato no disponible (pendiente de verificación)",
      imagen: {
        rutaLocal: "",
        alt: "Ilustración provisional de la araña saltarina verde (fotografía verificada pendiente)",
        autor: "Dato no disponible",
        licencia: "Dato no disponible",
        enlaceOrigen: "Dato no disponible"
      },
      fuentesAdultos: {
        organismoObjetivo: "World Spider Catalog; University of Florida IFAS",
        enlace: "Dato no disponible",
        anio: "Pendiente",
        dudasPendientes: "Verificar longitud en milímetros."
      }
    },
    {
      id: "arana-cara-ogro",
      nombre: "Araña cara de ogro",
      cientifico: "Deinopis spp.",
      grupo: "aracnido",
      grupoNombre: "Arácnido",
      regiones: ["centroamerica", "sudamerica"],
      dondeViveTexto: "Ramas bajas de selvas húmedas de Centroamérica y Sudamérica",
      dietaCategoria: "insectos",
      dietaTexto: "Insectos nocturnos que atrapa con su red",
      tamanoCm: null,
      tamanoTexto: "Dato no disponible (pendiente de verificación)",
      pesoTexto: "Dato no disponible (pendiente de verificación)",
      escalaComparador: "mano",
      colorFondo: "#ECEFF1",
      icono: "🕸️",
      texto: "La araña cara de ogro es una cazadora nocturna con dos ojos enormes que le permiten ver en la oscuridad de la selva. Durante el día se estira sobre una ramita y parece un trozo de madera seca.",
      curiosidad: "Teje una pequeña red rectangular entre sus patas delanteras y la lanza como un pescador sobre los insectos que pasan por debajo.",
      pistas: [
        "Tengo dos ojos enormes para ver de noche.",
        "De día me camuflo como una ramita seca.",
        "Lanzo una pequeña red con mis patas delanteras."
      ],
      refuerzoAlimento: "¡Acertaste! Atrapa insectos nocturnos lanzando su red elástica.",
      uicn: {
        categoria: "Dato no disponible",
        anio: "Pendiente de verificación",
        explicacion: "Estado de conservación pendiente de verificación."
      },
      amenazas: "Dato no disponible (pendiente de verificación)",
      imagen: {
        rutaLocal: "",
        alt: "Ilustración provisional de la araña cara de ogro (fotografía verificada pendiente)",
        autor: "Dato no disponible",
        licencia: "Dato no disponible",
        enlaceOrigen: "Dato no disponible"
      },
      fuentesAdultos: {
        organismoObjetivo: "World Spider Catalog; Smithsonian Tropical Research Institute",
        enlace: "Dato no disponible",
        anio: "Pendiente",
        dudasPendientes: "Elegir especie concreta neotropical y verificar tamaño."
      }
    },
    {
      id: "escorpion-corteza",
      nombre: "Escorpión de corteza de Centroamérica",
      cientifico: "Centruroides margaritatus",
      grupo: "aracnido",
      grupoNombre: "Arácnido",
      regiones: ["mexico", "centroamerica", "sudamerica"],
      dondeViveTexto: "Cortezas de árboles y troncos en México, Centroamérica y norte de Sudamérica",
      dietaCategoria: "insectos",
      dietaTexto: "Insectos y otros pequeños artrópodos nocturnos",
      tamanoCm: null,
      tamanoTexto: "Dato no disponible (pendiente de verificación)",
      pesoTexto: "Dato no disponible (pendiente de verificación)",
      escalaComparador: "mano",
      colorFondo: "#FFF3E0",
      icono: "🦂",
      texto: "Este escorpión nocturno pasa el día escondido bajo cortezas y troncos, y sale al anochecer para cazar insectos. Como todos los escorpiones, es un arácnido con ocho patas, dos pinzas y una cola articulada.",
      curiosidad: "Si se ilumina con luz ultravioleta en la oscuridad, su caparazón brilla con un llamativo color verde-azulado.",
      pistas: [
        "Salgo de noche y me escondo bajo las cortezas de día.",
        "Tengo ocho patas, dos pinzas y una cola articulada.",
        "Brillo de color verde-azulado bajo la luz ultravioleta."
      ],
      refuerzoAlimento: "¡Muy bien! Los escorpiones nocturnos cazan insectos y otros pequeños bichos.",
      uicn: {
        categoria: "Dato no disponible",
        anio: "Pendiente de verificación",
        explicacion: "Estado de conservación pendiente de verificación."
      },
      amenazas: "Dato no disponible (pendiente de verificación)",
      imagen: {
        rutaLocal: "",
        alt: "Ilustración provisional del escorpión de corteza (fotografía verificada pendiente)",
        autor: "Dato no disponible",
        licencia: "Dato no disponible",
        enlaceOrigen: "Dato no disponible"
      },
      fuentesAdultos: {
        organismoObjetivo: "Artículos aracnológicos revisados; CONABIO",
        enlace: "Dato no disponible",
        anio: "Pendiente",
        dudasPendientes: "Verificar longitud media adulta en cm."
      }
    },
    {
      id: "escorpion-negro-amazonico",
      nombre: "Escorpión negro amazónico",
      cientifico: "Brotheas amazonicus",
      grupo: "aracnido",
      grupoNombre: "Arácnido",
      regiones: ["sudamerica"],
      dondeViveTexto: "Hojarasca y suelo húmedo de la selva amazónica (Sudamérica)",
      dietaCategoria: "insectos",
      dietaTexto: "Insectos del suelo selvático",
      tamanoCm: null,
      tamanoTexto: "Dato no disponible (pendiente de verificación)",
      pesoTexto: "Dato no disponible (pendiente de verificación)",
      escalaComparador: "mano",
      colorFondo: "#E8EAF6",
      icono: "🦂",
      texto: "El escorpión negro amazónico tiene un cuerpo oscuro y pinzas muy robustas. Vive escondido entre la hojarasca húmeda y bajo troncos caídos en la selva amazónica, saliendo por la noche a explorar.",
      curiosidad: "Las madres llevan a sus crías recién nacidas sobre la espalda durante sus primeros días de vida para protegerlas.",
      pistas: [
        "Tengo un cuerpo oscuro y pinzas muy fuertes.",
        "Vivo entre la hojarasca de la Amazonia.",
        "Las madres llevamos a las crías sobre la espalda."
      ],
      refuerzoAlimento: "¡Correcto! Caza insectos en el suelo húmedo de la Amazonia.",
      uicn: {
        categoria: "Dato no disponible",
        anio: "Pendiente de verificación",
        explicacion: "Estado de conservación pendiente de verificación."
      },
      amenazas: "Dato no disponible (pendiente de verificación)",
      imagen: {
        rutaLocal: "",
        alt: "Ilustración provisional del escorpión negro amazónico (fotografía verificada pendiente)",
        autor: "Dato no disponible",
        licencia: "Dato no disponible",
        enlaceOrigen: "Dato no disponible"
      },
      fuentesAdultos: {
        organismoObjetivo: "INPA (Brasil); artículos aracnológicos revisados",
        enlace: "Dato no disponible",
        anio: "Pendiente",
        dudasPendientes: "Confirmar longitud exacta y estado UICN."
      }
    },
    {
      id: "escorpion-caribe",
      nombre: "Escorpión de cola gruesa del Caribe",
      cientifico: "Rhopalurus junceus",
      grupo: "aracnido",
      grupoNombre: "Arácnido",
      regiones: ["caribe"],
      dondeViveTexto: "Bosques tropicales y zonas húmedas del Caribe (Antillas)",
      dietaCategoria: "insectos",
      dietaTexto: "Insectos y pequeños arácnidos nocturnos",
      tamanoCm: null,
      tamanoTexto: "Dato no disponible (pendiente de verificación)",
      pesoTexto: "Dato no disponible (pendiente de verificación)",
      escalaComparador: "mano",
      colorFondo: "#FBE9E7",
      icono: "🦂",
      texto: "Este escorpión habita en los bosques tropicales del Caribe, escondido bajo cortezas y piedras durante el día. Al caer la noche sale a cazar insectos usando las vibraciones del suelo para localizarlos.",
      curiosidad: "Tiene unos pequeños peines sensoriales en la parte inferior del cuerpo que le ayudan a sentir las vibraciones del terreno.",
      pistas: [
        "Vivo en los bosques tropicales del Caribe.",
        "Salgo de noche y noto las vibraciones del suelo.",
        "Tengo ocho patas y dos pinzas."
      ],
      refuerzoAlimento: "¡Genial! Caza insectos por la noche guiándose por las vibraciones.",
      uicn: {
        categoria: "Dato no disponible",
        anio: "Pendiente de verificación",
        explicacion: "Estado de conservación pendiente de verificación."
      },
      amenazas: "Dato no disponible (pendiente de verificación)",
      imagen: {
        rutaLocal: "",
        alt: "Ilustración provisional del escorpión del Caribe (fotografía verificada pendiente)",
        autor: "Dato no disponible",
        licencia: "Dato no disponible",
        enlaceOrigen: "Dato no disponible"
      },
      fuentesAdultos: {
        organismoObjetivo: "Artículos aracnológicos revisados del Caribe",
        enlace: "Dato no disponible",
        anio: "Pendiente",
        dudasPendientes: "Confirmar longitud exacta y distribución insular detallada."
      }
    }
  ]
};

const indiceExistente = datos.mundos.findIndex((m) => m.id === nuevoMundo.id);
if (indiceExistente >= 0) {
  datos.mundos[indiceExistente] = nuevoMundo;
  console.log("Mundo 'Insectos, arañas y bichos raros' actualizado.");
} else {
  datos.mundos.push(nuevoMundo);
  console.log("Mundo 'Insectos, arañas y bichos raros' creado con éxito.");
}

fs.writeFileSync(rutaJson, JSON.stringify(datos, null, 2), "utf8");
console.log(`Total de mundos en la web: ${datos.mundos.length}`);