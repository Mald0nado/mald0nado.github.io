/*
 * polinomios.js — Motor de polinomios y generador de ejercicios.
 * Los polinomios se representan como arreglos de coeficientes [a_n, ..., a_0],
 * de mayor a menor grado (p. ej. 2x^3 - x + 5 -> [2, 0, -1, 5]).
 */
window.Poli = (function () {
  "use strict";

  function limpiar(p) {
    var a = (p || [0]).slice();
    while (a.length > 1 && a[0] === 0) a.shift();
    if (a.length === 0) a = [0];
    return a;
  }

  function grado(p) {
    var a = limpiar(p);
    if (a.length === 1 && a[0] === 0) return -Infinity;
    return a.length - 1;
  }

  function sumar(a, b) {
    var n = Math.max(a.length, b.length);
    var r = [];
    for (var i = 0; i < n; i++) {
      var ia = a.length - 1 - i;
      var ib = b.length - 1 - i;
      r[n - 1 - i] = (ia >= 0 ? a[ia] : 0) + (ib >= 0 ? b[ib] : 0);
    }
    return r;
  }

  function negar(a) {
    var r = [];
    for (var i = 0; i < a.length; i++) r[i] = -a[i];
    return r;
  }

  function restar(a, b) { return sumar(a, negar(b)); }

  function restarIgualLongitud(a, b) {
    var r = [];
    for (var i = 0; i < a.length; i++) r[i] = a[i] - (b[i] || 0);
    return r;
  }

  function escalar(a, k) {
    var r = [];
    for (var i = 0; i < a.length; i++) r[i] = a[i] * k;
    return r;
  }

  function multiplicar(a, b) {
    var r = [];
    for (var i = 0; i < a.length + b.length - 1; i++) r[i] = 0;
    for (var i = 0; i < a.length; i++) {
      for (var j = 0; j < b.length; j++) r[i + j] += a[i] * b[j];
    }
    return r;
  }

  /*
   * División larga con registro de pasos.
   * Devuelve: { cociente, resto, pasos, ancho, trabajo }
   * Cada paso: { inicio, coeficiente, liderDivision, liderDivisor,
   *              producto, anterior, resultado }
   */
  function dividir(dividendo, divisor) {
    var A = limpiar(dividendo).slice();
    var D = limpiar(divisor).slice();
    var n = A.length, m = D.length;
    if (m === 1 && D[0] === 0) throw new Error("El divisor no puede ser cero.");
    var pasos = [];
    var qlen = n - m + 1;
    if (qlen <= 0) {
      return { cociente: [0], resto: A, pasos: pasos, ancho: n, trabajo: A.slice() };
    }
    var Q = [];
    for (var i = 0; i < qlen; i++) Q[i] = 0;
    var trabajo = A.slice();
    var inicio = 0;
    while (inicio <= n - m) {
      while (inicio < n && trabajo[inicio] === 0) inicio++;
      if (inicio > n - m) break;
      var coef = trabajo[inicio] / D[0];
      Q[inicio] = coef;
      var producto = [];
      for (var j = 0; j < n; j++) producto[j] = 0;
      for (var k = 0; k < m; k++) producto[inicio + k] = D[k] * coef;
      var anterior = trabajo.slice();
      trabajo = restarIgualLongitud(trabajo, producto);
      pasos.push({
        inicio: inicio,
        coeficiente: coef,
        liderDivision: anterior[inicio],
        liderDivisor: D[0],
        producto: producto,
        anterior: anterior,
        resultado: trabajo.slice()
      });
      inicio++;
    }
    var resto = trabajo.slice(inicio);
    if (resto.length === 0) resto = [0];
    return {
      cociente: limpiar(Q),
      resto: limpiar(resto),
      pasos: pasos,
      ancho: n,
      trabajo: trabajo.slice()
    };
  }

  /* Representación HTML del polinomio, con superíndices. */
  function formato(p, variable) {
    var v = variable || "x";
    var q = limpiar(p);
    if (q.length === 1 && q[0] === 0) return "0";
    var partes = [];
    for (var i = 0; i < q.length; i++) {
      var c = q[i];
      var exp = q.length - 1 - i;
      if (c === 0) continue;
      var signo = c < 0 ? " − " : (partes.length ? " + " : "");
      var abs = Math.abs(c);
      var cuerpo;
      if (exp === 0) cuerpo = String(abs);
      else if (exp === 1) cuerpo = (abs === 1 ? v : abs + v);
      else cuerpo = (abs === 1 ? v : abs + v) + "<sup>" + exp + "</sup>";
      partes.push(signo + cuerpo);
    }
    return partes.join("").replace(/^\s+/, "");
  }

  function entero(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function noCero(min, max) {
    var n = 0;
    while (n === 0) n = entero(min, max);
    return n;
  }

  function coeficientes(cantidad, min, max, principalNoCero) {
    var a = [];
    for (var i = 0; i < cantidad; i++) {
      if (i === 0 && principalNoCero !== false) a[i] = noCero(min, max);
      else a[i] = entero(min, max);
    }
    return a;
  }

  /*
   * Genera ejercicios con coeficientes enteros: primero se eligen divisor,
   * cociente y resto; después se construye el dividendo. Así las respuestas
   * siempre son enteras y la corrección es inequívoca.
   */
  function generar(tipo) {
    var D, Q, R, a = null;
    if (tipo === "larga1") {
      D = [1, noCero(-3, 4)];
      Q = coeficientes(entero(2, 3), -3, 3, true);
      R = [entero(-4, 4)];
    } else if (tipo === "larga2") {
      D = [1, noCero(-3, 3), noCero(-3, 3)];
      Q = coeficientes(entero(2, 3), -3, 3, true);
      R = [entero(-3, 3), entero(-3, 3)];
    } else if (tipo === "hueco") {
      D = [1, 0, noCero(-3, 3)];
      Q = coeficientes(entero(2, 3), -3, 3, true);
      R = [entero(-3, 3), entero(-3, 3)];
    } else if (tipo === "noMonica") {
      D = [entero(2, 3), noCero(-3, 3)];
      Q = coeficientes(entero(2, 3), -3, 3, true);
      R = [entero(-3, 3)];
    } else { /* mixta */
      var tipos = ["larga1", "larga2", "hueco", "noMonica"];
      return generar(tipos[entero(0, tipos.length - 1)]);
    }
    var A = sumar(multiplicar(D, Q), R);
    var division = dividir(A, D);
    return {
      tipo: tipo,
      a: a,
      A: A,
      D: D,
      Q: limpiar(Q),
      R: limpiar(R),
      pasos: division.pasos,
      dividendo: A,
      divisor: D,
      cociente: division.cociente,
      resto: division.resto,
      ancho: division.ancho
    };
  }

  /* Acepta "3", "-2", "1/2", "-3/4", "0.5" y coma decimal. */
  function numero(texto) {
    if (texto === null || typeof texto === "undefined") return NaN;
    var s = String(texto).trim().replace(/\s/g, "").replace(",", ".");
    if (s === "") return NaN;
    var m = s.match(/^(-?\d+(?:\.\d+)?)(?:\/(-?\d+(?:\.\d+)?))?$/);
    if (!m) return NaN;
    if (typeof m[2] === "undefined") return parseFloat(m[1]);
    var den = parseFloat(m[2]);
    if (den === 0) return NaN;
    return parseFloat(m[1]) / den;
  }

  function leerCoeficientes(nodos) {
    var r = [];
    for (var i = 0; i < nodos.length; i++) r.push(numero(nodos[i].value));
    return r;
  }

  function mismoPolinomio(a, b) {
    var x = limpiar(a), y = limpiar(b);
    if (x.length !== y.length) return false;
    for (var i = 0; i < x.length; i++) {
      if (!isFinite(x[i]) || !isFinite(y[i])) return false;
      if (Math.abs(x[i] - y[i]) > 0.0000001) return false;
    }
    return true;
  }

  function cadena(p) { return limpiar(p).join("; "); }

  /* Genera los <input> para escribir los coeficientes de un polinomio. */
  function entradas(cantidad, prefijo, etiquetaBase) {
    var html = "";
    for (var i = 0; i < cantidad; i++) {
      html += '<input class="campo" type="text" inputmode="numeric" autocomplete="off" ' +
        'id="' + prefijo + i + '" data-i="' + i + '" ' +
        'aria-label="' + etiquetaBase + ' ' + (cantidad - 1 - i) + '" ' +
        'maxlength="8" placeholder="?">';
    }
    return html;
  }

  function potenciaHtml(exp) {
    if (exp === 0) return "";
    if (exp === 1) return "x";
    return "x<sup>" + exp + "</sup>";
  }

  /* Un término completo en HTML: coeficiente y exponente juntos, sin huecos. */
  function terminoHtml(valor, exp) {
    var abs = Math.abs(valor);
    var cuerpo;
    if (exp === 0) cuerpo = String(abs);
    else if (exp === 1) cuerpo = (abs === 1 ? "" : String(abs)) + "x";
    else cuerpo = (abs === 1 ? "" : String(abs)) + "x<sup>" + exp + "</sup>";
    return (valor < 0 ? "−" : "") + cuerpo;
  }

  /*
   * Escribe un polinomio como una cuenta, término a término, en lugar de
   * usar una tabla de coeficientes. Los ceros pueden mostrarse para hacer
   * visible la alineación de grados durante la división larga.
   */
  function escribir(p, incluirCeros) {
    var q = (p || [0]).slice();
    var partes = [];
    for (var i = 0; i < q.length; i++) {
      var c = q[i];
      if (c === 0 && !incluirCeros) continue;
      var termino = terminoHtml(c, q.length - 1 - i);
      partes.push(c < 0 ? (partes.length ? " " : "") + termino
        : (partes.length ? " + " : "") + termino);
    }
    return partes.join("") || "0";
  }

  /*
   * Casillas para escribir un polinomio como texto: cada número va seguido
   * de su potencia. No hay tabla de coeficientes; se lee como un polinomio.
   */
  function entradasEscritas(cantidad, prefijo, etiquetaBase) {
    var html = '<div class="poli-escrita">';
    for (var i = 0; i < cantidad; i++) {
      var exp = cantidad - 1 - i;
      var pot = exp === 0
        ? '<span class="potencia unidades">unidades</span>'
        : '<span class="potencia">' + potenciaHtml(exp) + "</span>";
      var ariaP = exp === 0 ? "unidades" : (exp === 1 ? "x" : "x elevado a " + exp);
      html += '<span class="termino"><span class="par">(</span>' +
        '<input class="campo" type="text" inputmode="numeric" autocomplete="off" ' +
        'maxlength="8" id="' + prefijo + i + '" data-i="' + i + '" ' +
        'aria-label="' + etiquetaBase + ' del término ' + ariaP + '" ' +
        'placeholder="?">' +
        '<span class="par">)</span>' + pot + "</span>";
      if (i < cantidad - 1) html += '<span class="separador">+</span>';
    }
    return html + "</div>";
  }

  return {
    limpiar: limpiar,
    grado: grado,
    sumar: sumar,
    restar: restar,
    escalar: escalar,
    multiplicar: multiplicar,
    dividir: dividir,
    formato: formato,
    entero: entero,
    generar: generar,
    numero: numero,
    leerCoeficientes: leerCoeficientes,
    mismoPolinomio: mismoPolinomio,
    cadena: cadena,
    entradas: entradas,
    potenciaHtml: potenciaHtml,
    terminoHtml: terminoHtml,
    escribir: escribir,
    entradasEscritas: entradasEscritas
  };
})();
