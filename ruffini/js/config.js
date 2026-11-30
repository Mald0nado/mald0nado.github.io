window.CONFIG = {
    "id":  "REGLA_RUFFINI",
    "tituloCurso":  "PreCálculo El camino al Cálculo",
    "autor":  "Pedro Maldonado",
    "nombre":  "Regla de Ruffini",
    "prefijo":  "ruf_",
    "objetivo":  "regla_ruffini",
    "vistazo":  "P(x) = x\u003csup\u003e3\u003c/sup\u003e − 2x\u003csup\u003e2\u003c/sup\u003e + x − 5 entre (x − 2). Baja 1, suma 0, y el último número es el resto.",
    "pasos":  [
                  "Escribe los coeficientes de P(x) de mayor a menor grado.",
                  "Baja el primero, multiplícalo por a y suma en la siguiente columna.",
                  "Repite hasta el final: los números anteriores son el cociente y el último es el resto."
              ],
    "recordatorio":  [
                         "Ruffini solo se usa con divisores de la forma x − a.",
                         "El último número de la fila es el resto; los demás son los coeficientes del cociente.",
                         "Si el divisor es (x + 2), entonces a = −2."
                     ],
    "niveles":  [
                    {
                        "titulo":  "Principiante",
                        "etiqueta":  "Con ejemplo y pistas",
                        "descripcion":  "Ruffini con divisores x − a y coeficientes positivos, con una pista concreta."
                    },
                    {
                        "titulo":  "Medio",
                        "etiqueta":  "Refuerzo esencial",
                        "descripcion":  "Divisiones de grado tres con divisores x + a y pasos esenciales."
                    },
                    {
                        "titulo":  "Avanzado",
                        "etiqueta":  "Solo práctica",
                        "descripcion":  "Diez retos mixtos de Ruffini con coeficientes negativos y restos con signo."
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
                 "saludo":  "Hola. Pregúntame sobre la regla de Ruffini. Puedes tocar una de las preguntas sugeridas.",
                 "preguntas":  [
                                   {
                                       "pregunta":  "¿Qué es la regla de Ruffini?",
                                       "claves":  [
                                                      "ruffini",
                                                      "regla",
                                                      "coeficientes"
                                                  ],
                                       "respuesta":  "Es una forma abreviada de dividir entre x − a. Solo usas los coeficientes: escribe x\u003csup\u003e3\u003c/sup\u003e, baja el primero, multiplica por a y suma en cada columna."
                                   },
                                   {
                                       "pregunta":  "¿Cómo se aplica paso a paso?",
                                       "claves":  [
                                                      "paso",
                                                      "pasos",
                                                      "aplica",
                                                      "baja",
                                                      "multiplica",
                                                      "suma"
                                                  ],
                                       "respuesta":  "Baja el primer coeficiente. Multiplícalo por a y escribe el resultado debajo del segundo. Suma, vuelve a multiplicar por a y repite hasta el último."
                                   },
                                   {
                                       "pregunta":  "¿Qué hago si el divisor es x + 2?",
                                       "claves":  [
                                                      "x + 2",
                                                      "mas",
                                                      "negativo",
                                                      "valor de a"
                                                  ],
                                       "respuesta":  "Escribe x + 2 como x − (−2), así que a = −2. Multiplica siempre por −2 en la fila de Ruffini."
                                   },
                                   {
                                       "pregunta":  "¿Cómo leo el resultado?",
                                       "claves":  [
                                                      "resultado",
                                                      "leer",
                                                      "cociente",
                                                      "resto"
                                                  ],
                                       "respuesta":  "Si P(x) tiene grado tres, aparecen cuatro números: los tres primeros son los coeficientes del cociente, que empieza en x\u003csup\u003e2\u003c/sup\u003e, y el último es el resto."
                                   },
                                   {
                                       "pregunta":  "¿Y si el resto no es cero?",
                                       "claves":  [
                                                      "resto",
                                                      "no es cero",
                                                      "factor"
                                                  ],
                                       "respuesta":  "Si el resto no es 0, la división no es exacta y (x − a) no es factor. El cociente y el resto siguen siendo válidos."
                                   },
                                   {
                                       "pregunta":  "Dame una pista para empezar",
                                       "claves":  [
                                                      "pista",
                                                      "ayuda",
                                                      "no entiendo"
                                                  ],
                                       "respuesta":  "Primero saca a del divisor. Baja el coeficiente líder sin cambiarlo y luego multiplica por a y suma en la siguiente columna."
                                   }
                               ]
             }
};
