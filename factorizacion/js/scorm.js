/*
 * scorm.js — Envoltorio mínimo de SCORM 1.2 con modo autónomo (localStorage).
 * Funciona dentro de un LMS (Moodle, Canvas, Blackboard, ... ) y abriendo
 * los archivos directamente en el navegador.
 */
window.SCORM = (function () {
  "use strict";

  var api = null;
  var inicializado = false;
  var modo = "local";

  /* La plantilla genera js/config.js antes de este archivo. */
  var conf = window.CONFIG || {};
  var PREFIJO = conf.prefijo || "recurso_SCO_";
  var OBJETIVO = conf.objetivo || "recurso";

  function buscarAPI() {
    var win = window;
    var contador = 0;
    while (win && contador < 12) {
      try {
        if (win.API && typeof win.API.LMSInitialize === "function") return win.API;
        if (win.API_1484_11 && typeof win.API_1484_11.Initialize === "function") return null;
      } catch (e) { /* acceso entre marcos bloqueado */ }
      try {
        if (win.parent && win.parent !== win) { win = win.parent; contador++; continue; }
      } catch (e) { /* ignorar */ }
      break;
    }
    try {
      if (window.opener && window.opener !== window) {
        var apiOpener = window.opener.SCORM && window.opener.SCORM.api;
        if (apiOpener) return apiOpener;
      }
    } catch (e) { /* ignorar */ }
    return null;
  }

  api = buscarAPI();
  if (api) modo = "lms";

  function obtener(clave) {
    if (api && inicializado) {
      try {
        var valor = api.LMSGetValue(clave);
        if (valor !== "" && valor !== null && typeof valor !== "undefined") return valor;
      } catch (e) { /* el LMS no soporta ese elemento */ }
    }
    try { return window.localStorage.getItem(PREFIJO + clave) || ""; } catch (e) { return ""; }
  }

  function asignar(clave, valor) {
    try { window.localStorage.setItem(PREFIJO + clave, String(valor)); } catch (e) { /* almacenamiento no disponible */ }
    if (api && inicializado) {
      try { api.LMSSetValue(clave, String(valor)); } catch (e) { /* elemento no soportado */ }
    }
  }

  function iniciar() {
    if (api && !inicializado) {
      try {
        api.LMSInitialize("");
        inicializado = true;
        var estado = api.LMSGetValue("cmi.core.lesson_status");
        if (!estado) asignar("cmi.core.lesson_status", "incomplete");
      } catch (e) {
        inicializado = false;
        modo = "local";
      }
    }
    return modo;
  }

  function confirmar() {
    if (api && inicializado) {
      try { api.LMSCommit(""); } catch (e) { /* ignorar */ }
    }
  }

  function terminar() {
    confirmar();
    if (api && inicializado) {
      try { api.LMSFinish(""); } catch (e) { /* ignorar */ }
      inicializado = false;
    }
  }

  function contarInteracciones() {
    var n = 0;
    if (api && inicializado) {
      try { n = parseInt(api.LMSGetValue("cmi.interactions._count"), 10) || 0; } catch (e) { n = 0; }
    }
    if (!n) {
      var guardado = parseInt(obtener("_numInteracciones"), 10) || 0;
      n = guardado;
    }
    return n;
  }

  /*
   * opciones: { id, tipo, respuesta, correcta, resultado, peso, objetivo }
   */
  function registrarInteraccion(opciones) {
    iniciar();
    var n = contarInteracciones();
    var prefijo = "cmi.interactions." + n + ".";
    asignar(prefijo + "id", opciones.id || ("interaccion_" + (n + 1)));
    asignar(prefijo + "type", opciones.tipo || "fill-in");
    asignar(prefijo + "objectives.0.id", opciones.objetivo || OBJETIVO);
    asignar(prefijo + "student_response", opciones.respuesta === undefined ? "" : String(opciones.respuesta));
    asignar(prefijo + "correct_responses.0.pattern", opciones.correcta === undefined ? "" : String(opciones.correcta));
    asignar(prefijo + "weighting", opciones.peso === undefined ? "1" : String(opciones.peso));
    asignar(prefijo + "time", "00:00:00");
    asignar(prefijo + "result", opciones.resultado === "correct" ? "correct" : "incorrect");
    asignar("_numInteracciones", n + 1);
    confirmar();
  }

  /* Guarda el avance del SCO (objeto pequeño, < 4096 caracteres). */
  function guardarAvance(objeto) {
    iniciar();
    var texto = JSON.stringify(objeto);
    asignar("cmi.suspend_data", texto.substring(0, 3500));
    asignar("_avance", texto);
    confirmar();
  }

  function leerAvance() {
    var texto = obtener("cmi.suspend_data") || obtener("_avance");
    if (!texto) return null;
    try { return JSON.parse(texto); } catch (e) { return null; }
  }

  /* aciertos y total son números; umbral en porcentaje. */
  function calificar(aciertos, total, umbral) {
    iniciar();
    var porcentaje = total > 0 ? Math.round((aciertos / total) * 100) : 0;
    asignar("cmi.core.score.raw", porcentaje);
    asignar("cmi.core.score.max", 100);
    asignar("cmi.core.score.min", 0);
    asignar("cmi.objectives.0.id", OBJETIVO);
    asignar("cmi.objectives.0.score.raw", porcentaje);
    asignar("cmi.core.lesson_status", porcentaje >= umbral ? "passed" : "failed");
    confirmar();
    return porcentaje;
  }

  function marcarIncompleto() {
    iniciar();
    asignar("cmi.core.lesson_status", "incomplete");
    confirmar();
  }

  function marcarCompletado() {
    iniciar();
    asignar("cmi.core.lesson_status", "completed");
    confirmar();
  }

  function modoGuardado() { return modo; }

  /* Botón fijo de regreso: en el curso unificado y en la portada local
     apunta a la portada principal; en un paquete suelto, a su inicio. */
  (function () {
    var enlace = document.querySelector(".volver-portada");
    if (!enlace) return;
    var suelto = /\/(?:paquete_[^/]+|recurso_[^/]+)\//.test(location.pathname) &&
      !/paquete_polinomios_completo/.test(location.pathname);
    if (suelto) enlace.href = "index.html";
  })();

  return {
    api: api,
    iniciar: iniciar,
    confirmar: confirmar,
    terminar: terminar,
    obtener: obtener,
    asignar: asignar,
    registrarInteraccion: registrarInteraccion,
    guardarAvance: guardarAvance,
    leerAvance: leerAvance,
    calificar: calificar,
    marcarIncompleto: marcarIncompleto,
    marcarCompletado: marcarCompletado,
    modoGuardado: modoGuardado
  };
})();
