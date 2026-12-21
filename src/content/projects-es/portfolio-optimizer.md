---
title: "Portfolio Optimizer"
summary: "Elige un conjunto de activos y compara cinco formas de armar un portafolio con ellos, con la respuesta primero y las cuentas a la vista."
question: "Con los mismos activos, ¿qué te dice cada forma de armar un portafolio?"
appNote: "La app está en inglés."
dataNote: "Los precios son cierres diarios ajustados de Yahoo Finance, leídos con la librería de código abierto yfinance. Pueden traer errores o retrasos. El ejemplo abre con una copia guardada de sus precios. No se usan datos de ningún empleador."
disclaimer: "Contenido educativo. No constituye recomendación de inversión ni considera la situación particular de quien lo lee. Los ejemplos usan instrumentos reales únicamente para ilustrar el método."
coverAlt: "El Portfolio Optimizer con su ejemplo precargado: diez activos a la izquierda, la frase que lee el resultado y la tabla que compara los cinco métodos."
screenshots:
  - alt: "El ejemplo precargado en la pestaña Comparison: la respuesta en una frase, la tabla comparativa y la frontera eficiente con cada método marcado."
    caption: "Los cinco métodos lado a lado, con el ejemplo."
  - alt: "La pestaña Risk: cuánto del riesgo de cada portafolio viene de cada activo."
    caption: "De dónde viene el riesgo de cada portafolio."
  - alt: "La pestaña Returns: el crecimiento de 1 dólar con cada método durante el periodo."
    caption: "Crecimiento de 1 dólar con cada método durante el periodo."
  - alt: "La respuesta y la tabla comparativa en un celular."
    caption: "La misma respuesta en el celular."
---

## Cómo funciona

Piensa en una receta: los mismos ingredientes en proporciones distintas dan un platillo distinto. Aquí los ingredientes son tus activos, y el método decide las proporciones.

Eliges hasta 30 acciones, ETF o criptomonedas que coticen en dólares, y un periodo. La app arma cinco portafolios con ellos. Ningún método es "el mejor": cada uno responde una pregunta distinta.

- **Ponderación igual:** ¿y si cada activo recibe la misma parte?
- **Mínima varianza:** ¿qué mezcla se mueve menos?
- **Sharpe máximo:** ¿qué mezcla dio más rendimiento por el riesgo que tomó?
- **Paridad de riesgo:** ¿qué mezcla hace que cada activo aporte el mismo riesgo?
- **Volatilidad inversa:** ¿y si los activos más tranquilos reciben una parte mayor?

Los cinco usan la misma historia de precios, así que las diferencias vienen del método y no de los datos.

Con los precios diarios, la app estima el rendimiento promedio de cada activo y cómo se mueven entre sí. Mínima varianza y Sharpe máximo los resuelve un optimizador, sin ventas en corto y con todo el dinero invertido, bajo el peso máximo por activo que tú fijes. Cada cifra en pantalla la calcula el código, y la pestaña Methodology muestra cada fórmula y cada supuesto.

## Qué muestra

Los cinco portafolios quedan lado a lado, para que veas qué entrega cada uno y qué cuesta. Unas frases arriba leen el resultado por ti: qué método ganó más por encima del efectivo para el riesgo que tomó, y qué mezcla fue la más estable. Debajo, una tabla compara los cinco en rendimiento, volatilidad, Sharpe, concentración, y VaR y CVaR a un día.

Siete pestañas van más a fondo: la frontera eficiente con cada método marcado, las ponderaciones, de dónde viene el riesgo, los insumos, los datos con descargas en CSV, el crecimiento de 1 dólar con su caída más profunda, y la metodología. Tu selección vive en la dirección de la página, así que un enlace abre la misma vista para otra persona.

## Límites y siguientes pasos

La app describe el pasado. Los portafolios se arman y se miden sobre el mismo periodo, así que muestran lo que habría funcionado entonces. No son un pronóstico.

No incluye comisiones, impuestos ni costos de operación, así que un portafolio real habría ganado menos. Solo se pueden elegir activos que siguen cotizando hoy, lo que deja fuera a las empresas que quebraron. Los resultados pueden cambiar mucho según el periodo que elijas, sobre todo en Sharpe máximo.

Lo que sigue: estoy juntando la retroalimentación de sus primeros usuarios para decidir qué debe hacer una segunda versión.
