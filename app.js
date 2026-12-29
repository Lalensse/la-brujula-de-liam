(function () {
  "use strict";

  const estado = {
    mundoIndex: 0,
    vista: "inicio",
    regionActivaMapa: "sudamerica",
    filtroGrupo: "todos",
    filtroRegion: "todas",
    animalFichaId: "jaguar",
    animalComparadorId: "jaguar",
    juegoActivo: "adivina",
    indiceJuegoAdivina: 0,
    indiceJuegoAlimento: 0,
    indiceJuegoHogar: 0,
    pasoHogarActual: 0,
    leyendoVoz: false,
    sinAnimaciones: false
  };

  function mundoActual() {
    return window.DATOS_PROYECTO.mundos[estado.mundoIndex];
  }

  function obtenerTexto(obj, campoUnico, campoFallback) {
    if (obj[campoUnico]) return obj[campoUnico];
    return obj[campoFallback] || "";
  }

  function anunciar(mensaje) {
    const region = document.getElementById("anuncios-accesibles");
    if (region) {
      region.textContent = "";
      setTimeout(function () {
        region.textContent = mensaje;
      }, 40);
    }
  }

  /* Lectura en voz alta SOLO para la descripción del animal */
  function detenerVoz() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    estado.leyendoVoz = false;
    const btn = document.getElementById("btn-audio-animal");
    if (btn) {
      btn.setAttribute("aria-pressed", "false");
      btn.innerHTML = '<span aria-hidden="true">🔊</span> Escuchar historia';
    }
  }

  function leerDescripcionAnimal(animal) {
    if (!("speechSynthesis" in window)) return;

    if (estado.leyendoVoz) {
      detenerVoz();
      return;
    }

    const descripcion = obtenerTexto(animal, "texto", "texto_8_10");
    const curiosidad = obtenerTexto(animal, "curiosidad", "curiosidad_8_10");
    const textoCompleto = animal.nombre + ". " + descripcion + " ¿Sabías que...? " + curiosidad;

    const locucion = new SpeechSynthesisUtterance(textoCompleto);
    locucion.lang = "es-ES";
    locucion.rate = 0.96;
    locucion.onend = detenerVoz;
    locucion.onerror = detenerVoz;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(locucion);

    estado.leyendoVoz = true;
    const btn = document.getElementById("btn-audio-animal");
    if (btn) {
      btn.setAttribute("aria-pressed", "true");
      btn.innerHTML = '<span aria-hidden="true">⏹️</span> Parar audio';
    }
  }

  /* Cambio de vistas */
  function cambiarVista(nuevaVista) {
    /* hook-inicio */ if (nuevaVista === "inicio") { renderizarInicio(); }
    detenerVoz();
    estado.vista = nuevaVista;

    document.querySelectorAll(".vista").forEach(function (sec) {
      sec.hidden = sec.id !== "vista-" + nuevaVista;
    });

    document.querySelectorAll(".btn-nav").forEach(function (btn) {
      const activo = btn.dataset.vista === nuevaVista || (nuevaVista === "ficha" && btn.dataset.vista === "animales");
      btn.classList.toggle("activo", activo);
      if (activo) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    const btnFamilias = document.getElementById("btn-familias");
    if (btnFamilias) {
      btnFamilias.classList.toggle("activo", nuevaVista === "familias");
    }

    renderizarVistaActual();

    const main = document.getElementById("contenido-principal");
    if (main) main.focus();
  }

  function renderizarVistaActual() {
    if (estado.vista === "explorar") renderizarMapa();
    if (estado.vista === "animales") renderizarCatalogo();
    if (estado.vista === "ficha") renderizarFicha();
    if (estado.vista === "comparar") renderizarComparador();
    if (estado.vista === "jugar") renderizarJuego();
    if (estado.vista === "cuidar") renderizarCuidar();
    if (estado.vista === "familias") renderizarFamilias();
  }

    
  function aplicarZoomMapa(regionId) {
    const camara = document.getElementById("mapa-camara");
    const btnReset = document.getElementById("btn-reset-zoom");
    const capa = document.getElementById("capa-chinchetas");
    if (!camara) return;

    if (capa) capa.innerHTML = "";

    if (!regionId) {
      camara.style.transform = "translate(0px, 0px) scale(1)";
      if (btnReset) btnReset.hidden = true;
      return;
    }

    const grupo = document.querySelector('.region-mapa[data-region="' + regionId + '"]');
    if (!grupo) return;

    const bbox = grupo.getBBox();
    const W = 1000, H = 500;
    const cx = bbox.x + bbox.width / 2;
    const cy = bbox.y + bbox.height / 2;
    const escala = Math.max(1.5, Math.min(3.2, Math.min(W / (bbox.width * 1.55), H / (bbox.height * 1.55))));

    let tx = W / 2 - cx * escala;
    let ty = H / 2 - cy * escala;
    tx = Math.min(0, Math.max(W - W * escala, tx));
    ty = Math.min(0, Math.max(H - H * escala, ty));

    camara.style.transform = "translate(" + tx.toFixed(1) + "px, " + ty.toFixed(1) + "px) scale(" + escala.toFixed(2) + ")";
    if (btnReset) btnReset.hidden = false;

    // Pintar chinchetas de los animales de esa región
    if (capa) {
      const mundo = mundoActual();
      const animales = mundo.animales.filter(function (a) {
        return a.regiones.includes(regionId);
      });

      const ns = "http://www.w3.org/2000/svg";
      const invEscala = 1 / escala;
      const radioDispersionX = Math.min(bbox.width * 0.28, 55);
      const radioDispersionY = Math.min(bbox.height * 0.24, 42);

      animales.forEach(function (animal, i) {
        let px = cx;
        let py = cy;

        if (animales.length > 1) {
          const angulo = (i / animales.length) * Math.PI * 2 - Math.PI / 2;
          px = cx + Math.cos(angulo) * radioDispersionX;
          py = cy + Math.sin(angulo) * radioDispersionY;
        }

        const g = document.createElementNS(ns, "g");
        g.setAttribute("class", "chincheta-animal");
        g.setAttribute("role", "button");
        g.setAttribute("tabindex", "0");
        g.setAttribute("aria-label", "Ver ficha de " + animal.nombre);
        g.setAttribute("transform", "translate(" + px.toFixed(1) + "," + py.toFixed(1) + ") scale(" + invEscala.toFixed(3) + ")");

        const title = document.createElementNS(ns, "title");
        title.textContent = animal.nombre;

        const circulo = document.createElementNS(ns, "circle");
        circulo.setAttribute("class", "chincheta-fondo");
        circulo.setAttribute("r", "22");

        const texto = document.createElementNS(ns, "text");
        texto.setAttribute("text-anchor", "middle");
        texto.setAttribute("dominant-baseline", "central");
        texto.setAttribute("font-size", "22");
        texto.textContent = animal.icono;

        g.append(title, circulo, texto);

        function abrirFicha(e) {
          e.stopPropagation();
          estado.animalFichaId = animal.id;
          cambiarVista("ficha");
        }

        g.addEventListener("click", abrirFicha);
        g.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            abrirFicha(e);
          }
        });

        capa.appendChild(g);
      });
    }
  }

  
  let ultimoDatoCuriosoId = null;

  function inicializarDatoCurioso() {
    const introEl = document.getElementById("intro-explorar");
    if (!introEl) return;

    let bloque = document.getElementById("bloque-dato-curioso");
    if (!bloque) {
      bloque = document.createElement("div");
      bloque.id = "bloque-dato-curioso";
      bloque.className = "bloque-dato-curioso";
      bloque.innerHTML =
        '<button type="button" class="btn-dato-curioso" id="btn-dato-curioso"><span aria-hidden="true">💡</span> ¡Sorpréndeme con un dato curioso!</button>' +
        '<div class="tarjeta-dato-curioso" id="tarjeta-dato-curioso" hidden></div>';
      introEl.parentNode.appendChild(bloque);

      document.getElementById("btn-dato-curioso").addEventListener("click", function () {
        const mundo = mundoActual();
        const conDato = mundo.animales.filter(function (a) {
          return obtenerTexto(a, "curiosidad", "curiosidad_8_10").trim().length > 0;
        });
        if (conDato.length === 0) return;

        let candidatos = conDato;
        if (conDato.length > 1 && ultimoDatoCuriosoId) {
          candidatos = conDato.filter(function (a) { return a.id !== ultimoDatoCuriosoId; });
        }

        const elegido = candidatos[Math.floor(Math.random() * candidatos.length)];
        ultimoDatoCuriosoId = elegido.id;

        const curiosidad = obtenerTexto(elegido, "curiosidad", "curiosidad_8_10");
        const tarjeta = document.getElementById("tarjeta-dato-curioso");
        tarjeta.hidden = false;
        tarjeta.innerHTML =
          '<div class="tarjeta-dato-curioso-cabecera">' +
            '<span class="tarjeta-dato-curioso-titulo">' + elegido.icono + " " + elegido.nombre + "</span>" +
            '<button type="button" class="btn-ver-ficha-dato" id="btn-ficha-desde-dato">Ver ficha →</button>' +
          "</div>" +
          "<p>" + curiosidad + "</p>";

        document.getElementById("btn-ficha-desde-dato").addEventListener("click", function () {
          estado.animalFichaId = elegido.id;
          cambiarVista("ficha");
        });

        anunciar("Dato curioso de " + elegido.nombre + ": " + curiosidad);
      });
    }
  }

  /* VISTA 0: BIENVENIDA NEUTRA */
  function pintarTarjetasMundos(listaMundos) {
    const grid = document.getElementById("grid-mundos-inicio");
    if (!grid || !Array.isArray(listaMundos)) return;
    grid.innerHTML = "";

    const iconosMundo = {
      "selvas-america": "🌴",
      "insectos-y-aracnidos": "🕷️",
      "dinosaurios": "🦕",
      "oceanos": "🌊"
    };

    listaMundos.forEach(function (m) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tarjeta-mundo-inicio";
      btn.setAttribute("role", "listitem");

      const icono = iconosMundo[m.id] || "🌍";
      const intro = typeof m.introExplorar === "string"
        ? m.introExplorar
        : ((m.introExplorar && (m.introExplorar["6-7"] || m.introExplorar["8-10"])) || "");
      const numAnimales = Array.isArray(m.animales) ? m.animales.length : 0;

      btn.innerHTML =
        "<div>" +
          '<span class="tarjeta-mundo-icono" aria-hidden="true">' + icono + "</span>" +
          "<h3>" + m.nombre + "</h3>" +
          "<p>" + intro + "</p>" +
        "</div>" +
        '<span class="tarjeta-mundo-cta">Explorar (' + numAnimales + ' animales) →</span>';

      btn.addEventListener("click", function () {
        estado.mundoId = m.id;
        estado.regionActivaMapa = m.regiones && m.regiones[0] ? m.regiones[0].id : "";
        estado.filtroGrupo = "todos";
        estado.filtroRegion = "todas";
        if (typeof aplicarZoomMapa === "function") aplicarZoomMapa(null);
        renderizarSelectorMundos();
        cambiarVista("explorar");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      grid.appendChild(btn);
    });
  }

  function renderizarInicio() {
    document.body.classList.remove("tema-nocturno", "tema-prehistorico", "tema-oceano");
    document.querySelectorAll(".btn-mundo").forEach(function (b) {
      b.classList.remove("activo");
      b.setAttribute("aria-pressed", "false");
    });

    const lista = (typeof datos !== "undefined" && datos && Array.isArray(datos.mundos))
      ? datos.mundos
      : (typeof datosProyecto !== "undefined" && datosProyecto && Array.isArray(datosProyecto.mundos) ? datosProyecto.mundos : null);

    if (lista) {
      pintarTarjetasMundos(lista);
    } else {
      fetch("data/proyecto.json")
        .then(function (r) { return r.json(); })
        .then(function (d) { if (d && d.mundos) pintarTarjetasMundos(d.mundos); })
        .catch(function () {});
    }
  }

  /* VISTA 1: MAPA MUNDIAL */
  function renderizarMapa() {
    const mundo = mundoActual();
    const intro = typeof mundo.introExplorar === "string"
      ? mundo.introExplorar
      : (mundo.introExplorar["8-10"] || mundo.introExplorar["6-7"]);
    document.getElementById("intro-explorar").textContent = intro;
    inicializarDatoCurioso();

    const nombresContinentes = {
      norteamerica: "Norteamérica",
      centroamerica: "Centroamérica",
      sudamerica: "Sudamérica",
      europa: "Europa",
      africa: "África",
      asia: "Asia",
      oceania: "Oceanía",
      antartida: "Antártida"
    };

    // Generar botones rápidos con las regiones del mundo actual
    const contBotones = document.querySelector(".botones-regiones");
    if (contBotones) {
      contBotones.innerHTML = "";
      mundo.regiones.forEach(function (r) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-chip" + (r.id === estado.regionActivaMapa ? " activo" : "");
        btn.textContent = r.nombre;
        btn.addEventListener("click", function () {
          estado.regionActivaMapa = r.id;
          renderizarMapa();
          aplicarZoomMapa(r.id);
        });
        contBotones.appendChild(btn);
      });
    }

    // Iluminar continentes que tienen animales en este mundo
    const idsConAnimales = new Set(mundo.regiones.map(function (r) { return r.id; }));
    document.querySelectorAll(".region-mapa").forEach(function (el) {
      const id = el.dataset.region;
      el.classList.toggle("tiene-animales", idsConAnimales.has(id));
      el.classList.toggle("activa", id === estado.regionActivaMapa);
    });

    const region = mundo.regiones.find(function (r) {
      return r.id === estado.regionActivaMapa;
    });

    const panel = document.getElementById("panel-region");
    panel.innerHTML = "";

    if (!region) {
      const nombreCont = nombresContinentes[estado.regionActivaMapa] || "Esta zona";
      const h2 = document.createElement("h2");
      h2.textContent = nombreCont;
      const p = document.createElement("p");
      p.textContent = "Todavía no hemos añadido animales de " + nombreCont + " en el mundo «" + mundo.nombre + "». ¡Pulsa un continente iluminado en el mapa o cambia de mundo arriba!";
      panel.append(h2, p);
      return;
    }

    const animalesRegion = mundo.animales.filter(function (a) {
      return a.regiones.includes(region.id);
    });

    const h2 = document.createElement("h2");
    h2.textContent = region.nombre;

    const p = document.createElement("p");
    p.textContent = obtenerTexto(region, "descripcion", "descripcion_8_10");

    const sub = document.createElement("p");
    sub.innerHTML = "<strong>Animales en esta región (" + animalesRegion.length + "):</strong>";

    const lista = document.createElement("div");
    lista.className = "miniaturas-region";

    animalesRegion.forEach(function (animal) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chip-animal";
      chip.innerHTML = '<span aria-hidden="true">' + animal.icono + "</span> " + animal.nombre;
      chip.addEventListener("click", function () {
        estado.animalFichaId = animal.id;
        cambiarVista("ficha");
      });
      lista.appendChild(chip);
    });

    const btnVer = document.createElement("button");
    btnVer.type = "button";
    btnVer.className = "btn-primario";
    btnVer.textContent = "Ver animales de " + region.nombre;
    btnVer.addEventListener("click", function () {
      estado.filtroGrupo = "todos";
      estado.filtroRegion = region.id;
      cambiarVista("animales");
    });

    panel.append(h2, p, sub, lista, btnVer);
  }

  /* VISTA 2: CATÁLOGO */
  function renderizarCatalogo() {
    const mundo = mundoActual();
    const contGrupos = document.getElementById("filtros-grupo");
    const contRegiones = document.getElementById("filtros-region");

    contGrupos.innerHTML = "";
    mundo.grupos.forEach(function (g) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-chip" + (estado.filtroGrupo === g.id ? " activo" : "");
      btn.setAttribute("aria-pressed", String(estado.filtroGrupo === g.id));
      btn.innerHTML = '<span aria-hidden="true">' + g.icono + "</span> " + g.nombre;
      btn.addEventListener("click", function () {
        estado.filtroGrupo = g.id;
        renderizarCatalogo();
      });
      contGrupos.appendChild(btn);
    });

    contRegiones.innerHTML = "";
    const opcionesRegion = [{ id: "todas", nombre: "Todas las regiones" }].concat(mundo.regiones);
    opcionesRegion.forEach(function (r) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-chip" + (estado.filtroRegion === r.id ? " activo" : "");
      btn.setAttribute("aria-pressed", String(estado.filtroRegion === r.id));
      btn.textContent = r.nombre;
      btn.addEventListener("click", function () {
        estado.filtroRegion = r.id;
        renderizarCatalogo();
      });
      contRegiones.appendChild(btn);
    });

    const filtrados = mundo.animales.filter(function (a) {
      const okGrupo = estado.filtroGrupo === "todos" || a.grupo === estado.filtroGrupo;
      const okRegion = estado.filtroRegion === "todas" || a.regiones.includes(estado.filtroRegion);
      return okGrupo && okRegion;
    });

    document.getElementById("contador-animales").textContent =
      filtrados.length + " " + (filtrados.length === 1 ? "animal" : "animales");

    const grid = document.getElementById("grid-animales");
    grid.innerHTML = "";

    if (filtrados.length === 0) {
      const aviso = document.createElement("p");
      aviso.textContent = "No hay animales con esa combinación de filtros. Prueba con otro grupo o región.";
      grid.appendChild(aviso);
      return;
    }

    filtrados.forEach(function (animal) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tarjeta-animal";

      const visual = document.createElement("div");
      visual.className = "cabecera-imagen-animal";
      visual.style.background = "radial-gradient(circle at 50% 35%, #FFFFFF 0%, " + animal.colorFondo + " 75%)";

      if (animal.imagen.rutaLocal) {
        const img = document.createElement("img");
        img.src = animal.imagen.rutaLocal;
        img.alt = animal.imagen.alt;
        visual.appendChild(img);
      } else {
        visual.innerHTML =
          '<span class="icono-grande-animal" aria-hidden="true">' + animal.icono + "</span>" +
          '<span class="etiqueta-foto-pendiente">Foto pendiente</span>';
      }

      const cuerpo = document.createElement("div");
      cuerpo.className = "cuerpo-tarjeta-animal";
      cuerpo.innerHTML =
        "<h2>" + animal.nombre + "</h2>" +
        '<span class="etiqueta-grupo">' + animal.grupoNombre + "</span>";

      btn.append(visual, cuerpo);
      btn.addEventListener("click", function () {
        estado.animalFichaId = animal.id;
        cambiarVista("ficha");
      });
      grid.appendChild(btn);
    });
  }

  /* VISTA 3: FICHA DEL ANIMAL (con vídeo YouTube bajo clic) */
  function renderizarFicha() {
    const mundo = mundoActual();
    const animal = mundo.animales.find(function (a) {
      return a.id === estado.animalFichaId;
    }) || mundo.animales[0];

    const cont = document.getElementById("contenido-ficha");
    const soportaVoz = "speechSynthesis" in window;

    const visualHTML = animal.imagen.rutaLocal
      ? '<img src="' + animal.imagen.rutaLocal + '" alt="' + animal.imagen.alt + '">'
      : '<span class="icono-grande-animal" aria-hidden="true">' + animal.icono + "</span>" +
        '<p class="etiqueta-foto-pendiente">Fotografía verificada pendiente</p>';

    const botonAudioHTML = soportaVoz
      ? '<button type="button" class="btn-audio-ficha" id="btn-audio-animal" aria-pressed="false"><span aria-hidden="true">🔊</span> Escuchar historia</button>'
      : "";

    const videoHTML = animal.video && animal.video.youtubeId
      ? '<div class="caja-video">' +
          '<div class="caja-video-cabecera">' +
            '<strong>🎬 Vídeo en la naturaleza</strong>' +
            '<span class="video-credito">' + animal.video.canal + " (" + animal.video.anio + ")</span>" +
          "</div>" +
          '<div class="video-marco" id="marco-video-animal">' +
            '<button type="button" class="btn-primario" id="btn-cargar-video">▶ Ver vídeo: ' + animal.video.titulo + "</button>" +
            '<p class="video-aviso">Se reproduce desde YouTube (modo sin cookies hasta pulsar reproducir).</p>' +
          "</div>" +
        "</div>"
      : "";

    cont.innerHTML =
      '<div class="ficha-cabecera">' +
        '<div class="ficha-visual" style="background: radial-gradient(circle at 50% 35%, #FFFFFF 0%, ' + animal.colorFondo + ' 75%)">' + visualHTML + "</div>" +
        "<div>" +
          '<div class="ficha-titulo-fila">' +
            '<h1 id="titulo-ficha">' + animal.nombre + "</h1>" +
            botonAudioHTML +
          "</div>" +
          '<p class="nombre-cientifico">' + animal.cientifico + " · " + animal.grupoNombre + "</p>" +
          "<p>" + obtenerTexto(animal, "texto", "texto_8_10") + "</p>" +
        "</div>" +
      "</div>" +
      '<div class="datos-rapidos">' +
        '<div class="caja-dato"><strong>📍 Dónde vive</strong><span>' + animal.dondeViveTexto + "</span></div>" +
        '<div class="caja-dato"><strong>🍽️ Qué come</strong><span>' + animal.dietaTexto + "</span></div>" +
        '<div class="caja-dato"><strong>📏 Tamaño</strong><span>' + animal.tamanoTexto + "</span></div>" +
        '<div class="caja-dato"><strong>⚖️ Peso</strong><span>' + animal.pesoTexto + "</span></div>" +
      "</div>" +
      '<div class="caja-curiosidad">' +
        "<strong>💡 ¿Sabías que...?</strong>" +
        "<p>" + obtenerTexto(animal, "curiosidad", "curiosidad_8_10") + "</p>" +
      "</div>" +
      '<div class="caja-conservacion">' +
        "<strong>🛡️ Conservación (Lista Roja UICN): " + animal.uicn.categoria + "</strong>" +
        "<p>" + obtenerTexto(animal.uicn, "explicacion", "explicacion_8_10") + "</p>" +
      "</div>" +
      videoHTML;

    const btnAudio = document.getElementById("btn-audio-animal");
    if (btnAudio) {
      btnAudio.addEventListener("click", function () {
        leerDescripcionAnimal(animal);
      });
    }

    const btnVideo = document.getElementById("btn-cargar-video");
    if (btnVideo && animal.video && animal.video.youtubeId) {
      btnVideo.addEventListener("click", function () {
        detenerVoz();
        const marco = document.getElementById("marco-video-animal");
        const iframe = document.createElement("iframe");
        iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(animal.video.youtubeId) + "?rel=0&autoplay=1";
        iframe.title = animal.video.titulo;
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        marco.innerHTML = "";
        marco.appendChild(iframe);
      });
    }
  }

  /* VISTA 4: COMPARADOR */
  function renderizarComparador() {
    const mundo = mundoActual();
    const selector = document.getElementById("selector-animales-comparar");
    selector.innerHTML = "";

    mundo.animales.forEach(function (animal) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-chip" + (estado.animalComparadorId === animal.id ? " activo" : "");
      btn.setAttribute("aria-pressed", String(estado.animalComparadorId === animal.id));
      btn.innerHTML = '<span aria-hidden="true">' + animal.icono + "</span> " + animal.nombre;
      btn.addEventListener("click", function () {
        estado.animalComparadorId = animal.id;
        renderizarComparador();
      });
      selector.appendChild(btn);
    });

    const animal = mundo.animales.find(function (a) {
      return a.id === estado.animalComparadorId;
    }) || mundo.animales[0];

    const esMano = animal.escalaComparador === "mano";
    const refCm = esMano ? 14 : 125;
    const refEtiqueta = esMano ? "Mano de un niño (14 cm aprox.)" : "Niño o niña (1,25 m aprox.)";
    const refIcono = esMano ? "✋" : "🧒";

    const escenario = document.getElementById("escenario-comparador");

    if (typeof animal.tamanoCm === "number" && animal.tamanoCm > 0) {
      const maxCm = Math.max(refCm, animal.tamanoCm);
      const alturaRefPx = Math.max(32, Math.round((refCm / maxCm) * 160));
      const alturaAnimalPx = Math.max(24, Math.round((animal.tamanoCm / maxCm) * 160));

      escenario.innerHTML =
        "<h2>" + animal.nombre + " frente a " + (esMano ? "tu mano" : "un niño") + "</h2>" +
        '<div class="comparador-columnas">' +
          '<div class="bloque-escala">' +
            '<div class="barra-proporcional" style="height:' + alturaRefPx + 'px" aria-hidden="true"></div>' +
            "<p><strong>" + refIcono + " " + refEtiqueta + "</strong></p>" +
          "</div>" +
          '<div class="bloque-escala">' +
            '<div class="barra-proporcional animal" style="height:' + alturaAnimalPx + 'px" aria-hidden="true"></div>' +
            "<p><strong>" + animal.icono + " " + animal.nombre + " (" + animal.tamanoCm + " cm)</strong></p>" +
          "</div>" +
        "</div>";
    } else {
      escenario.innerHTML =
        "<h2>" + animal.nombre + " — Referencia: " + (esMano ? "mano infantil" : "cuerpo infantil") + "</h2>" +
        '<div class="comparador-columnas">' +
          '<div class="bloque-escala">' +
            '<div class="barra-proporcional" style="height:140px" aria-hidden="true"></div>' +
            "<p><strong>" + refIcono + " " + refEtiqueta + "</strong></p>" +
          "</div>" +
          '<div class="bloque-escala">' +
            '<span class="icono-grande-animal" aria-hidden="true">' + animal.icono + "</span>" +
            "<p><strong>" + animal.nombre + "</strong></p>" +
            "<p>Medida exacta: <em>Dato no disponible (pendiente de verificación)</em>.</p>" +
          "</div>" +
        "</div>";
    }
  }

  /* VISTA 5: JUEGOS */
  function mezclar(array) {
    const copia = array.slice();
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copia[i];
      copia[i] = copia[j];
      copia[j] = tmp;
    }
    return copia;
  }

  function obtenerEstrellas() {
    try {
      return parseInt(localStorage.getItem("brujula_liam_estrellas") || "0", 10) || 0;
    } catch (e) {
      return 0;
    }
  }

  function sumarEstrella(cantidad) {
    const nuevoTotal = obtenerEstrellas() + (cantidad || 1);
    try {
      localStorage.setItem("brujula_liam_estrellas", String(nuevoTotal));
    } catch (e) {}
    renderizarPasaporteEstrellas();
  }

  function renderizarPasaporteEstrellas() {
    const area = document.getElementById("area-juego");
    if (!area) return;

    const contenedor = area.parentNode;
    const selector = contenedor.querySelector(".selector-juegos") || area;

    let pasaporte = document.getElementById("pasaporte-estrellas");
    if (!pasaporte) {
      pasaporte = document.createElement("div");
      pasaporte.id = "pasaporte-estrellas";
      pasaporte.className = "pasaporte-estrellas";
      contenedor.insertBefore(pasaporte, selector);
    }

    const total = obtenerEstrellas();
    let rango = "Explorador curioso";
    let siguienteMeta = 5;

    if (total >= 30) {
      rango = "Gran Maestro de la Brújula";
      siguienteMeta = total;
    } else if (total >= 15) {
      rango = "Guía del Atlas";
      siguienteMeta = 30;
    } else if (total >= 5) {
      rango = "Rastreador de pistas";
      siguienteMeta = 15;
    }

    const porcentaje = siguienteMeta > 0 ? Math.min(100, Math.round((total / siguienteMeta) * 100)) : 100;
    const textoMeta = total >= 30
      ? "¡Has alcanzado el rango máximo de explorador!"
      : "Te faltan " + (siguienteMeta - total) + " estrellas para el siguiente rango.";

    pasaporte.innerHTML =
      '<div class="pasaporte-info">' +
        '<span class="pasaporte-rango">🧭 ' + rango + '</span>' +
        '<h2>Pasaporte de Estrellas de Liam</h2>' +
        '<p style="margin:0 0 10px;font-size:0.9rem;color:var(--texto-suave)">' + textoMeta + '</p>' +
        '<div class="barra-progreso-fondo" role="progressbar" aria-valuenow="' + porcentaje + '" aria-valuemin="0" aria-valuemax="100">' +
          '<div class="barra-progreso-relleno" style="width:' + porcentaje + '%"></div>' +
        '</div>' +
      '</div>' +
      '<div class="pasaporte-contador" aria-live="polite">' +
        '<span aria-hidden="true">⭐</span><span>' + total + '</span>' +
      '</div>';
  }

  function renderizarJuego() {
    renderizarPasaporteEstrellas();
    document.getElementById("btn-tab-adivina").classList.toggle("activo", estado.juegoActivo === "adivina");
    document.getElementById("btn-tab-adivina").setAttribute("aria-pressed", String(estado.juegoActivo === "adivina"));
    document.getElementById("btn-tab-alimento").classList.toggle("activo", estado.juegoActivo === "alimento");
    document.getElementById("btn-tab-alimento").setAttribute("aria-pressed", String(estado.juegoActivo === "alimento"));

    const btnHogar = document.getElementById("btn-tab-hogar");
    if (btnHogar) {
      btnHogar.classList.toggle("activo", estado.juegoActivo === "hogar");
      btnHogar.setAttribute("aria-pressed", String(estado.juegoActivo === "hogar"));
    }

    const btnMemoria = document.getElementById("btn-tab-memoria");
    if (btnMemoria) {
      btnMemoria.classList.toggle("activo", estado.juegoActivo === "memoria");
      btnMemoria.setAttribute("aria-pressed", String(estado.juegoActivo === "memoria"));
    }

    if (estado.juegoActivo === "adivina") {
      renderizarJuegoAdivina();
    } else if (estado.juegoActivo === "alimento") {
      renderizarJuegoAlimento();
    } else if (estado.juegoActivo === "hogar") {
      renderizarJuegoHogar();
    } else {
      renderizarJuegoMemoria();
    }
  }

  function renderizarJuegoAdivina() {
    const mundo = mundoActual();
    const objetivo = mundo.animales[estado.indiceJuegoAdivina % mundo.animales.length];
    const distractores = mezclar(
      mundo.animales.filter(function (a) { return a.id !== objetivo.id; })
    ).slice(0, 2);
    const opciones = mezclar([objetivo].concat(distractores));
    const pistas = objetivo.pistas || objetivo.pistas_8_10 || objetivo.pistas_6_7;

    const area = document.getElementById("area-juego");
    area.innerHTML =
      "<h2>¿Qué animal de la selva soy?</h2>" +
      '<ul class="lista-pistas">' +
        pistas.map(function (p) { return "<li>" + p + "</li>"; }).join("") +
      "</ul>" +
      '<div class="opciones-juego" id="opciones-adivina"></div>' +
      '<div id="feedback-juego"></div>';

    const contOpciones = document.getElementById("opciones-adivina");
    const feedback = document.getElementById("feedback-juego");

    opciones.forEach(function (op) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-opcion-juego";
      btn.innerHTML = '<span style="font-size:2.2rem" aria-hidden="true">' + op.icono + "</span><span>" + op.nombre + "</span>";

      btn.addEventListener("click", function () {
        if (op.id === objetivo.id) {
          sumarEstrella(1);
          btn.classList.add("acierto");
          contOpciones.querySelectorAll("button").forEach(function (b) { b.disabled = true; });
          feedback.innerHTML =
            '<div class="mensaje-feedback positivo">¡Muy bien! Era ' + objetivo.nombre + ".</div>" +
            '<p><button type="button" class="btn-primario" id="btn-siguiente-adivina">Siguiente animal →</button></p>';
          document.getElementById("btn-siguiente-adivina").addEventListener("click", function () {
            estado.indiceJuegoAdivina = (estado.indiceJuegoAdivina + 1) % mundo.animales.length;
            renderizarJuegoAdivina();
          });
          anunciar("¡Muy bien! Era " + objetivo.nombre);
        } else {
          btn.classList.add("intentado");
          btn.disabled = true;
          feedback.innerHTML =
            '<div class="mensaje-feedback intento">¡Buen intento! ' + op.nombre + " vive en: " + op.dondeViveTexto + ". Prueba otro.</div>";
          anunciar("Buen intento. Prueba con otro animal.");
        }
      });

      contOpciones.appendChild(btn);
    });
  }

  function renderizarJuegoAlimento() {
    const mundo = mundoActual();
    const objetivo = mundo.animales[estado.indiceJuegoAlimento % mundo.animales.length];
    const correcta = mundo.alimentosOpciones.find(function (o) { return o.id === objetivo.dietaCategoria; });
    const distractores = mezclar(
      mundo.alimentosOpciones.filter(function (o) { return o.id !== objetivo.dietaCategoria; })
    ).slice(0, 2);
    const opciones = mezclar([correcta].concat(distractores));

    const area = document.getElementById("area-juego");
    area.innerHTML =
      "<h2>¿Qué come " + objetivo.nombre + "?</h2>" +
      '<p><span aria-hidden="true" style="font-size:2.2rem">' + objetivo.icono + "</span> Elige su alimento principal.</p>" +
      '<div class="opciones-juego" id="opciones-alimento"></div>' +
      '<div id="feedback-juego"></div>';

    const contOpciones = document.getElementById("opciones-alimento");
    const feedback = document.getElementById("feedback-juego");

    opciones.forEach(function (op) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-opcion-juego";
      btn.innerHTML = '<span style="font-size:2.2rem" aria-hidden="true">' + op.icono + "</span><span>" + op.etiqueta + "</span>";

      btn.addEventListener("click", function () {
        if (op.id === correcta.id) {
          sumarEstrella(1);
          btn.classList.add("acierto");
          contOpciones.querySelectorAll("button").forEach(function (b) { b.disabled = true; });
          feedback.innerHTML =
            '<div class="mensaje-feedback positivo">' + objetivo.refuerzoAlimento + "</div>" +
            '<p><button type="button" class="btn-primario" id="btn-siguiente-alimento">Siguiente animal →</button></p>';
          document.getElementById("btn-siguiente-alimento").addEventListener("click", function () {
            estado.indiceJuegoAlimento = (estado.indiceJuegoAlimento + 1) % mundo.animales.length;
            renderizarJuegoAlimento();
          });
          anunciar(objetivo.refuerzoAlimento);
        } else {
          btn.classList.add("intentado");
          btn.disabled = true;
          feedback.innerHTML =
            '<div class="mensaje-feedback intento">¡Casi! Ese no es su alimento principal. Prueba otra opción.</div>';
          anunciar("Casi, prueba otra opción.");
        }
      });

      contOpciones.appendChild(btn);
    });
  }

  function dibujarEscenaHogar(tipoEscena, animal) {
    if (tipoEscena === "telarana-dorada") {
      return (
        '<svg class="escena-hogar-svg" viewBox="0 0 420 220" role="img" aria-label="Ilustración de la araña de seda de oro en su telaraña dorada entre dos ramas soleadas">' +
          '<defs>' +
            '<linearGradient id="cieloClaro" x1="0%" y1="0%" x2="0%" y2="100%">' +
              '<stop offset="0%" stop-color="#DDF3FF"/>' +
              '<stop offset="100%" stop-color="#E7F6E7"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<rect width="420" height="220" rx="16" fill="url(#cieloClaro)"/>' +
          '<circle cx="355" cy="46" r="24" fill="#FFD54F"/>' +
          '<path d="M0,220 L0,45 Q35,60 48,110 L48,220 Z" fill="#6D4C41"/>' +
          '<path d="M420,220 L420,35 Q382,58 372,115 L372,220 Z" fill="#6D4C41"/>' +
          '<ellipse cx="42" cy="52" rx="34" ry="18" fill="#2E7D32"/>' +
          '<ellipse cx="378" cy="48" rx="36" ry="18" fill="#2E7D32"/>' +
          '<g stroke="#E6A817" stroke-width="2" fill="none" opacity="0.92">' +
            '<line x1="40" y1="62" x2="380" y2="62"/>' +
            '<line x1="42" y1="175" x2="376" y2="175"/>' +
            '<line x1="40" y1="62" x2="376" y2="175"/>' +
            '<line x1="380" y1="62" x2="42" y2="175"/>' +
            '<line x1="210" y1="62" x2="210" y2="175"/>' +
            '<circle cx="210" cy="118" r="18"/>' +
            '<circle cx="210" cy="118" r="36"/>' +
            '<circle cx="210" cy="118" r="54"/>' +
          '</g>' +
          '<text x="210" y="128" font-size="34" text-anchor="middle">🕷️</text>' +
        "</svg>"
      );
    }

    return (
      '<div style="padding:20px;font-size:3rem" aria-hidden="true">🌿 ' + animal.icono + " 🏡</div>"
    );
  }

  function renderizarJuegoHogar() {
    const mundo = mundoActual();
    const animalesConHogar = mundo.animales.filter(function (a) {
      return a.juegoHogar && Array.isArray(a.juegoHogar.pasos) && a.juegoHogar.pasos.length > 0;
    });

    const area = document.getElementById("area-juego");

    if (animalesConHogar.length === 0) {
      area.innerHTML =
        "<h2>Prepara su hogar</h2>" +
        "<p>En este mundo todavía no hay animales con este minijuego. Cambia arriba al mundo <strong>Insectos, arañas y bichos raros</strong> para probarlo con la <strong>Araña de seda de oro</strong>.</p>";
      return;
    }

    const animal = animalesConHogar[estado.indiceJuegoHogar % animalesConHogar.length];
    const juego = animal.juegoHogar;
    const totalPasos = juego.pasos.length;

    if (estado.pasoHogarActual >= totalPasos) {
      area.innerHTML =
        '<span class="progreso-hogar">¡Completado!</span>' +
        "<h2>" + animal.icono + " Hogar de " + animal.nombre + "</h2>" +
        '<div class="caja-escena-hogar">' +
          dibujarEscenaHogar(juego.escena, animal) +
          '<div class="mensaje-feedback positivo">' + juego.mensajeFinal + "</div>" +
          '<p style="margin-top:16px"><button type="button" class="btn-primario" id="btn-repetir-hogar">' +
            (animalesConHogar.length > 1 ? "Siguiente animal →" : "Volver a jugar ↻") +
          "</button></p>" +
        "</div>";

      document.getElementById("btn-repetir-hogar").addEventListener("click", function () {
        estado.pasoHogarActual = 0;
        if (animalesConHogar.length > 1) {
          estado.indiceJuegoHogar = (estado.indiceJuegoHogar + 1) % animalesConHogar.length;
        }
        renderizarJuegoHogar();
      });
      return;
    }

    const paso = juego.pasos[estado.pasoHogarActual];
    const opciones = mezclar(paso.opciones);

    area.innerHTML =
      '<span class="progreso-hogar">Paso ' + (estado.pasoHogarActual + 1) + " de " + totalPasos + "</span>" +
      "<h2>" + animal.icono + " Prepara el hogar de " + animal.nombre + "</h2>" +
      "<p>" + juego.intro + "</p>" +
      '<p class="pregunta-hogar">' + paso.pregunta + "</p>" +
      '<div class="opciones-juego" id="opciones-hogar"></div>' +
      '<div id="feedback-juego"></div>';

    const contOpciones = document.getElementById("opciones-hogar");
    const feedback = document.getElementById("feedback-juego");

    opciones.forEach(function (op) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-opcion-juego";
      btn.innerHTML = '<span style="font-size:2.2rem" aria-hidden="true">' + op.icono + "</span><span>" + op.texto + "</span>";

      btn.addEventListener("click", function () {
        if (op.correcta) {
          sumarEstrella(1);
          btn.classList.add("acierto");
          contOpciones.querySelectorAll("button").forEach(function (b) { b.disabled = true; });
          const esUltimo = estado.pasoHogarActual + 1 >= totalPasos;
          feedback.innerHTML =
            '<div class="mensaje-feedback positivo">¡Muy bien elegido!</div>' +
            '<p><button type="button" class="btn-primario" id="btn-avanzar-hogar">' +
              (esUltimo ? "Ver su hogar terminado 🏡" : "Siguiente paso →") +
            "</button></p>";

          document.getElementById("btn-avanzar-hogar").addEventListener("click", function () {
            estado.pasoHogarActual += 1;
            renderizarJuegoHogar();
          });
          anunciar("¡Muy bien elegido!");
        } else {
          btn.classList.add("intentado");
          btn.disabled = true;
          feedback.innerHTML = '<div class="mensaje-feedback intento">' + op.pista + "</div>";
          anunciar(op.pista);
        }
      });

      contOpciones.appendChild(btn);
    });
  }

  
  function renderizarJuegoMemoria() {
    const mundo = mundoActual();
    const seleccionados = mezclar(mundo.animales).slice(0, Math.min(6, mundo.animales.length));
    const baraja = mezclar(seleccionados.concat(seleccionados).map(function (animal, idx) {
      return { uid: idx, animal: animal };
    }));

    let abiertas = [];
    let emparejadas = 0;
    let bloqueado = false;

    const area = document.getElementById("area-juego");
    area.innerHTML =
      '<div class="cabecera-memoria">' +
        '<div><h2>🃏 Memoria de ' + mundo.nombre + '</h2><p style="margin:0">Encuentra todas las parejas de animales.</p></div>' +
        '<span class="pildora-contador" id="contador-memoria">0 / ' + seleccionados.length + ' parejas</span>' +
      '</div>' +
      '<div class="tablero-memoria" id="tablero-memoria"></div>' +
      '<div id="feedback-juego"></div>';

    const tablero = document.getElementById("tablero-memoria");
    const contador = document.getElementById("contador-memoria");
    const feedback = document.getElementById("feedback-juego");

    function pintarReverso(btn) {
      btn.classList.remove("volteada");
      btn.setAttribute("aria-label", "Carta boca abajo");
      btn.innerHTML = '<span class="reverso-icono" aria-hidden="true">🧭</span>';
    }

    function pintarAnverso(btn, animal) {
      btn.classList.add("volteada");
      btn.setAttribute("aria-label", animal.nombre);
      if (animal.imagen && animal.imagen.rutaLocal) {
        btn.innerHTML =
          '<img src="' + animal.imagen.rutaLocal + '" alt="' + animal.nombre + '">' +
          '<span class="carta-nombre">' + animal.nombre + '</span>';
      } else {
        btn.innerHTML =
          '<span class="carta-icono" aria-hidden="true">' + animal.icono + '</span>' +
          '<span class="carta-nombre">' + animal.nombre + '</span>';
      }
    }

    baraja.forEach(function (carta) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "carta-memoria";
      pintarReverso(btn);

      btn.addEventListener("click", function () {
        if (bloqueado || btn.classList.contains("volteada") || btn.classList.contains("emparejada")) return;

        pintarAnverso(btn, carta.animal);
        abiertas.push({ btn: btn, animal: carta.animal });

        if (abiertas.length === 2) {
          bloqueado = true;
          const primera = abiertas[0];
          const segunda = abiertas[1];

          if (primera.animal.id === segunda.animal.id) {
            sumarEstrella(1);
            primera.btn.classList.add("emparejada");
            segunda.btn.classList.add("emparejada");
            primera.btn.disabled = true;
            segunda.btn.disabled = true;
            emparejadas += 1;
            contador.textContent = emparejadas + " / " + seleccionados.length + " parejas";
            abiertas = [];
            bloqueado = false;

            if (emparejadas === seleccionados.length) {
              feedback.innerHTML =
                '<div class="mensaje-feedback positivo">¡Increíble, Liam! Has encontrado todas las parejas de ' + mundo.nombre + '.</div>' +
                '<p><button type="button" class="btn-primario" id="btn-repetir-memoria">Jugar otra vez ↻</button></p>';
              document.getElementById("btn-repetir-memoria").addEventListener("click", renderizarJuegoMemoria);
              anunciar("¡Has completado el juego de memoria!");
            } else {
              feedback.innerHTML = '<div class="mensaje-feedback positivo">¡Pareja encontrada: ' + primera.animal.icono + " " + primera.animal.nombre + '!</div>';
              anunciar("Pareja encontrada: " + primera.animal.nombre);
            }
          } else {
            setTimeout(function () {
              pintarReverso(primera.btn);
              pintarReverso(segunda.btn);
              abiertas = [];
              bloqueado = false;
            }, 850);
          }
        }
      });

      tablero.appendChild(btn);
    });
  }

  /* VISTA 6: CUIDAR */
  function obtenerMisionesGuardadas() {
    try {
      return JSON.parse(localStorage.getItem("brujula_liam_misiones") || "{}");
    } catch (e) {
      return {};
    }
  }

  function guardarMisiones(mapa) {
    try {
      localStorage.setItem("brujula_liam_misiones", JSON.stringify(mapa));
    } catch (e) {}
  }

  function renderizarCuidar() {
    const mundo = mundoActual();
    const intro = typeof mundo.introCuidar === "string"
      ? mundo.introCuidar
      : (mundo.introCuidar["8-10"] || mundo.introCuidar["6-7"]);
    document.getElementById("intro-cuidar").textContent = intro;

    const grid = document.getElementById("grid-cuidar");
    const misionesGuardadas = obtenerMisionesGuardadas();
    const completadasMundo = Array.isArray(misionesGuardadas[mundo.id]) ? misionesGuardadas[mundo.id] : [];
    const total = mundo.accionesCuidar.length;
    const hechas = completadasMundo.length;
    const porcentaje = total > 0 ? Math.round((hechas / total) * 100) : 0;
    const todoListo = total > 0 && hechas >= total;

    // Crear o actualizar el panel de progreso y medalla encima de las tarjetas
    let panel = document.getElementById("panel-guardian");
    if (!panel) {
      panel = document.createElement("div");
      panel.id = "panel-guardian";
      grid.parentNode.insertBefore(panel, grid);
    }

    panel.className = "panel-guardian" + (todoListo ? " completado" : "");
    panel.innerHTML =
      '<div class="guardian-info">' +
        "<h2>" + (todoListo ? "¡Enhorabuena, Guardián de " + mundo.nombre + "!" : "Tus misiones en " + mundo.nombre) + "</h2>" +
        "<p>" + (todoListo ? "Has completado todas las misiones de este mundo." : "Pulsa cada misión cuando te comprometas a cumplirla (" + hechas + " de " + total + ").") + "</p>" +
        '<div class="barra-progreso-fondo" role="progressbar" aria-valuenow="' + porcentaje + '" aria-valuemin="0" aria-valuemax="100">' +
          '<div class="barra-progreso-relleno" style="width:' + porcentaje + '%"></div>' +
        "</div>" +
      "</div>" +
      '<div class="medalla-guardian">' +
        '<span style="font-size:1.5rem" aria-hidden="true">' + (todoListo ? "🏅" : "🧭") + "</span>" +
        "<span>" + (todoListo ? "Medalla desbloqueada" : hechosTexto(hechas, total)) + "</span>" +
      "</div>";

    function hechosTexto(h, t) {
      return h + " / " + t + " misiones";
    }

    grid.innerHTML = "";

    mundo.accionesCuidar.forEach(function (accion, idx) {
      const estaCumplida = completadasMundo.includes(idx);
      const card = document.createElement("article");
      card.className = "tarjeta-cuidar" + (estaCumplida ? " cumplida" : "");

      const textoAccion = obtenerTexto(accion, "texto", "texto_8_10");
      card.innerHTML =
        "<div>" +
          '<div class="icono-cuidar" aria-hidden="true">' + accion.icono + "</div>" +
          "<h2>" + accion.titulo + "</h2>" +
          "<p>" + textoAccion + "</p>" +
        "</div>";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-mision";
      btn.setAttribute("aria-pressed", String(estaCumplida));
      btn.textContent = estaCumplida ? "✓ ¡Misión cumplida!" : "Aceptar misión";

      btn.addEventListener("click", function () {
        const actuales = obtenerMisionesGuardadas();
        const lista = Array.isArray(actuales[mundo.id]) ? actuales[mundo.id] : [];
        const pos = lista.indexOf(idx);
        if (pos === -1) {
          lista.push(idx);
          anunciar("¡Misión cumplida: " + accion.titulo + "!");
        } else {
          lista.splice(pos, 1);
        }
        actuales[mundo.id] = lista;
        guardarMisiones(actuales);
        renderizarCuidar();
      });

      card.appendChild(btn);
      grid.appendChild(card);
    });
  }

  /* VISTA 7: FAMILIAS */
  function renderizarFamilias() {
    const mundo = mundoActual();
    const tbody = document.getElementById("cuerpo-tabla-fuentes");
    tbody.innerHTML = "";

    mundo.animales.forEach(function (a) {
      const tr = document.createElement("tr");
      const enlaceHtml = a.fuentesAdultos.enlace.startsWith("http")
        ? '<a href="' + a.fuentesAdultos.enlace + '" target="_blank" rel="noopener noreferrer">Fuente (' + a.fuentesAdultos.anio + ")</a>"
        : "<em>" + a.fuentesAdultos.enlace + "</em>";

      tr.innerHTML =
        "<td><strong>" + a.nombre + "</strong><br><em>" + a.cientifico + "</em></td>" +
        "<td>" + a.uicn.categoria + "<br><small>(" + a.uicn.anio + ")</small></td>" +
        "<td>Tamaño: " + a.tamanoTexto + "<br>Peso: " + a.pesoTexto + "</td>" +
        "<td>" + a.fuentesAdultos.organismoObjetivo + "<br>" + enlaceHtml + "</td>" +
        "<td>Autor: " + a.imagen.autor + "<br>Licencia: " + a.imagen.licencia + "</td>" +
        "<td>" + a.fuentesAdultos.dudasPendientes + "</td>";
      tbody.appendChild(tr);
    });
  }

  function inicializar() {
    function renderizarSelectorMundos() {
      const contMundos = document.getElementById("selector-mundos-botones");
      if (!contMundos) return;
      contMundos.innerHTML = "";

      document.body.classList.toggle("tema-nocturno", mundoActual().id === "insectos-y-aracnidos");
      document.body.classList.toggle("tema-prehistorico", mundoActual().id === "dinosaurios");
      document.body.classList.toggle("tema-oceano", mundoActual().id === "oceanos");

      window.DATOS_PROYECTO.mundos.forEach(function (m, idx) {
        const btn = document.createElement("button");
        btn.type = "button";
        const activo = idx === estado.mundoIndex;
        btn.className = "btn-mundo" + (activo ? " activo" : "");
        btn.setAttribute("aria-pressed", String(activo));
        const iconosMundo = { "insectos-y-aracnidos": "🕷️", "dinosaurios": "🦕", "oceanos": "🌊" };
        const icono = iconosMundo[m.id] || "🌴";
        btn.innerHTML = '<span aria-hidden="true">' + icono + "</span> " + m.nombre;

        btn.addEventListener("click", function () {
          estado.mundoIndex = idx;
          estado.filtroGrupo = "todos";
          estado.filtroRegion = "todas";
          estado.pasoHogarActual = 0;
          const tituloExplorar = document.getElementById("titulo-explorar");
          if (tituloExplorar) tituloExplorar.textContent = "Explora: " + m.nombre;
          aplicarZoomMapa(null);
          ultimoDatoCuriosoId = null;
          const tDato = document.getElementById("tarjeta-dato-curioso");
          if (tDato) tDato.hidden = true;
          renderizarSelectorMundos();
          if (estado.vista === "inicio") {
            cambiarVista("explorar");
          } else {
            renderizarVistaActual();
          }
        });

        contMundos.appendChild(btn);
      });
    }

    renderizarSelectorMundos();

    const btnMov = document.getElementById("btn-movimiento");
    if (btnMov) {
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        estado.sinAnimaciones = true;
        document.body.classList.add("sin-animaciones");
        btnMov.classList.add("activo");
        btnMov.setAttribute("aria-pressed", "true");
      }

      btnMov.addEventListener("click", function () {
        estado.sinAnimaciones = !estado.sinAnimaciones;
        document.body.classList.toggle("sin-animaciones", estado.sinAnimaciones);
        btnMov.classList.toggle("activo", estado.sinAnimaciones);
        btnMov.setAttribute("aria-pressed", String(estado.sinAnimaciones));
      });
    }

    document.querySelectorAll("[data-vista]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        cambiarVista(btn.dataset.vista);
      });
    });

    document.querySelectorAll(".region-mapa").forEach(function (reg) {
      function seleccionar() {
        estado.regionActivaMapa = reg.dataset.region;
        renderizarMapa();
        aplicarZoomMapa(reg.dataset.region);
      }
      reg.addEventListener("click", seleccionar);
      reg.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          seleccionar();
        }
      });
    });

    document.querySelectorAll("[data-region-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        estado.regionActivaMapa = btn.dataset.regionBtn;
        renderizarMapa();
      });
    });

    document.getElementById("btn-volver-catalogo").addEventListener("click", function () {
      cambiarVista("animales");
    });

    const enlaceHome = document.getElementById("enlace-home");
    if (enlaceHome) {
      enlaceHome.addEventListener("click", function (e) {
        e.preventDefault();
        if (typeof aplicarZoomMapa === "function") aplicarZoomMapa(null);
        /* init-inicio */ cambiarVista("inicio"); renderizarInicio();
      });
    }

    document.querySelectorAll("[data-juego]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        estado.juegoActivo = btn.dataset.juego;
        renderizarJuego();
      });
    });

    const btnResetZoom = document.getElementById("btn-reset-zoom");
    if (btnResetZoom) {
      btnResetZoom.addEventListener("click", function () {
        aplicarZoomMapa(null);
      });
    }

    cambiarVista("inicio");
  }

  async function arrancarAplicacion() {
    try {
      const respuesta = await fetch("data/proyecto.json");
      if (!respuesta.ok) throw new Error("No se pudo cargar data/proyecto.json");
      window.DATOS_PROYECTO = await respuesta.json();
      inicializar();
    } catch (error) {
      console.error("Error al iniciar La brújula de Liam:", error);
      const main = document.getElementById("contenido-principal");
      if (main) {
        main.innerHTML =
          '<section class="tarjeta-superficie tarjeta-info">' +
            "<h1>No se han podido cargar los datos</h1>" +
            "<p>Abre la web con Live Server o Cloudflare Pages y comprueba que existe <code>data/proyecto.json</code>.</p>" +
          "</section>";
      }
    }
  }

  document.addEventListener("DOMContentLoaded", arrancarAplicacion);
})();