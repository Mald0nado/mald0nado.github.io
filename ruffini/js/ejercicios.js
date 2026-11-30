/*
 * Generador de la unidad "Regla de Ruffini".
 * Contrato: window.Motor.generar(nivel, indice).
 */
window.Motor = (function () {
  "use strict";

  function pseudo(nivel, indice, paso) {
    var x = (nivel * 83 + indice * 71 + paso * 43 + 11) % 997;
    return (x * 163 + 31) % 997;
  }

  function coeficiente(nivel, indice, paso, tope, soloPositivos) {
    var valor = 1 + (pseudo(nivel, indice, paso) % tope);
    if (soloPositivos || pseudo(nivel, indice, paso + 350) % 2 === 0) return valor;
    return -valor;
  }

  /* Término completo: coeficiente y potencia juntos, sin huecos internos. */
  function termino(c, exponente) {
    var valor = Math.abs(c);
    var cuerpo;
    if (exponente === 0) cuerpo = String(valor);
    else if (exponente === 1) cuerpo = (valor === 1 ? "" : String(valor)) + "x";
    else cuerpo = (valor === 1 ? "" : String(valor)) + "x<sup>" + exponente + "</sup>";
    return (c < 0 ? "−" : "") + cuerpo;
  }

  function polinomio(coeficientes) {
    var partes = [];
    for (var i = 0; i < coeficientes.length; i++) {
      var c = coeficientes[i];
      var exponente = coeficientes.length - 1 - i;
      if (c === 0) continue;
      var texto = termino(c, exponente);
      partes.push(c < 0 ? (partes.length ? " " : "") + texto
        : (partes.length ? " + " : "") + texto);
    }
    return partes.join("") || "0";
  }

  function divisorTexto(a) {
    return a >= 0 ? "(x − " + a + ")" : "(x + " + Math.abs(a) + ")";
  }

  /* P(x) = (x − a)·Q(x) + resto. */
  function construir(a, q, resto) {
    var n = q.length;
    var p = [];
    for (var k = 0; k <= n; k++) {
      p.push((k < n ? q[k] : 0) - (k > 0 ? a * q[k - 1] : 0));
    }
    p[n] += resto;
    return p;
  }

  function evaluar(coeficientes, a) {
    var r = 0;
    for (var i = 0; i < coeficientes.length; i++) r = r * a + coeficientes[i];
    return Math.round(r);
  }

  function etiquetas(longitud) {
    var resultado = [];
    var exponente = longitud - 1;
    for (var i = 0; i < longitud; i++) {
      if (exponente === 0) resultado.push("Término independiente");
      else if (exponente === 1) resultado.push("Coeficiente de x");
      else resultado.push("Coeficiente de x<sup>" + exponente + "</sup>");
      exponente--;
    }
    resultado.push("Resto");
    return resultado;
  }

  function generar(nivel, indice) {
    var longitud = nivel === 1 ? 2 : 3;
    var q = [];
    var i;
    var soloPositivos = nivel === 1;
    for (i = 0; i < longitud; i++) {
      q.push(coeficiente(nivel, indice, i + 1, nivel === 3 ? 4 : 3, soloPositivos));
    }

    var a = 1 + (pseudo(nivel, indice, 40) % (nivel === 1 ? 3 : 5));
    if (!soloPositivos && pseudo(nivel, indice, 90) % 2 === 1) a = -a;

    var resto = pseudo(nivel, indice, 120) % 3 === 0 ? 0 : 1 + pseudo(nivel, indice, 130) % 3;
    if (!soloPositivos && pseudo(nivel, indice, 140) % 2 === 1) resto = -resto;

    var p = construir(a, q, resto);
    var primerPaso = q[1] + a * q[0];
    var nombres = etiquetas(longitud);
    var campos = [];
    var respuesta = [];
    for (i = 0; i < nombres.length; i++) {
      campos.push({ id: "c" + i, etiqueta: nombres[i] });
    }
    for (i = 0; i < longitud; i++) respuesta.push(String(q[i]));
    respuesta.push(String(resto));

    return {
      tipo: nivel === 1 ? "Ruffini · grado dos" : (nivel === 2 ? "Ruffini · grado tres" : "Ruffini · reto mixto"),
      enunciado: "Divide P(x) = " + polinomio(p) + " entre " + divisorTexto(a) +
        " con la regla de Ruffini. Escribe los coeficientes del cociente de mayor a menor grado y, al final, el resto.",
      campos: campos,
      respuesta: respuesta,
      pista: "Baja " + q[0] + ". Multiplícalo por a = " + a + " y suma al siguiente coeficiente: " +
        q[1] + " + (" + a + ")·(" + q[0] + ") = " + primerPaso + ".",
      explicacion: "Con Ruffini, los coeficientes antes del último son el cociente y el último es el resto. " +
        (resto === 0 ? "Como el resto es 0, " + divisorTexto(a) + " es factor de P(x)."
          : "Como el resto es " + resto + ", la división no es exacta.")
    };
  }

  return { generar: generar };
})();
