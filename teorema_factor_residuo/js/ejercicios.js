/*
 * Generador de la unidad "Teorema del factor y del residuo".
 * Contrato: window.Motor.generar(nivel, indice).
 */
window.Motor = (function () {
  "use strict";

  function pseudo(nivel, indice, paso) {
    var x = (nivel * 97 + indice * 67 + paso * 41 + 7) % 991;
    return (x * 157 + 29) % 991;
  }

  function coeficiente(nivel, indice, paso, tope, soloPositivos) {
    var valor = 1 + (pseudo(nivel, indice, paso) % tope);
    if (soloPositivos || pseudo(nivel, indice, paso + 400) % 2 === 0) return valor;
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

  /* P(x) = (x − a)·Q(x) + resto. Así P(a) = resto. */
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

  function sustitucion(coeficientes, a) {
    var partes = [];
    for (var j = 0; j < coeficientes.length; j++) {
      var exponente = coeficientes.length - 1 - j;
      partes.push("(" + coeficientes[j] + ")·(" + a + ")<sup>" + exponente + "</sup>");
    }
    return partes.join(" + ");
  }

  function elegir(longitud, nivel, indice, tope, soloPositivos) {
    var q = [];
    for (var i = 0; i < longitud; i++) {
      q.push(coeficiente(nivel, indice, i + 1, tope, soloPositivos));
    }
    var a = 1 + (pseudo(nivel, indice, 40) % (nivel === 1 ? 4 : 5));
    if (!soloPositivos && pseudo(nivel, indice, 90) % 2 === 1) a = -a;
    return { q: q, a: a };
  }

  function ejercicioFactor(nivel, indice, longitud) {
    var elegido = elegir(longitud, nivel, indice, 4, nivel === 1);
    var q = elegido.q;
    var a = elegido.a;
    var resto = pseudo(nivel, indice, 120) % 3 === 0 ? 0 : 1 + pseudo(nivel, indice, 130) % 3;
    var p = construir(a, q, resto);
    var valor = evaluar(p, a);
    var esFactor = valor === 0 ? 1 : 0;

    return {
      tipo: "Teorema del factor",
      enunciado: "P(x) = " + polinomio(p) + "<br>Divisor: " + divisorTexto(a) +
        ". Calcula P(" + a + ") y escribe 1 si el divisor es factor, o 0 si no lo es.",
      campos: [
        { id: "c0", etiqueta: "P(" + a + ")" },
        { id: "c1", etiqueta: "¿Es factor? 1 = sí, 0 = no" }
      ],
      respuesta: [String(valor), String(esFactor)],
      pista: "Sustituye x por " + a + ": " + sustitucion(p, a) + " = " + valor +
        ". Si da 0, el divisor es factor.",
      explicacion: "Por el teorema del factor, " + divisorTexto(a) + " es factor de P(x) justo cuando P(" +
        a + ") = 0. Aquí P(" + a + ") = " + valor + "."
    };
  }

  function ejercicioResiduo(nivel, indice, grado) {
    var longitud = grado + 1;
    var elegido = elegir(longitud, nivel, indice, nivel === 2 ? 5 : 6, nivel === 2);
    var coeficientes = [];
    for (var i = 0; i < longitud; i++) coeficientes.push(elegido.q[i]);
    var a = elegido.a;
    var resto = evaluar(coeficientes, a);
    var partes = sustitucion(coeficientes, a);

    return {
      tipo: nivel === 3 ? "Teorema del residuo · grado tres" : "Teorema del residuo",
      enunciado: "P(x) = " + polinomio(coeficientes) + "<br>Resto al dividir entre " + divisorTexto(a),
      campos: [{ id: "r", etiqueta: "Resto" }],
      respuesta: [String(resto)],
      pista: "El divisor es " + divisorTexto(a) + ", así que a = " + a + ". Sustituye: " +
        partes + " = " + resto + ".",
      explicacion: "Por el teorema del residuo, el resto de dividir P(x) entre " + divisorTexto(a) +
        " es P(" + a + ") = " + resto + "."
    };
  }

  function generar(nivel, indice) {
    if (nivel === 1) return ejercicioFactor(1, indice, 2);
    if (nivel === 2) return ejercicioResiduo(2, indice, 2);
    return indice % 2 === 0 ? ejercicioFactor(3, indice, 3) : ejercicioResiduo(3, indice, 3);
  }

  return { generar: generar };
})();
