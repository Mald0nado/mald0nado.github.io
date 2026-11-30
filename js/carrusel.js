/*
 * carrusel.js — Stacked Card Carousel, sin dependencias.
 * Las tarjetas se colocan a la vista a la derecha del todo y asoman
 * alternadamente a la izquierda y a la derecha de la frontal. La de delante
 * sale hacia la izquierda y la siguiente entra desde la derecha, en bucle.
 * Pausa al interactuar y respeta prefers-reduced-motion.
 */
(function () {
  "use strict";

  var pista = document.getElementById("carruselPista");
  if (!pista) return;

  var tarjetas = Array.prototype.slice.call(pista.children);
  var total = tarjetas.length;
  if (!total) return;

  var puntos = document.getElementById("carruselPuntos");
  var progreso = document.getElementById("carruselProgreso");
  var contenedor = document.querySelector(".carrusel");
  var INTERVALO = 3600;
  var SALIDA = 620;

  var actual = 0;
  var ocupado = false;
  var temporizador;
  var pausaInteraccion = false;
  var pausaPagina = false;

  function suave() {
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function posDe(i) {
    return (i - actual + total) % total;
  }

  function aplicar(tarjeta, pos, sinTransicion) {
    var ancho = tarjeta.offsetWidth || 360;
    var aLaIzquierda = pos % 2 === 1;
    var nivel = Math.ceil(pos / 2);
    var magnitud = nivel * ancho * 0.17;
    var espacio = aLaIzquierda
      ? tarjeta.offsetLeft
      : pista.clientWidth - tarjeta.offsetLeft - ancho;
    var limite = Math.max(0, espacio - 8);
    var dx = aLaIzquierda ? -Math.min(magnitud, limite) : Math.min(magnitud, limite);
    var dy = -nivel * ancho * 0.045;
    var giro = (aLaIzquierda ? -1 : 1) * nivel * 1.8;
    var escala = 1 - pos * 0.04;
    if (sinTransicion) tarjeta.style.transition = "none";

    tarjeta.style.transform = "translateX(" + dx + "px) translateY(" +
      dy + "px) rotate(" + giro + "deg) scale(" + escala + ")";
    tarjeta.style.opacity = pos === 0 ? "1" : (1 - pos * 0.09).toFixed(2);
    tarjeta.style.zIndex = String(total - pos);
    tarjeta.classList.toggle("es-frontal", pos === 0);
    if (pos > 0) tarjeta.setAttribute("data-lado", aLaIzquierda ? "izq" : "der");
    else tarjeta.removeAttribute("data-lado");
    /* Cualquier tarjeta visible lleva a su unidad, incluso las apiladas. */
    tarjeta.style.pointerEvents = "auto";
    tarjeta.tabIndex = 0;
    tarjeta.setAttribute("aria-hidden", "false");

    if (sinTransicion) {
      void tarjeta.offsetWidth;
      tarjeta.style.transition = "";
    }
  }

  function pintarPuntos() {
    var i;
    for (i = 0; i < puntos.children.length; i++) {
      puntos.children[i].classList.toggle("activo", i === actual);
      puntos.children[i].setAttribute("aria-current", i === actual ? "true" : "false");
    }
  }

  function pintarTodo(sinTransicion) {
    var i;
    for (i = 0; i < total; i++) aplicar(tarjetas[i], posDe(i), sinTransicion);
    pintarPuntos();
  }

  function reiniciarBarra() {
    progreso.classList.remove("activo");
    void progreso.offsetWidth;
    progreso.classList.add("activo");
    progreso.classList.toggle("pausado", estaPausado());
  }

  function detener() {
    if (temporizador) window.clearInterval(temporizador);
    temporizador = null;
  }

  function estaPausado() {
    return pausaInteraccion || pausaPagina;
  }

  function iniciar() {
    detener();
    if (estaPausado() || !suave()) return;
    reiniciarBarra();
    temporizador = window.setInterval(function () { mover(1); }, INTERVALO);
  }

  function actualizarPausa() {
    progreso.classList.toggle("pausado", estaPausado());
    if (estaPausado()) detener();
    else iniciar();
  }

  function mover(delta) {
    if (ocupado || !suave()) return;
    ocupado = true;

    var saliente = tarjetas[actual];
    var ancho = saliente.offsetWidth || 360;
    var lado = delta > 0 ? -(ancho * 2.8) : ancho * 1.45;
    saliente.style.transform = "translateX(" + lado + "px) translateY(-6%) rotate(" +
      (delta > 0 ? -10 : 10) + "deg) scale(.86)";
    saliente.style.opacity = "0";
    saliente.style.zIndex = String(total + 5);
    saliente.style.pointerEvents = "none";
    saliente.tabIndex = -1;

    actual = (actual + delta + total) % total;

    var i;
    for (i = 0; i < total; i++) {
      if (tarjetas[i] !== saliente) aplicar(tarjetas[i], posDe(i), false);
    }
    pintarPuntos();
    reiniciarBarra();

    window.setTimeout(function () {
      aplicar(saliente, posDe(saliente), true);
      ocupado = false;
    }, SALIDA);
  }

  for (var j = 0; j < total; j++) {
    var punto = document.createElement("button");
    punto.type = "button";
    punto.className = "carrusel-punto";
    punto.setAttribute("aria-label", "Ir a la opción " + (j + 1));
    punto.onclick = (function (valor) {
      return function () {
        if (ocupado) return;
        actual = valor;
        pintarTodo(false);
        reiniciarBarra();
        if (!estaPausado()) iniciar();
      };
    })(j);
    puntos.appendChild(punto);
  }

  contenedor.addEventListener("mouseenter", function () {
    pausaInteraccion = true;
    actualizarPausa();
  });
  contenedor.addEventListener("mouseleave", function () {
    pausaInteraccion = false;
    actualizarPausa();
  });
  contenedor.addEventListener("focusin", function () {
    pausaInteraccion = true;
    actualizarPausa();
  });
  contenedor.addEventListener("focusout", function () {
    pausaInteraccion = false;
    actualizarPausa();
  });
  document.addEventListener("visibilitychange", function () {
    pausaPagina = document.hidden;
    actualizarPausa();
  });

  pista.addEventListener("keydown", function (evento) {
    if (evento.key === "ArrowLeft") {
      evento.preventDefault();
      mover(1);
    } else if (evento.key === "ArrowRight") {
      evento.preventDefault();
      mover(-1);
    }
  });

  if (contenedor.matches(":hover") || contenedor.contains(document.activeElement)) {
    pausaInteraccion = true;
  }

  pintarTodo(true);

  if (!suave()) {
    progreso.hidden = true;
  } else {
    iniciar();
  }
})();
