window.CONFIG = {
    "id":  "TEOREMA_FACTOR_RESIDUO",
    "tituloCurso":  "PreCálculo El camino al Cálculo",
    "autor":  "Pedro Maldonado",
    "nombre":  "Teorema del factor y del residuo",
    "prefijo":  "teoFR_",
    "objetivo":  "teorema_factor_residuo",
    "vistazo":  "P(x) = x\u003csup\u003e2\u003c/sup\u003e + x − 6\u003cbr\u003eP(2) = 2\u003csup\u003e2\u003c/sup\u003e + 2 − 6 = 4 + 2 − 6 = 0 ⇒ (x − 2) ∣ P(x)\u003cbr\u003eP(x) = (x − 2)(x + 3)\u003cbr\u003eP(−1) = (−1)\u003csup\u003e2\u003c/sup\u003e + (−1) − 6 = 1 − 1 − 6 = −6 ⇒ resto = −6",
    "pasos":  [
                  "Divisor x − a ⇒ a es el número que se resta.",
                  "P(a) = sustituye x por a y calcula: 2\u003csup\u003e2\u003c/sup\u003e + 2 − 6 = 0.",
                  "P(a) = 0 ⇒ (x − a) ∣ P(x); si P(a) ≠ 0 ⇒ resto = P(a)."
              ],
    "recordatorio":  [
                         "Teorema del factor: (x − a) ∣ P(x) ⇔ P(a) = 0.",
                         "Teorema del residuo: si P(x) = (x − a)Q(x) + r, entonces r = P(a).",
                         "Si el divisor es x + 2 = x − (−2), entonces a = −2."
                     ],
    "niveles":  [
                    {
                        "titulo":  "Principiante",
                        "etiqueta":  "Con ejemplo y pistas",
                        "descripcion":  "Decide si un binomio es factor calculando P(a) en polinomios de grado dos."
                    },
                    {
                        "titulo":  "Medio",
                        "etiqueta":  "Refuerzo esencial",
                        "descripcion":  "Calcula el resto de una división usando P(a) sin hacer la división larga."
                    },
                    {
                        "titulo":  "Avanzado",
                        "etiqueta":  "Solo práctica",
                        "descripcion":  "Alterna decisiones de factor y cálculo del resto en 10 retos de grado tres."
                    }
                ],
    "cantidades":  [
                       3,
                       8,
                       10
                   ],
    "umbrales":  [
                     70,
                     75,
                     80
                 ],
    "chat":  {
                 "saludo":  "Hola. Pregúntame sobre el teorema del factor y el teorema del residuo. Puedes tocar una de las preguntas sugeridas.",
                 "preguntas":  [
                                   {
                                       "pregunta":  "¿Qué dice el teorema del factor?",
                                       "claves":  [
                                                      "teorema",
                                                      "factor",
                                                      "cero"
                                                  ],
                                       "respuesta":  "(x − a) ∣ P(x) ⇔ P(a) = 0. Sustituye x por a: si P(a) = 0, el binomio es factor y P(x) = (x − a)Q(x). Si el polinomio empieza en x\u003csup\u003e2\u003c/sup\u003e, el cociente Q(x) empieza en x."
                                   },
                                   {
                                       "pregunta":  "¿Qué dice el teorema del residuo?",
                                       "claves":  [
                                                      "teorema del residuo",
                                                      "resto",
                                                      "sin dividir"
                                                  ],
                                       "respuesta":  "Si P(x) = (x − a)Q(x) + r, entonces r = P(a). Sustituye x por a y obtienes el resto sin hacer la división."
                                   },
                                   {
                                       "pregunta":  "¿Qué hago si el divisor es x + 2?",
                                       "claves":  [
                                                      "x + 2",
                                                      "mas",
                                                      "negativo",
                                                      "valor de a"
                                                  ],
                                       "respuesta":  "Escribe x + 2 como x − (−2), así que a = −2. Sustituye siempre por −2."
                                   },
                                   {
                                       "pregunta":  "¿Cómo calculo P(a) sin equivocarme?",
                                       "claves":  [
                                                      "calcular",
                                                      "sustituir",
                                                      "pasos"
                                                  ],
                                       "respuesta":  "Escribe cada término con su exponente y sustituye x por a. Por ejemplo, para 2x\u003csup\u003e2\u003c/sup\u003e − 3x + 1 con a = 2: 2·4 − 3·2 + 1 = 3."
                                   },
                                   {
                                       "pregunta":  "¿Y si el resto no es cero?",
                                       "claves":  [
                                                      "resto",
                                                      "no es cero",
                                                      "factor"
                                                  ],
                                       "respuesta":  "Si el resto no es 0, entonces P(a) no es 0 y (x − a) no es factor. El resto sigue siendo P(a)."
                                   },
                                   {
                                       "pregunta":  "Dame una pista para empezar",
                                       "claves":  [
                                                      "pista",
                                                      "ayuda",
                                                      "no entiendo"
                                                  ],
                                       "respuesta":  "Primero saca a del divisor. Después calcula P(a): si da 0, ya sabes que es factor; si da otro número, ese es el resto."
                                   }
                               ]
             }
};
