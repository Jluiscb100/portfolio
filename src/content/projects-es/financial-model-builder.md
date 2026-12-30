---
title: "Financial Model Builder"
summary: "Captura tus supuestos y obtén un modelo de tres estados enlazados, con escenarios, un Excel con fórmulas vivas y un reporte en PDF."
question: "Con tus supuestos, ¿cómo se ven los tres estados financieros, año por año?"
appNote: "La app está en inglés. Úsala en computadora; en el celular solo sirve para consultar."
dataNote: "Los supuestos los pones tú. Las cifras de los ejemplos son ilustrativas y no tienen fuente. No se usan datos de ningún empleador. La app no tiene cuentas ni base de datos: para conservar tu trabajo, descarga el archivo del modelo."
disclaimer: "Es una herramienta educativa. No es asesoría de inversión, financiera, fiscal ni contable, y no considera tu situación particular. Una proyección muestra lo que producen los supuestos, no lo que se espera que pase."
coverAlt: "El Financial Model Builder con el ejemplo de la cadena de cafeterías: las comprobaciones, las frases que leen el resultado y las primeras métricas por año."
screenshots:
  - alt: "La pestaña Summary con el ejemplo de la cadena de cafeterías: las comprobaciones, las frases que leen el resultado, las métricas por año, los tres escenarios lado a lado y las gráficas."
    caption: "El ejemplo de la cadena de cafeterías en una sola página."
  - alt: "El estado de resultados del ejemplo, de 2024 a 2031, con una línea punteada entre la historia y la proyección."
    caption: "El estado de resultados: tres años de historia y cinco proyectados."
  - alt: "El balance del ejemplo, de 2024 a 2031. El último renglón, activos menos pasivos y capital, es cero todos los años."
    caption: "El balance, con su comprobación en el último renglón."
  - alt: "El flujo de efectivo del ejemplo, de 2024 a 2031: actividades de operación, inversión y financiamiento, y el cambio en efectivo."
    caption: "El flujo de efectivo, hasta el cambio en efectivo."
  - alt: "La pestaña Scenarios: inflación de costos, crecimiento de tazas vendidas y precio por taza, cada uno con un renglón para los casos Base, Best y Worst y el renglón que usa el modelo."
    caption: "Tres supuestos, cada uno con un caso base, uno mejor y uno peor."
  - alt: "El libro descargado, abierto en Excel, en la hoja del estado de resultados. Está seleccionada la depreciación de 2031 y la barra de fórmulas muestra que viene de la hoja Fixed assets."
    caption: "El Excel descargado: la celda seleccionada es una fórmula, no un número tecleado."
---

## Cómo funciona

Piensa en tres engranes conectados: si giras uno, los otros dos se mueven. Con el estado de resultados, el balance y el flujo de efectivo pasa lo mismo. Cambias un supuesto de ventas y la utilidad, el efectivo y el balance tienen que seguirlo.

Empiezas con uno de tres ejemplos (una cadena de cafeterías, una de gimnasios o una empresa de software por suscripción), con un modelo en blanco o con un archivo que ya guardaste. Después eliges cómo se comporta cada renglón.

- **Ingresos:** volumen y precio, participación de mercado, capacidad instalada, clientes con cancelaciones, una tasa de crecimiento o captura directa.
- **Costos:** por unidad, como porcentaje de los ingresos, un monto fijo, por unidad de capacidad o gastos de preapertura.

La app proyecta de 5 a 10 años, con hasta 3 años de historia. Cada regla se escribe una vez y se usa dos: Python la calcula en pantalla y Excel la recibe como fórmula viva. Las pruebas recalculan los libros de los ejemplos y comparan cada renglón con la app.

## Qué muestra

Ves los tres estados, los escenarios y las comprobaciones que te dicen si el modelo cuadra. Puedes seguir una cifra hasta su origen. Si continuar daría un número equivocado, la app se detiene y te dice por qué. Mientras falte algo, una lista te dice qué es y te lleva a donde se captura.

El modelo te lo llevas de dos formas. El Excel conserva sus fórmulas, con todas las cédulas en una hoja o cada una en la suya. El reporte en PDF sale con el código de colores de los números o todo en negro.

## Límites

El modelo trabaja por año, así que no muestra si falta efectivo a la mitad de uno. Está hecho para empresas no financieras: un banco o una aseguradora necesitan otra estructura. No incluye participaciones no controladoras ni inversiones en asociadas. Los demás límites están en la metodología de la app.
