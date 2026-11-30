/*
 * leccion.js — Motor de interfaz compartido por los tres niveles.
 * No contiene matemáticas: solo presenta los ejercicios que devuelve Motor.generar.
 *
 * Contrato de cada ejercicio:
 * {
 *   tipo: "Etiqueta corta",
 *   enunciado: "HTML con la cuenta (usa <sup> para los exponentes)",
 *   campos: [{ id: "c0", etiqueta: "Coeficiente de x²" }, ...],
 *   respuesta: ["2", "-3", ...],
 *   pista: "Pista concreta de una línea",
 *   explicacion: "Texto opcional que se muestra al acertar"
 * }
 */
(function () {
  "use strict";

  var conf = window.CONFIG || {};
  var nivel = parseInt(document.body.getAttribute("data-nivel"), 10) || 1;
  var cantidades = conf.cantidades || [3, 8, 10];
  var umbrales = conf.umbrales || [70, 75, 80];
  var total = cantidades[nivel - 1] || 3;
  var umbral = umbrales[nivel - 1] || 70;
  var CLAVE = (conf.prefijo || "recurso_") + "progreso";
  var $ = function (id) { return document.getElementById(id); };

  var serie = [];
  var i = 0;
  var aciertos = 0;
  var errores = 0;
  var racha = 0;
  var resuelto = false;

  SCORM.iniciar();
  $("estadoGuardado").textContent = SCORM.modoGuardado() === "lms"
    ? "Progreso guardado en el LMS" : "Progreso guardado en este navegador";

  function guardarProgreso(finalizado, porcentaje) {
    var datos = { visto: true, finalizado: finalizado, porcentaje: porcentaje };
    var general = {};
    try { general = JSON.parse(window.localStorage.getItem(CLAVE) || "{}"); }
    catch (e) { general = {}; }
    general["nivel" + nivel] = datos;
    try { window.localStorage.setItem(CLAVE, JSON.stringify(general)); }
    catch (e) { /* almacenamiento no disponible */ }
    SCORM.guardarAvance(datos);
  }

  function prepararSerie() {
    for (var k = 0; k < total; k++) {
      var ej = null;
      try { ej = window.Motor.generar(nivel, k); }
      catch (e) { ej = null; }
      if (!ej) {
        ej = {
          tipo: "Sin generador",
          enunciado: "<strong>Configura js/ejercicios.js</strong> para este nivel.",
          campos: [{ id: "c0", etiqueta: "Respuesta" }],
          respuesta: [""],
          pista: "Revisa la función Motor.generar."
        };
      }
      serie.push(ej);
    }
  }

  function prepararTextos() {
    var recordatorio = conf.recordatorio || [];
    var html = "";
    for (var r = 0; r < recordatorio.length; r++) {
      html += "<li>" + recordatorio[r] + "</li>";
    }
    $("listaRecordatorio").innerHTML = html;
    $("recordatorio").hidden = nivel !== 2 || recordatorio.length === 0;

    var ejemplo = $("ejemplo");
    if (nivel === 1 && conf.vistazo) {
      var pasos = conf.pasos || [];
      var htmlPasos = "";
      for (var p = 0; p < pasos.length; p++) {
        htmlPasos += '<li><span class="mini-numero">' + (p + 1) + "</span><span>" + pasos[p] + "</span></li>";
      }
      $("ejemploContenido").innerHTML =
        '<div class="formula">' + conf.vistazo + "</div>" +
        '<ol class="vistazo-pasos">' + htmlPasos + "</ol>";
      ejemplo.hidden = false;
    } else {
      ejemplo.hidden = true;
    }
    $("tituloZona").textContent = nivel === 1 ? "Aprende paso a paso"
      : (nivel === 2 ? "Práctica de refuerzo" : "Retos finales");
  }

  function mostrar() {
    var ej = serie[i];
    $("contador").textContent = (i + 1) + " / " + total;
    $("barra").style.width = Math.round((i / total) * 100) + "%";
    $("enunciado").innerHTML = '<span class="pill">' + (ej.tipo || "Ejercicio") + "</span><br>" + ej.enunciado;

    var htmlCampos = "";
    var campos = ej.campos || [];
    for (var c = 0; c < campos.length; c++) {
      htmlCampos += '<div class="fila-respuestas">' +
        '<label for="' + campos[c].id + '">' + campos[c].etiqueta + "</label>" +
        '<input class="campo" id="' + campos[c].id + '" type="text" inputmode="numeric" ' +
        'autocomplete="off" maxlength="12" aria-label="' + campos[c].etiqueta + '" placeholder="?">' +
        "</div>";
    }
    $("campos").innerHTML = htmlCampos;

    $("retro").className = "retro";
    $("retro").textContent = "";
    resuelto = false;
    $("comprobar").hidden = false;
    $("pista").hidden = false;
    $("siguiente").hidden = true;
    $("aciertos").textContent = aciertos;
    $("errores").textContent = errores;
    $("racha").textContent = racha;

    var primero = document.getElementById("c0");
    if (primero) primero.focus();
  }

  function registrar(esCorrecta, respuesta, correcta) {
    SCORM.registrarInteraccion({
      id: "n" + nivel + "_e" + (i + 1),
      tipo: "fill-in",
      respuesta: respuesta,
      correcta: correcta,
      resultado: esCorrecta ? "correct" : "incorrect",
      objetivo: (conf.objetivo || "recurso") + "_n" + nivel
    });
  }

  function comprobar() {
    if (resuelto) return;
    var ej = serie[i];
    var nodos = document.querySelectorAll("#campos input.campo");
    var esperados = ej.respuesta || [];
    var valores = [];

    var falta = false;
    for (var v = 0; v < nodos.length; v++) {
      var valor = String(nodos[v].value).trim();
      if (!valor) falta = true;
      valores.push(valor);
    }
    if (falta) {
      for (var f = 0; f < nodos.length; f++) {
        if (!String(nodos[f].value).trim()) nodos[f].className = "campo incorrecto";
      }
      errores++;
      racha = 0;
      registrar(false, "(vacío)", "");
      $("retro").className = "retro visible incorrecto";
      $("retro").innerHTML = "<strong>Escribe un número</strong> en cada casilla antes de continuar.";
      $("errores").textContent = errores;
      $("racha").textContent = racha;
      return;
    }

    var bien = nodos.length === esperados.length;
    for (var k = 0; k < nodos.length && bien; k++) {
      if (valores[k] !== String(esperados[k]).trim()) bien = false;
    }

    registrar(bien, valores.join(";"), esperados.join(";"));

    if (bien) {
      aciertos++;
      racha++;
      resuelto = true;
      $("retro").className = "retro visible correcto";
      $("retro").innerHTML = "<strong>Correcto.</strong> " + (ej.explicacion || "Buen trabajo.");
      $("comprobar").hidden = true;
      $("pista").hidden = true;
      $("siguiente").hidden = false;
    } else {
      errores++;
      racha = 0;
      $("retro").className = "retro visible incorrecto";
      $("retro").innerHTML = "<strong>Casi.</strong> Revisa la cuenta y vuelve a intentarlo.";
    }
    $("aciertos").textContent = aciertos;
    $("errores").textContent = errores;
    $("racha").textContent = racha;
  }

  function pista() {
    var ej = serie[i];
    $("retro").className = "retro visible pista";
    $("retro").innerHTML = "<strong>Pista:</strong> " + (ej.pista || "Mira el ejemplo de arriba.");
  }

  function finalizar() {
    var porcentaje = SCORM.calificar(aciertos, total, umbral);
    guardarProgreso(true, porcentaje);
    $("zona").hidden = true;
    $("final").hidden = false;
    $("notaFinal").textContent = porcentaje + "%";
    $("mensajeFinal").textContent = "Has acertado " + aciertos + " de " + total +
      ". Necesitas " + umbral + "% para aprobar este nivel.";
  }

  function siguiente() {
    if (i < total - 1) {
      i++;
      mostrar();
    } else {
      finalizar();
    }
  }

  $("comprobar").addEventListener("click", comprobar);
  $("pista").addEventListener("click", pista);
  $("siguiente").addEventListener("click", siguiente);

  guardarProgreso(false, 0);
  prepararTextos();
  prepararSerie();
  mostrar();
})();
