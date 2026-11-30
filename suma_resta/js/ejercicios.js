/*
 * Generador de la unidad "Suma y resta de polinomios".
 * Contrato: window.Motor.generar(nivel, indice).
 */
window.Motor = (function () {
  "use strict";

  function pseudo(nivel, indice, paso) {
    var x = (nivel * 101 + indice * 47 + paso * 29 + 7) % 997;
    return (x * 167 + 31) % 997;
  }

  function coeficiente(nivel, indice, paso, soloPositivos) {
    var tope = nivel === 1 ? 5 : 8;
    var valor = 1 + (pseudo(nivel, indice, paso) % tope);
    if (soloPositivos || pseudo(nivel, indice, paso + 100) % 2 === 0) return valor;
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

  function generar(nivel, indice) {
    var positivos = nivel === 1;
    var p = [
      coeficiente(nivel, indice, 1, positivos),
      coeficiente(nivel, indice, 2, positivos),
      coeficiente(nivel, indice, 3, positivos)
    ];
    var q = [
      coeficiente(nivel, indice, 4, positivos),
      coeficiente(nivel, indice, 5, positivos),
      coeficiente(nivel, indice, 6, positivos)
    ];
    var resta = (nivel + indice) % 2 === 1;
    var resultado = [];
    for (var i = 0; i < 3; i++) {
      resultado.push(resta ? p[i] - q[i] : p[i] + q[i]);
    }

    var operador = resta ? "−" : "+";
    var nombres = ["x²", "x", "el número"];
    var calculos = [];
    for (var j = 0; j < 3; j++) {
      calculos.push(nombres[j] + ": (" + p[j] + ") " + operador + " (" + q[j] + ") = " + resultado[j]);
    }

    return {
      tipo: resta ? "Resta de polinomios" : "Suma de polinomios",
      enunciado: "(" + polinomio(p) + ") " + operador + " (" + polinomio(q) + ")",
      campos: [
        { id: "c0", etiqueta: "Coeficiente de x²" },
        { id: "c1", etiqueta: "Coeficiente de x" },
        { id: "c2", etiqueta: "Término independiente" }
      ],
      respuesta: [String(resultado[0]), String(resultado[1]), String(resultado[2])],
      pista: resta
        ? "Cambia el signo de cada término del segundo paréntesis. " + calculos.join(". ") + "."
        : "Junta los términos semejantes. " + calculos.join(". ") + ".",
      explicacion: resta
        ? "Al restar, cada coeficiente del segundo polinomio cambia de signo y después se juntan los semejantes."
        : "Los términos semejantes se juntan coeficiente con coeficiente."
    };
  }

  return { generar: generar };
})();
