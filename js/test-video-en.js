/* Test "Is your business ready for video?" (chopadoo.com/en/video-readiness-test/)
   Versión inglesa de test-video.js, con la misma lógica.
   Todo ocurre en el navegador: no se guarda ni se envía nada. Sin librerías. */
(function () {
  "use strict";

  var WA = "https://wa.me/34652340014?text=";
  var BLOQUES = [
    { nombre: "what you say", preguntas: [1, 2, 3], consejo: "Start with the ten questions your customers ask. Each one is a video." },
    { nombre: "filming", preguntas: [4, 5, 6], consejo: "Light in front of you, no noise and the phone at eye level." },
    { nombre: "consistency", preguntas: [7, 8, 9], consejo: "What gets stuck is the editing. You can learn it or you can hand it off." },
    { nombre: "your brand and your home base", preguntas: [10, 11, 12], consejo: "Fix your home base first. Without a clear website or profile, the video has nowhere to send anyone." }
  ];
  var TRAMOS = [
    { desde: 0, hasta: 8, nombre: "Before you film", texto: "You are missing the basics: what to say and where to film. It is the easiest thing to fix." },
    { desde: 9, hasta: 16, nombre: "You film, but it stalls", texto: "You know what to say. What fails is what comes after: editing and posting." },
    { desde: 17, hasta: 24, nombre: "Ready to roll", texto: "You have a message, material and consistency. Now look after your brand and ask for more." }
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
      caja.appendChild(el("h4", { texto: "If you would rather learn it yourself" }));
      caja.appendChild(el("p", { texto: "The course opens very soon. If you want us to tell you when it opens, message us." }));
      caja.appendChild(botonWA("Tell me when it opens", "Hi, I would like to be told when the ChopaDoo course opens."));
    } else if (pref === "hecho") {
      caja.appendChild(el("h4", { texto: "If you would rather have it done for you" }));
      var ul = el("ul", { "class": "test__enlaces" });
      ul.appendChild(el("li", null, [enlace("Reel editing for small businesses", "/en/reel-editing/"), ": you film on your phone and we edit."]));
      ul.appendChild(el("li", null, [enlace("Websites for small businesses", "/en/websites-for-small-businesses/"), ": see it first, with a free mockup before you pay."]));
      caja.appendChild(ul);
    }
    if (local === "si") {
      caja.appendChild(el("h4", { texto: "Since you have a premises" }));
      caja.appendChild(el("p", null, ["The Express website includes a map, opening hours and directions, so anyone who sees you on video knows where you are. See ", enlace("websites for small businesses", "/en/websites-for-small-businesses/"), "."]));
    }
    return caja;
  }

  function siguientePaso(tramo) {
    var caja = el("div");
    caja.appendChild(el("h4", { texto: "Your next step" }));
    if (tramo.desde === 0) {
      var ul0 = el("ul", { "class": "test__enlaces" });
      ul0.appendChild(el("li", null, ["Read the free guide ", enlace("how to make reels with AI for your business", "/en/guides/make-reels-with-ai/"), "."]));
      ul0.appendChild(el("li", null, ["Take the free page ", enlace("10 reels your business can film this week", "/en/free/ten-reels/"), "."]));
      caja.appendChild(ul0);
    } else if (tramo.desde === 9) {
      var ul1 = el("ul", { "class": "test__enlaces" });
      ul1.appendChild(el("li", null, ["If editing is what holds you back, send us a video: your first one is a trial. You will find it at ", enlace("reel editing for small businesses", "/en/reel-editing/"), "."]));
      ul1.appendChild(el("li", null, ["If your home base online is not ready, ask for a free mockup of your website at ", enlace("websites for small businesses", "/en/websites-for-small-businesses/"), "."]));
      caja.appendChild(ul1);
    } else {
      caja.appendChild(el("p", null, ["You can move to the monthly reel plan or a custom promo piece. Both are at ", enlace("reel editing for small businesses", "/en/reel-editing/"), "."]));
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
        ? "1 question is still unanswered: number " + r.faltan[0] + "."
        : r.faltan.length + " questions are still unanswered. The first is number " + r.faltan[0] + ".";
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

    salida.appendChild(el("p", { "class": "test__nota", texto: "Your result" }));
    salida.appendChild(el("h3", { texto: tramo.nombre + ": " + r.total + " out of 24" }));
    salida.appendChild(el("p", { texto: tramo.texto }));

    var barras = el("ul", { "class": "test__barras" });
    BLOQUES.forEach(function (b, k) {
      var etiqueta = el("span", { texto: "Block " + (k + 1) + ": " + b.nombre });
      var cifra = el("span", { texto: r.sumas[k] + " out of 6" });
      var prog = el("progress", { max: "6", value: String(r.sumas[k]), "aria-label": "Block " + (k + 1) + ", " + b.nombre });
      prog.textContent = r.sumas[k] + " out of 6";
      barras.appendChild(el("li", null, [etiqueta, cifra, prog]));
    });
    salida.appendChild(barras);

    salida.appendChild(el("h4", { texto: "Your weakest area" }));
    if (todoLleno) {
      salida.appendChild(el("p", { texto: "No block is weak: all four come out complete." }));
    } else {
      salida.appendChild(el("p", { texto: "Block " + (peor + 1) + ", " + BLOQUES[peor].nombre + ". " + BLOQUES[peor].consejo }));
    }

    salida.appendChild(siguientePaso(tramo));
    salida.appendChild(cierre(tramo));

    var flojo = todoLleno ? "none, all four blocks come out complete" : BLOQUES[peor].nombre;
    var mensaje = "Hi, I took the video test. I got \"" + tramo.nombre + "\" and my weakest area is " + flojo + ".";
    salida.appendChild(el("h4", { texto: "If you want to talk it over with us" }));
    salida.appendChild(el("p", { texto: "A pre-written message opens. You send it, if you want to." }));
    salida.appendChild(botonWA("Tell us your result on WhatsApp", mensaje));

    var otra = el("button", { type: "button", "class": "boton suave", id: "test-otra" });
    otra.textContent = "Retake the test";
    otra.addEventListener("click", reiniciar);
    salida.appendChild(el("p", null, [otra]));

    salida.appendChild(el("p", { "class": "test__nota", texto: "It is guidance, not a diagnosis." }));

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
