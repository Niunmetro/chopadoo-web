/* Test «¿Está tu negocio listo para el vídeo?» (chopadoo.com/test-video-para-negocios/)
   Todo ocurre en el navegador: no se guarda ni se envía nada. Sin librerías. */
(function () {
  "use strict";

  var WA = "https://wa.me/34652340014?text=";
  var BLOQUES = [
    { nombre: "qué cuentas", preguntas: [1, 2, 3], consejo: "Empieza por las diez preguntas de tus clientes. Cada una es un vídeo." },
    { nombre: "grabar", preguntas: [4, 5, 6], consejo: "Luz de frente, sin ruido y el móvil a la altura de los ojos." },
    { nombre: "constancia", preguntas: [7, 8, 9], consejo: "Lo que se atasca es la edición. Se puede aprender o se puede encargar." },
    { nombre: "tu marca y tu casa", preguntas: [10, 11, 12], consejo: "Arregla primero la casa. Sin una web o un perfil claros, el vídeo no tiene adónde mandar a nadie." }
  ];
  var TRAMOS = [
    { desde: 0, hasta: 8, nombre: "Antes de grabar", texto: "Te falta la base: qué contar y dónde grabar. Es lo más fácil de arreglar." },
    { desde: 9, hasta: 16, nombre: "Grabas, pero se atasca", texto: "Tienes qué contar. Lo que falla es lo de después: editar y publicar." },
    { desde: 17, hasta: 24, nombre: "Listo para rodar", texto: "Tienes mensaje, material y constancia. Te toca cuidar la marca y pedir más." }
  ];

  var raiz = document.getElementById("test");
  var boton = document.getElementById("test-ver");
  var salida = document.getElementById("resultado");
  if (!raiz || !boton || !salida) return;

  /* ---------- utilidades ---------- */
  function el(tag, props, hijos) {
    var n = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (k) {
        if (k === "texto") n.textContent = props[k];
        else n.setAttribute(k, props[k]);
      });
    }
    (hijos || []).forEach(function (h) {
      n.appendChild(typeof h === "string" ? document.createTextNode(h) : h);
    });
    return n;
  }
  function enlace(texto, href, extra) {
    var p = { href: href };
    if (extra) Object.keys(extra).forEach(function (k) { p[k] = extra[k]; });
    var a = el("a", p);
    a.textContent = texto;
    return a;
  }
  function botonWA(texto, mensaje) {
    return enlace(texto, WA + encodeURIComponent(mensaje), { "class": "boton", target: "_blank", rel: "noopener" });
  }
  function valor(n) {
    var marcado = raiz.querySelector('input[name="q' + n + '"]:checked');
    return marcado ? marcado.value : null;
  }
  function tramoDe(total) {
    for (var i = 0; i < TRAMOS.length; i++) {
      if (total >= TRAMOS[i].desde && total <= TRAMOS[i].hasta) return TRAMOS[i];
    }
    return TRAMOS[0];
  }

  /* ---------- cálculo ---------- */
  function calcular() {
    var faltan = [];
    var sumas = BLOQUES.map(function (b) {
      return b.preguntas.reduce(function (acc, n) {
        var v = valor(n);
        if (v === null) { faltan.push(n); return acc; }
        return acc + parseInt(v, 10);
      }, 0);
    });
    return { faltan: faltan, sumas: sumas, total: sumas.reduce(function (a, b) { return a + b; }, 0) };
  }

  function marcarFaltas(faltan) {
    var fs = raiz.querySelectorAll("fieldset.pregunta");
    for (var i = 0; i < fs.length; i++) {
      var n = parseInt(fs[i].getAttribute("data-q"), 10);
      fs[i].classList.toggle("falta", faltan.indexOf(n) !== -1);
    }
  }

  /* ---------- final según las preguntas 13 y 14 ---------- */
  function cierre(tramo) {
    var caja = el("div");
    var pref = valor(13);
    var local = valor(14);

    if (pref === "aprender") {
      caja.appendChild(el("h4", { texto: "Si prefieres aprenderlo tú" }));
      caja.appendChild(el("p", { texto: "El curso abre muy pronto. Si quieres que te avisemos cuando abra, escríbenos." }));
      caja.appendChild(botonWA("Avísame cuando abra", "Hola, quiero que me avisen cuando abra el curso de ChopaDoo."));
    } else if (pref === "hecho") {
      caja.appendChild(el("h4", { texto: "Si prefieres que te lo den hecho" }));
      var ul = el("ul", { "class": "test__enlaces" });
      ul.appendChild(el("li", null, [enlace("Edición de reels por encargo", "/edicion-de-reels/"), ": tú grabas con el móvil y nosotros editamos."]));
      ul.appendChild(el("li", null, [enlace("Páginas web para negocios", "/paginas-web-para-negocios/"), ": con la maqueta gratis antes de pagar."]));
      caja.appendChild(ul);
    }
    if (local === "si") {
      caja.appendChild(el("h4", { texto: "Como tienes local" }));
      caja.appendChild(el("p", null, ["La web Express lleva mapa, horario y cómo llegar, para que quien te vea en vídeo sepa dónde estás. Mira las ", enlace("páginas web para negocios", "/paginas-web-para-negocios/"), "."]));
    }
    return caja;
  }

  function siguientePaso(tramo) {
    var caja = el("div");
    caja.appendChild(el("h4", { texto: "Tu siguiente paso" }));
    if (tramo.desde === 0) {
      var ul0 = el("ul", { "class": "test__enlaces" });
      ul0.appendChild(el("li", null, ["Lee la guía gratis ", enlace("cómo hacer reels con IA para tu negocio", "/guias/hacer-reels-con-ia/"), "."]));
      ul0.appendChild(el("li", null, ["Coge el regalo ", enlace("diez reels que tu negocio puede grabar esta semana", "/regalo/diez-reels/"), "."]));
      caja.appendChild(ul0);
    } else if (tramo.desde === 9) {
      var ul1 = el("ul", { "class": "test__enlaces" });
      ul1.appendChild(el("li", null, ["Si lo que te frena es editar, mándanos un vídeo: la primera pieza va a prueba. Lo tienes en ", enlace("edición de reels por encargo", "/edicion-de-reels/"), "."]));
      ul1.appendChild(el("li", null, ["Si tu casa en internet no está lista, pide la maqueta gratis de tu web en ", enlace("páginas web para negocios", "/paginas-web-para-negocios/"), "."]));
      caja.appendChild(ul1);
    } else {
      caja.appendChild(el("p", null, ["Puedes pasar a la cuota de reels o a una pieza promocional a medida. Los dos están en ", enlace("edición de reels por encargo", "/edicion-de-reels/"), "."]));
    }
    return caja;
  }

  /* ---------- pintar resultado ---------- */
  function mostrar() {
    var r = calcular();
    marcarFaltas(r.faltan);
    salida.textContent = "";

    if (r.faltan.length) {
      var msg = r.faltan.length === 1
        ? "Te falta 1 pregunta por contestar: la " + r.faltan[0] + "."
        : "Te faltan " + r.faltan.length + " preguntas por contestar. La primera es la " + r.faltan[0] + ".";
      salida.appendChild(el("p", { "class": "test__aviso", texto: msg }));
      var primera = raiz.querySelector('fieldset[data-q="' + r.faltan[0] + '"] input');
      if (primera) primera.focus();
      return;
    }

    var tramo = tramoDe(r.total);

    /* bloque más flojo: el de menos puntos; si empatan, el primero */
    var peor = 0;
    for (var i = 1; i < r.sumas.length; i++) if (r.sumas[i] < r.sumas[peor]) peor = i;
    var todoLleno = r.sumas.every(function (s) { return s === 6; });

    salida.appendChild(el("p", { "class": "test__nota", texto: "Tu resultado" }));
    salida.appendChild(el("h3", { texto: tramo.nombre + ": " + r.total + " de 24" }));
    salida.appendChild(el("p", { texto: tramo.texto }));

    var barras = el("ul", { "class": "test__barras" });
    BLOQUES.forEach(function (b, k) {
      var etiqueta = el("span", { texto: "Bloque " + (k + 1) + ": " + b.nombre });
      var cifra = el("span", { texto: r.sumas[k] + " de 6" });
      var prog = el("progress", { max: "6", value: String(r.sumas[k]), "aria-label": "Bloque " + (k + 1) + ", " + b.nombre });
      prog.textContent = r.sumas[k] + " de 6";
      barras.appendChild(el("li", null, [etiqueta, cifra, prog]));
    });
    salida.appendChild(barras);

    salida.appendChild(el("h4", { texto: "Lo más flojo" }));
    if (todoLleno) {
      salida.appendChild(el("p", { texto: "Ningún bloque flojea: los cuatro salen completos." }));
    } else {
      salida.appendChild(el("p", { texto: "Bloque " + (peor + 1) + ", " + BLOQUES[peor].nombre + ". " + BLOQUES[peor].consejo }));
    }

    salida.appendChild(siguientePaso(tramo));
    salida.appendChild(cierre(tramo));

    var flojo = todoLleno ? "ninguno, los cuatro bloques salen completos" : BLOQUES[peor].nombre;
    var mensaje = "Hola, he hecho el test de vídeo. Me sale " + tramo.nombre + " y lo más flojo es " + flojo + ".";
    salida.appendChild(el("h4", { texto: "Si quieres comentarlo con nosotros" }));
    salida.appendChild(el("p", { texto: "Se abre un mensaje ya escrito. Lo mandas tú, si quieres." }));
    salida.appendChild(botonWA("Cuéntanos tu resultado por WhatsApp", mensaje));

    var otra = el("button", { type: "button", "class": "boton suave", id: "test-otra" });
    otra.textContent = "Repetir el test";
    otra.addEventListener("click", reiniciar);
    salida.appendChild(el("p", null, [otra]));

    salida.appendChild(el("p", { "class": "test__nota", texto: "Es una orientación, no un diagnóstico." }));

    if (salida.scrollIntoView) salida.scrollIntoView({ block: "nearest" });
  }

  function reiniciar() {
    var radios = raiz.querySelectorAll('input[type="radio"]');
    for (var i = 0; i < radios.length; i++) radios[i].checked = false;
    marcarFaltas([]);
    salida.textContent = "";
    var primera = raiz.querySelector("input[type=radio]");
    if (primera) primera.focus();
  }

  boton.hidden = false;
  boton.addEventListener("click", mostrar);
})();
