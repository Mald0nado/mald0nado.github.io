window.CONFIG = {
    "id":  "FACTORIZACION_POLINOMIOS",
    "tituloCurso":  "PreCálculo El camino al Cálculo",
    "autor":  "Pedro Maldonado",
    "nombre":  "Factorización de polinomios",
    "prefijo":  "facPol_",
    "objetivo":  "factorizacion_polinomios",
    "vistazo":  "12x\u003csup\u003e3\u003c/sup\u003e + 18x\u003csup\u003e2\u003c/sup\u003e = 6x\u003csup\u003e2\u003c/sup\u003e(2x + 3)\u003cbr\u003ex\u003csup\u003e2\u003c/sup\u003e − 49 = (x − 7)(x + 7)\u003cbr\u003ex\u003csup\u003e2\u003c/sup\u003e + 8x + 16 = (x + 4)\u003csup\u003e2\u003c/sup\u003e\u003cbr\u003ex\u003csup\u003e2\u003c/sup\u003e + 5x + 6 = (x + 2)(x + 3)",
    "pasos":  [
                  "Factor común: toma el mayor número que divide a todos y la menor potencia de x.",
                  "Diferencia de cuadrados: x\u003csup\u003e2\u003c/sup\u003e − b\u003csup\u003e2\u003c/sup\u003e = (x − b)(x + b).",
                  "Cuadrado perfecto: x\u003csup\u003e2\u003c/sup\u003e + 2bx + b\u003csup\u003e2\u003c/sup\u003e = (x + b)\u003csup\u003e2\u003c/sup\u003e.",
                  "Otros trinomios: busca dos números que sumen b y multipliquen c."
              ],
    "recordatorio":  [
                         "Saca primero el factor común y después mira lo que queda dentro.",
                         "x\u003csup\u003e2\u003c/sup\u003e − b\u003csup\u003e2\u003c/sup\u003e = (x − b)(x + b).",
                         "x\u003csup\u003e2\u003c/sup\u003e + 2bx + b\u003csup\u003e2\u003c/sup\u003e = (x + b)\u003csup\u003e2\u003c/sup\u003e.",
                         "En (x + m)(x + n), m + n es el número que acompaña a x y m·n es el número solo."
                     ],
    "niveles":  [
                    {
                        "titulo":  "Principiante",
                        "etiqueta":  "Con ejemplo y pistas",
                        "descripcion":  "Factor común y diferencia de cuadrados con pistas concretas."
                    },
                    {
                        "titulo":  "Medio",
                        "etiqueta":  "Refuerzo esencial",
                        "descripcion":  "Diferencias de cuadrados y trinomios cuadrados perfectos."
                    },
                    {
                        "titulo":  "Avanzado",
                        "etiqueta":  "Solo práctica",
                        "descripcion":  "Diez retos mixtos con las cuatro formas de factorizar."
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
                 "saludo":  "Hola. Pregúntame sobre factorización de polinomios. Puedes tocar una de las preguntas sugeridas.",
                 "preguntas":  [
                                   {
                                       "pregunta":  "¿Qué es factorizar?",
                                       "claves":  [
                                                      "factorizar",
                                                      "factorizacion",
                                                      "factores"
                                                  ],
                                       "respuesta":  "Factorizar es escribir un polinomio como producto de factores más simples. Por ejemplo, x\u003csup\u003e2\u003c/sup\u003e − 9 = (x − 3)(x + 3). Al multiplicar los factores vuelve a salir el polinomio original."
                                   },
                                   {
                                       "pregunta":  "¿Cómo saco el factor común?",
                                       "claves":  [
                                                      "factor comun",
                                                      "comun",
                                                      "mayor numero"
                                                  ],
                                       "respuesta":  "Busca el mayor número que divide a todos los coeficientes y la menor potencia de x. En 12x\u003csup\u003e3\u003c/sup\u003e + 18x\u003csup\u003e2\u003c/sup\u003e, el número es 6 y la potencia es x\u003csup\u003e2\u003c/sup\u003e, así que queda 6x\u003csup\u003e2\u003c/sup\u003e(2x + 3)."
                                   },
                                   {
                                       "pregunta":  "¿Cómo factorizo una diferencia de cuadrados?",
                                       "claves":  [
                                                      "diferencia",
                                                      "cuadrados",
                                                      "x2 menos"
                                                  ],
                                       "respuesta":  "Usa x\u003csup\u003e2\u003c/sup\u003e − b\u003csup\u003e2\u003c/sup\u003e = (x − b)(x + b). Solo necesitas encontrar el número b que, multiplicado por sí mismo, da el término solo."
                                   },
                                   {
                                       "pregunta":  "¿Cómo reconozco un cuadrado perfecto?",
                                       "claves":  [
                                                      "cuadrado perfecto",
                                                      "trinomio",
                                                      "mitad"
                                                  ],
                                       "respuesta":  "Si el número que acompaña a x es el doble de b y el número solo es b\u003csup\u003e2\u003c/sup\u003e, entonces x\u003csup\u003e2\u003c/sup\u003e + 2bx + b\u003csup\u003e2\u003c/sup\u003e = (x + b)\u003csup\u003e2\u003c/sup\u003e. Toma la mitad del coeficiente de x."
                                   },
                                   {
                                       "pregunta":  "¿Cómo factorizo x² + 5x + 6?",
                                       "claves":  [
                                                      "5x",
                                                      "dos binomios",
                                                      "suman"
                                                  ],
                                       "respuesta":  "Busca dos números que sumen 5 y al multiplicarse den 6: son 2 y 3. Entonces x\u003csup\u003e2\u003c/sup\u003e + 5x + 6 = (x + 2)(x + 3)."
                                   },
                                   {
                                       "pregunta":  "Dame una pista para empezar",
                                       "claves":  [
                                                      "pista",
                                                      "ayuda",
                                                      "no entiendo"
                                                  ],
                                       "respuesta":  "Primero mira si hay factor común. Si no lo hay, comprueba si es una diferencia de cuadrados o un cuadrado perfecto. Si tampoco, busca dos números que sumen y multipliquen como te pide el trinomio."
                                   }
                               ]
             }
};
