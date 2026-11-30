/*
 * Generador de la unidad "Factorización de polinomios".
 * Contrato: window.Motor.generar(nivel, indice).
 */
window.Motor = (function () {
  "use strict";

  function pseudo(nivel, indice, paso) {
    var x = (nivel * 89 + indice * 73 + paso * 47 + 13) % 997;
    return (x * 167 + 23) % 997;
  }

  function potencia(exponente) {
    return exponente === 1 ? "x" : "x<sup>" + exponente + "</sup>";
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

  function factorComun(nivel, indice) {
    var g = 2 + pseudo(nivel, indice, 1) % 5;
    var exponente = pseudo(nivel, indice, 2) % 2 === 0 ? 1 : 2;
    var u = 2 + pseudo(nivel, indice, 3) % 4;
    var v = 2 + pseudo(nivel, indice, 4) % 5;
    var coeficientes = exponente === 1
      ? [g * u, g * v, 0]
      : [g * u, g * v, 0, 0];
    var texto = polinomio(coeficientes);

    return {
      tipo: "Factor común",
      enunciado: "Factoriza " + texto + ".<br>Escribe el número del factor común y los dos números del binomio.",
      campos: [
        { id: "c0", etiqueta: "Número del factor común" },
        { id: "c1", etiqueta: "Dentro: número que acompaña a x" },
        { id: "c2", etiqueta: "Dentro: número solo" }
      ],
      respuesta: [String(g), String(u), String(v)],
      pista: "El mayor número que divide a " + (g * u) + " y " + (g * v) + " es " + g +
        ". Al sacar " + potencia(exponente) + " quedan " + u + " y " + v + ".",
      explicacion: texto + " = " + g + potencia(exponente) + "(" + u + "x + " + v + ")."
    };
  }

  function diferenciaCuadrados(nivel, indice) {
    var b = (nivel === 2 ? 3 : 2) + pseudo(nivel, indice, 5) % (nivel === 2 ? 7 : 10);
    var cuadrado = b * b;

    return {
      tipo: "Diferencia de cuadrados",
      enunciado: "Factoriza x<sup>2</sup> − " + cuadrado + ".<br>Escribe b en (x − b)(x + b).",
      campos: [{ id: "c0", etiqueta: "Número b" }],
      respuesta: [String(b)],
      pista: b + "<sup>2</sup> = " + cuadrado + ", porque " + b + " · " + b + " = " + cuadrado + ".",
      explicacion: "x<sup>2</sup> − " + cuadrado + " = (x − " + b + ")(x + " + b + ")."
    };
  }

  function cuadradoPerfecto(nivel, indice) {
    var b = 3 + pseudo(nivel, indice, 6) % 6;
    var medio = 2 * b;
    var cuadrado = b * b;
    var positivo = pseudo(nivel, indice, 7) % 2 === 0;
    var signo = positivo ? "+" : "−";

    return {
      tipo: "Trinomio cuadrado perfecto",
      enunciado: "Factoriza x<sup>2</sup> " + signo + " " + medio + "x + " + cuadrado +
        ".<br>Está en la forma (x " + signo + " b)<sup>2</sup>. Escribe b.",
      campos: [{ id: "c0", etiqueta: "Número b" }],
      respuesta: [String(b)],
      pista: "La mitad de " + medio + " es " + b + " y " + b + "<sup>2</sup> = " + cuadrado + ".",
      explicacion: "x<sup>2</sup> " + signo + " " + medio + "x + " + cuadrado +
        " = (x " + signo + " " + b + ")<sup>2</sup>."
    };
  }

  function dosBinomios(nivel, indice) {
    var m = 2 + pseudo(nivel, indice, 8) % 4;
    var n = 2 + pseudo(nivel, indice, 9) % 4;
    if (n === m) n = n === 5 ? 4 : n + 1;
    var menor = Math.min(m, n);
    var mayor = Math.max(m, n);
    var suma = menor + mayor;
    var producto = menor * mayor;

    return {
      tipo: "Trinomio con dos binomios",
      enunciado: "Factoriza x<sup>2</sup> + " + suma + "x + " + producto +
        ".<br>Escribe primero el número menor y luego el mayor en (x + m)(x + n).",
      campos: [
        { id: "c0", etiqueta: "Número menor" },
        { id: "c1", etiqueta: "Número mayor" }
      ],
      respuesta: [String(menor), String(mayor)],
      pista: "Busca dos números que sumen " + suma + " y al multiplicarse den " +
        producto + ": son " + menor + " y " + mayor + ".",
      explicacion: "x<sup>2</sup> + " + suma + "x + " + producto +
        " = (x + " + menor + ")(x + " + mayor + ")."
    };
  }

  function generar(nivel, indice) {
    if (nivel === 1) {
      return indice === 2 ? diferenciaCuadrados(1, indice) : factorComun(1, indice);
    }
    if (nivel === 2) {
      return indice % 2 === 0 ? diferenciaCuadrados(2, indice) : cuadradoPerfecto(2, indice);
    }
    var tipo = indice % 4;
    if (tipo === 0) return factorComun(3, indice);
    if (tipo === 1) return diferenciaCuadrados(3, indice);
    if (tipo === 2) return cuadradoPerfecto(3, indice);
    return dosBinomios(3, indice);
  }

  return { generar: generar };
})();
