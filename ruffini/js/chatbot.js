/*
 * chatbot.js — Ayuda conversacional sencilla, sin servidor ni conexión.
 * Lee las preguntas de CONFIG.chat, así que cada paquete tiene su propio bot.
 */
(function () {
  "use strict";

  var conf = window.CONFIG || {};
  var datos = conf.chat || {};
  var preguntas = datos.preguntas || [];
  var saludo = datos.saludo || "Preg\u00fantame lo que necesites sobre esta unidad.";
  var boton, panel, historial, entrada, form;

  function limpiar(texto) {
    return String(texto || "").toLowerCase()
      .replace(/[\u00e0\u00e1\u00e4\u00e2]/g, "a")
      .replace(/[\u00e8\u00e9\u00eb\u00ea]/g, "e")
      .replace(/[\u00ec\u00ed\u00ef\u00ee]/g, "i")
      .replace(/[\u00f2\u00f3\u00f6\u00f4]/g, "o")
      .replace(/[\u00f9\u00fa\u00fc\u00fb]/g, "u")
      .replace(/[\u00f1]/g, "n")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapar(texto) {
    return String(texto).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function responder(texto) {
    var q = limpiar(texto);
    var i, j, clave, claves;

    for (i = 0; i < preguntas.length; i++) {
      var nombre = limpiar(preguntas[i].pregunta);
      var esPista = nombre.indexOf("pista") >= 0 || nombre.indexOf("ayuda") >= 0;
      if (esPista && (q.indexOf("pista") >= 0 || q.indexOf("ayuda") >= 0 ||
          q.indexOf("no entiendo") >= 0 || q.indexOf("no se") >= 0)) {
        return preguntas[i].respuesta;
      }
    }

    for (i = 0; i < preguntas.length; i++) {
      claves = preguntas[i].claves || [];
      for (j = 0; j < claves.length; j++) {
        clave = limpiar(claves[j]);
        if (clave && q.indexOf(clave) >= 0) return preguntas[i].respuesta;
      }
    }

    var sugeridas = [];
    for (i = 0; i < preguntas.length && sugeridas.length < 3; i++) {
      sugeridas.push(preguntas[i].pregunta);
    }
    return "No encontr\u00e9 esa pregunta. Prueba con: " + sugeridas.join(" · ") + ".";
  }

  function añadir(quien, texto, esHtml) {
    var mensaje = document.createElement("div");
    mensaje.className = "chat-mensaje " + (quien === "yo" ? "yo" : "bot");
    mensaje.innerHTML = "<strong>" + (quien === "yo" ? "T\u00fa" : "Ayuda") + ":</strong> " +
      (esHtml ? texto : escapar(texto));
    historial.appendChild(mensaje);
    while (historial.childNodes.length > 12) {
      historial.removeChild(historial.firstChild);
    }
    historial.scrollTop = historial.scrollHeight;
  }

  function enviar(texto) {
    var pregunta = String(texto || "").trim();
    if (!pregunta) return;
    añadir("yo", pregunta, false);
    añadir("bot", responder(pregunta), true);
  }

  function dibujarSugerencias() {
    var caja = document.getElementById("chatSugerencias");
    var html = "";
    var i;
    for (i = 0; i < preguntas.length && i < 4; i++) {
      html += '<button type="button" class="chat-chip" data-i="' + i + '">' +
        escapar(preguntas[i].pregunta) + "</button>";
    }
    caja.innerHTML = html;
    var chips = caja.getElementsByTagName("button");
    for (i = 0; i < chips.length; i++) {
      chips[i].onclick = function () {
        var indice = parseInt(this.getAttribute("data-i"), 10);
        if (preguntas[indice]) enviar(preguntas[indice].pregunta);
      };
    }
  }

  function alternar() {
    var abierto = panel.hidden;
    panel.hidden = !abierto;
    boton.setAttribute("aria-expanded", abierto ? "true" : "false");
    boton.textContent = abierto ? "Cerrar preguntas" : "Pregúntame";
    if (abierto) {
      if (!historial.childNodes.length) añadir("bot", saludo, true);
      entrada.focus();
    }
  }

  function crear() {
    if (document.getElementById("chatBoton")) return;

    boton = document.createElement("button");
    boton.id = "chatBoton";
    boton.type = "button";
    boton.className = "chat-boton";
    boton.textContent = "Pregúntame";
    boton.setAttribute("aria-expanded", "false");
    boton.setAttribute("aria-controls", "chatPanel");
    document.body.appendChild(boton);

    panel = document.createElement("section");
    panel.id = "chatPanel";
    panel.className = "chat-panel";
    panel.hidden = true;
    panel.setAttribute("aria-label", "Preguntas sobre " + (conf.nombre || "esta unidad"));
    panel.innerHTML =
      '<div class="chat-cabecera">' +
        "<h2>Pregúntame</h2>" +
        '<button type="button" id="chatCerrar" class="chat-cerrar" aria-label="Cerrar preguntas">Cerrar</button>' +
      "</div>" +
      '<div class="chat-historial" id="chatHistorial" role="log" aria-live="polite"></div>' +
      '<div class="chat-sugerencias" id="chatSugerencias"></div>' +
      '<form class="chat-formulario" id="chatFormulario">' +
        '<input id="chatEntrada" type="text" autocomplete="off" maxlength="160" ' +
          'aria-label="Escribe tu pregunta" placeholder="Escribe tu pregunta">' +
        '<button type="submit" class="chat-enviar">Enviar</button>' +
      "</form>";
    document.body.appendChild(panel);

    historial = document.getElementById("chatHistorial");
    entrada = document.getElementById("chatEntrada");
    form = document.getElementById("chatFormulario");

    boton.onclick = alternar;
    document.getElementById("chatCerrar").onclick = alternar;
    form.onsubmit = function (evento) {
      if (evento && evento.preventDefault) evento.preventDefault();
      enviar(entrada.value);
      entrada.value = "";
      entrada.focus();
    };
    document.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape" && !panel.hidden) alternar();
    });

    dibujarSugerencias();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", crear);
  } else {
    crear();
  }
})();
