/*
 * Generador de la unidad "Multiplicación de polinomios".
 * Contrato: window.Motor.generar(nivel, indice).
 */
window.Motor = (function () {
  "use strict";

  function pseudo(nivel, indice, paso) {
    var x = (nivel * 97 + indice * 53 + paso * 31 + 11) % 991;
    return (x * 173 + 43) % 991;
  }

  function coeficiente(nivel, indice, paso, tope, soloPositivos) {
    var valor = 1 + (pseudo(nivel, indice, paso) % tope);
    if (soloPositivos || pseudo(nivel, indice, paso + 200) % 2 === 0) return valor;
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
      var texto = termino(c, coeficientes.length - 1 - i);
      partes.push(c < 0 ? (partes.length ? " " : "") + texto
        : (partes.length ? " + " : "") + texto);
    }
    return partes.join("") || "0";
  }

  function camposPara(grado) {
    if (grado === 3) {
      return [
        { id: "c0", etiqueta: "Coeficiente de x³" },
        { id: "c1", etiqueta: "Coeficiente de x²" },
        { id: "c2", etiqueta: "Coeficiente de x" },
        { id: "c3", etiqueta: "Término independiente" }
      ];
    }
    return [
      { id: "c0", etiqueta: "Coeficiente de x²" },
      { id: "c1", etiqueta: "Coeficiente de x" },
      { id: "c2", etiqueta: "Término independiente" }
    ];
  }

  function generar(nivel, indice) {
    var positivos = nivel === 1;
    var tope = nivel === 1 ? 4 : (nivel === 2 ? 6 : 5);
    var a = coeficiente(nivel, indice, 1, tope, positivos);
    var b = coeficiente(nivel, indice, 2, tope, positivos);
    var c = coeficiente(nivel, indice, 3, tope, positivos);
    var d = coeficiente(nivel, indice, 4, tope, positivos);
    var resultado = [];
    var pista = "";
    var tipo = "";

    if (nivel === 3) {
      var e = coeficiente(nivel, indice, 5, tope, false);
      resultado = [a * c, a * d + b * c, a * e + b * d, b * e];
      tipo = "Binomio por trinomio";
      pista = "Multiplica cada término por cada término. x³: (" + a + ") · (" + c + ") = " + resultado[0] +
        ". x²: (" + a + ") · (" + d + ") + (" + b + ") · (" + c + ") = " + resultado[1] +
        ". x: (" + a + ") · (" + e + ") + (" + b + ") · (" + d + ") = " + resultado[2] +
        ". Número: (" + b + ") · (" + e + ") = " + resultado[3] + ".";
      return {
        tipo: tipo,
        enunciado: "(" + polinomio([a, b]) + ") · (" + polinomio([c, d, e]) + ")",
        campos: camposPara(3),
        respuesta: [String(resultado[0]), String(resultado[1]), String(resultado[2]), String(resultado[3])],
        pista: pista,
        explicacion: "Cada término del binomio multiplica a cada término del trinomio; después se juntan los semejantes."
      };
    }

    resultado = [a * c, a * d + b * c, b * d];
    tipo = positivos ? "Producto con números positivos" : "Producto de binomios";
    pista = "Multiplica cada término por cada término. x²: (" + a + ") · (" + c + ") = " + resultado[0] +
      ". x: (" + a + ") · (" + d + ") + (" + b + ") · (" + c + ") = " + resultado[1] +
      ". Número: (" + b + ") · (" + d + ") = " + resultado[2] + ".";

    return {
      tipo: tipo,
      enunciado: "(" + polinomio([a, b]) + ") · (" + polinomio([c, d]) + ")",
      campos: camposPara(2),
      respuesta: [String(resultado[0]), String(resultado[1]), String(resultado[2])],
      pista: pista,
      explicacion: "Primero multiplica los términos de mayor grado, luego junta los productos de la misma potencia."
    };
  }

  return { generar: generar };
})();
