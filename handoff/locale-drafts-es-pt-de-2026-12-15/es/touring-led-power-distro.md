---
source_url: https://asiavisionled.com/blog/touring-led-power-distro
target_lang: es
path: /es/blog/touring-led-power-distro
source_path: /blog/touring-led-power-distro
title: "Distribución eléctrica de gira para LED, conectores Cam-Lok y presupuesto de potencia"
description: "Cómo especificar la alimentación eléctrica LED para giras: presupuesto de corriente alterna (AC), conectores Cam-Lok o de recinto y distro, frente a los valores DC del gabinete, y qué confirmar en la cotización."
noindex: true
hreflang: none
review_status: draft
not_for_indexing: true
word_qa_status: pass
sentence_qa_status: pass
glossary_exceptions: []
human_review_required: true
notes: "Borrador en español B2B general. Términos clave alineados al glosario (muro LED, pantalla LED, alquiler, gira / touring, gabinete, paso de píxel, tasa de refresco, solicitar cotización, garantía de 3 años, despacho de fábrica en 18 días). Sin enlaces externos; enlaces internos y de WhatsApp (+86-172-7666-5558) en Markdown."
---

[Inicio](/) › [Blog](/blog/) › Distribución eléctrica de gira para LED, conectores Cam-Lok y presupuesto de potencia

# Distribución eléctrica de gira para LED, conectores Cam-Lok y presupuesto de potencia

**Fecha:** 2026-11-15 | **Autor:** Asia Vision | **Categoría:** Touring

**¿Qué son una distribución eléctrica (distro) y un presupuesto de potencia para LED de gira?** Es el plan que lleva la corriente alterna desde un interruptor de compañía del recinto (company switch), un generador o una acometida local, a través de un rack de distribución y los conectores elegidos por la gira, hasta los gabinetes que forman un muro LED de alquiler. La decisión de compra no gira en torno a qué marca de fuente de alimentación va dentro de un gabinete, sino en si la solicitud de cotización (RFQ) establece la carga de corriente alterna (AC), el estándar de conector, quién suministra la distro y cómo se calculó el presupuesto, o si se deja que un voltaje DC de gabinete, una frase de «bajo consumo» o un plano eléctrico genérico de interior sustituyan un rider de espectáculo.

Esta guía está dirigida a empresas de alquiler, electricistas de gira, electricistas de producción e integradores que especifican un muro LED para conciertos, festivales o escenarios temporales. Abarca únicamente la acometida de gira, la distro y el presupuesto de potencia. El dimensionamiento de fuentes internas de gabinete y fuentes de respaldo corresponde a la [guía de fuentes de alimentación para muros LED](/blog/led-power-supply-guide). Los circuitos, el cableado y las protecciones para instalación fija se tratan en la [guía de distribución eléctrica](/blog/led-display-power-distribution-guide) y la [guía de diseño eléctrico](/blog/led-display-power-design-guide); conviene leer esas páginas por sus principios eléctricos, no copiarlas como un rider de gira. La redundancia de señal, alimentación y tarjetas receptoras para espectáculos en vivo constituye una cláusula aparte y se analiza en la [guía de redundancia para muros LED de alquiler](/blog/rental-led-wall-redundancy-live-shows). La elección del gabinete para carretera se cubre en la [guía de alquiler COB para giras](/blog/cob-rental-led-display-touring-guide).

## Por qué la potencia de gira se especifica por separado

Una gira no conecta un muro LED a un circuito de edificio diseñado específicamente para la pantalla. La alimentación puede provenir de un interruptor de compañía del recinto, un generador o una acometida local que también debe abastecer audio, iluminación y video. El conector puede ser Cam-Lok, PowerLock o un equivalente local, o bien una entrada propia del recinto que el muro nunca antes ha encontrado. El tiempo de montaje (load-in) es breve, el muro se ensambla cada día o cada semana, y la persona que firma el rider eléctrico suele no ser la misma que eligió los gabinetes. Si la RFQ solo indica un paso de píxel, un tamaño de gabinete y «alimentación incluida», el ofertante queda libre de cotizar el lado DC de un módulo y dejar la acometida, la distro, la corriente de irrupción y el adaptador de conector al sitio, o bien descubrir demasiado tarde que el muro no arranca con el servicio eléctrico asignado.

Deje establecido por escrito dónde termina el ámbito del recinto o generador y dónde comienza el ámbito del sistema LED. Un paquete completo de distro suministrado junto con el muro es un diseño; gabinetes que se conectan a una distro que la producción ya transporta es otro. Ambos enfoques pueden ser válidos; la especificación debe elegir uno y definir quién dimensiona, suministra, conecta a tierra y da soporte a ese punto de frontera.

## Qué debe incluir el presupuesto de potencia

Un presupuesto útil para gira precisa el lado AC, la condición operativa y el método de cálculo, sin copiar un folleto comercial dentro del rider:

- El suministro que el muro debe aceptar: voltaje, frecuencia, número de fases y si la fuente es una acometida del recinto, un company switch o un generador, expresado como la alimentación asignada por la producción y no como una etiqueta comercial de «bajo consumo».
- El estándar de conector que la gira o el recinto emplean realmente —Cam-Lok, PowerLock o un equivalente local identificado—, incluyendo género, código de colores o convención de cableado si el recinto ya dispone de uno, y quién suministra los adaptadores.
- Un presupuesto de potencia para el muro propuesto bajo una condición operativa declarada (un nivel de luminancia o carga de píxeles concreto, y un punto de peor escenario o blanco total si el espectáculo puede exigirlo), diferenciando potencia promedio, pico y corriente de irrupción cuando varíen.
- Cómo se construyó dicho presupuesto: cifras por gabinete o por metro cuadrado, tamaño de la matriz, cualquier factor de diversidad o coincidencia, y si los procesadores, racks de envío y extensores de fibra o cobre comparten la misma acometida.
- La propia distro: cómo se divide la acometida hacia el muro, protecciones y seccionamiento, puesta a tierra y enlace equipotencial, y cómo se tratan los cables exteriores o de escenario expuesto a la lluvia si el alquiler sale de recintos cerrados.
- Quién suministra la distro, las colas de acometida (feeder tails) y el último tramo hacia los gabinetes, así como si las versiones de interior y exterior de la misma serie comparten esos detalles —la propia página de la [S Series](/products/s-series) advierte que los detalles de bloqueo y alimentación pueden diferir entre las opciones de interior y exterior.

Este artículo no inventa una cifra de kilovatios, un amperaje Cam-Lok, una receta trifásica ni un factor de diversidad. Esos valores pertenecen al muro propuesto, al brillo previsto y al servicio asignado. Incluya el formato de la acometida del recinto o del generador en el anexo y pida al ofertante que diseñe conforme a él, en lugar de pedirle que adivine o de tratar una corriente DC de gabinete como si fuera una capacidad de acometida.

La Figura 1 muestra la parte posterior de un muro LED de gira durante el montaje: una matriz de gabinetes suspendida en proceso de cableado a un lado y técnicos realizando conexiones de energía y señal en la parte trasera de los gabinetes al otro. El último tramo desde la distro hasta esos gabinetes forma parte del presupuesto, no solo el conector en el interruptor del recinto.

![Vista dividida de la parte trasera de un muro LED de gira: equipo técnico trabajando detrás de una matriz de gabinetes suspendidos y técnicos conectando cables de energía y señal en la parte trasera de los gabinetes bajo iluminación escénica púrpura](/blog/images/daily-1115/touring-wall-rear-cabling.webp)
*Figura 1. Parte posterior de un muro LED de gira durante el cableado (biblioteca de imágenes de Asia Vision).*

## Qué publican y qué no publican las páginas de producto

Ninguna de las páginas de alquiler de Asia Vision utilizadas para trabajo en gira publica un conector Cam-Lok o PowerLock, una capacidad de acometida AC, un modelo de distro, un presupuesto en kilovatios a nivel de muro, un factor de potencia, una cifra de corriente de irrupción ni una declaración de trifásica o generador. Ese es el punto de partida de la RFQ: la interfaz AC y el presupuesto deben solicitarse y confirmarse en la cotización para la serie, el paso de píxel y la matriz propuestos. No deduzca un plan de acometida a partir del brillo, de una frase de «bajo consumo» ni de un voltaje DC publicado.

Lo que esas páginas sí publican —y que resulta relevante para elegir un gabinete de gira, no para certificar la distro— es lo siguiente. [S Series](/products/s-series) es una plataforma competitiva de alquiler para interior y exterior dirigida a eventos, escenarios, iglesias e instalaciones temporales, con SMD P1.95 / P2.6 / P2.97 / P3.91 en interior y P2.97 / P3.91 / P4.81 en exterior, módulo interior de 250 × 250 mm y módulo exterior de 250 × 500 mm, sobre una plataforma unificada de gabinetes de 500 × 500 / 500 × 1000 mm (interior sin carcasa trasera; exterior con carcasa trasera plástica). La página indica que los modelos de interior y exterior comparten sistema de control y que los detalles de cierre y alimentación pueden diferir entre versiones de interior y exterior. No publica voltaje de suministro, corriente, vataje ni conector en la tabla breve de especificaciones.

[COB ZH](/products/cob-zh) es una serie COB de gira de uso intensivo para escenarios y eventos al aire libre: P1.95 / P2.6, flip-chip COB, módulo de 250 × 250 mm, gabinete de aluminio fundido a presión de 500 × 1000 × 94 mm, tasa de refresco ≥7680 Hz, brillo de 4000 cd/m², contraste ≥10000:1, curvatura de −7.5° a +7.5° y resistencia al viento de hasta 20 m/s. La página menciona cátodo común opcional para ahorro energético y describe «bajo consumo eléctrico» de forma cualitativa. También señala que el gabinete más grande de 500 × 1000 mm reduce la cantidad de cierres, puntos de rigging y tendidos de cable por metro cuadrado. Nada de eso constituye un presupuesto AC, una especificación de distro ni un estándar de conector. [COB Z](/products/cob-z) es una serie COB de alquiler (P1.95 / P2.6, virtual opcional P0.97 / P1.3, flip chip, módulo de 250 × 250 mm, gabinete de 500 × 500 mm con arco ±5° y empalme en ángulo recto, sin carcasa trasera, tasa de refresco ≥7680 Hz, brillo de 1200 cd/m², DC 4.2 V, corriente máx. 6 A). El voltaje y la corriente publicados corresponden a la alimentación DC del gabinete, no a una acometida AC, ni a una clasificación Cam-Lok, ni a un presupuesto eléctrico de muro completo. Un brillo elevado o una alta tasa de refresco publicados son propiedades de imagen o de captación en cámara, no prueba de que la distro de la gira esté dimensionada.

La Figura 2 muestra un concierto en vivo en un estadio cubierto con una gran pantalla LED lateral, un escenario iluminado y público de pie. El muro debe arrancar y mantenerse operativo con el servicio asignado durante todo el concierto; esa es la condición bajo la cual debe redactarse el presupuesto eléctrico, no un promedio de sala de exhibición.

![Concierto en estadio cubierto visto desde las gradas, con una gran pantalla LED lateral mostrando a un guitarrista, un escenario iluminado y el público de pie sosteniendo barras luminosas](/blog/images/daily-1115/touring-live-arena-show.webp)
*Figura 2. Concierto en vivo en estadio cubierto con un muro LED de gira (biblioteca de imágenes de Asia Vision).*

## Conectores, distro y el gabinete

No existe un único conector correcto. Cam-Lok es habitual en muchas giras y recintos de Norteamérica; PowerLock y otros estándares monopolares o multipolares predominan en otras regiones; algunos edificios solo ofrecen una toma local. La especificación debe nombrar el estándar que la producción encontrará en la práctica, indicando quién provee colas o adaptadores, en lugar de asumir que la entrada de alimentación del gabinete ya coincide con ese conector. Un rack de distro que distribuye una acometida hacia circuitos protegidos para el muro puede suministrarse con el alquiler o puede ser un rack del recinto o de la producción al que se conecta la empresa LED. Cualquiera de los dos diseños funciona si queda definido por escrito, se especifica la puesta a tierra y alguien asume el alcance del último tramo hasta los gabinetes.

Lo que la especificación nunca debe hacer es tratar el lado DC del gabinete como si fuera el plan de gira. Una cifra publicada de 4.2 V y 6 A en COB Z, o una mención cualitativa de ahorro energético o «bajo consumo» en COB ZH, brinda información sobre el módulo o el gabinete, pero no indica la corriente AC en el interruptor de compañía, la irrupción al energizar un muro grande, cómo se equilibran las fases ni si las versiones de interior y exterior de una serie comparten entrada de alimentación. Si una pasarela, un procesador o un extensor de fibra comparten la misma acometida, indíquelo. Si se requieren colas de cable para exterior o escenario húmedo, indíquelo. Si se deja sin definir esa frontera, el añadido de última hora suele ser una distro, un adaptador o un servicio eléctrico sobre el que el muro no logra arrancar.

## Qué incluir en la RFQ

Una RFQ eficaz para potencia de gira declara la acometida asignada y la frontera de responsabilidad, y solicita un presupuesto concreto en lugar de una preferencia de marca:

> **Redacción sugerida para RFQ:**  
> «El ofertante indicará cómo se alimentará el muro LED propuesto desde la acometida del recinto, interruptor de compañía o generador descritos en el [anexo], incluyendo voltaje AC, frecuencia y fases, estándar de conector (por ejemplo, Cam-Lok, PowerLock o toma local designada) y si se incluyen distro, colas de acometida o adaptadores. El ofertante declarará un presupuesto de potencia para la serie, el paso de píxel y la matriz propuestos a una luminancia o carga de píxeles determinada, e identificará por separado potencia promedio, pico e irrupción cuando difieran, junto con el método de cálculo empleado. No se aceptará como presupuesto de potencia de gira un voltaje o corriente DC de gabinete, una mención cualitativa de "bajo consumo" ni un esquema genérico de circuitos de interior. Las interfaces y cargas no publicadas en la página de producto deberán confirmarse en la cotización.»

Adjunte el servicio eléctrico asignado, el conector que ya utilizan el recinto o la gira, si el muro es para interior, exterior o ambos, el tamaño de la matriz y si los procesadores y racks comparten la misma acometida. Si su electricista de producción ya fijó un límite de carga o un estándar de conector, inclúyalo en el anexo y pida al ofertante que diseñe conforme a ello. Las páginas de producto publican una garantía de 3 años y un despacho estándar de fábrica en 18 días; un paquete de distro, un adaptador específico para un recinto, un estudio de carga o una visita de puesta en marcha pueden requerir tiempo adicional, y ese plazo debe contemplarse en el cronograma del proyecto, no darse por incluido en el plazo estándar de envío.

## Cómo solicitarlo a Asia Vision

Para un muro de alquiler versátil de interior o exterior sobre una plataforma unificada de gabinetes, comience con S Series. Para un muro de gira exterior o de festivales de uso intensivo, comience con COB ZH. Para un muro COB de alquiler en escenarios interiores y eventos frente a cámara, comience con COB Z. Envíenos el tamaño del muro, si es de uso interior o exterior, la acometida asignada si ya la conoce (voltaje, fases y conector) y si necesita una distro con el alquiler o se conectará a un rack del recinto o de la producción. Confirmaremos la serie de gabinetes y, en la cotización, las opciones de alimentación, conectores o distro disponibles. No inventaremos una capacidad Cam-Lok, un presupuesto en kilovatios ni una cifra de acometida AC que no esté publicada en la página de producto. Inicie su consulta a través del [formulario de contacto](/contact).

## Preguntas frecuentes (FAQ)

**P: ¿Publican las páginas de producto de Asia Vision un conector Cam-Lok, una distro o un presupuesto de potencia a nivel de muro?**  
R: No. Las páginas de S Series, COB ZH y COB Z no publican un conector Cam-Lok o PowerLock, una capacidad de acometida AC, un modelo de distro ni un presupuesto en kilovatios a nivel de muro. Solicite la interfaz AC y un presupuesto para la matriz propuesta y confirme ambos en la cotización.

**P: ¿Un voltaje DC o una corriente máxima de gabinete publicados equivalen a un presupuesto de potencia de gira?**  
R: No. COB Z publica DC 4.2 V y una corriente máxima de 6 A como alimentación DC del gabinete. Eso no es una cifra de acometida AC, ni una clasificación Cam-Lok, ni un presupuesto para el muro completo. Del mismo modo, el cátodo común opcional y la mención de «bajo consumo» de COB ZH no constituyen un presupuesto en kilovatios.

**P: ¿Este artículo reemplaza a las guías de fuentes de alimentación o de distribución eléctrica?**  
R: No. Esta página cubre únicamente la acometida de gira, la distro y el presupuesto eléctrico del espectáculo. El dimensionamiento de fuentes de gabinete, los circuitos de instalación fija y la redundancia para eventos en vivo se especifican en sus propias guías.

**P: ¿Con qué serie conviene empezar para un muro de gira?**  
R: Utilice S Series para una plataforma versátil de alquiler interior o exterior, COB ZH para un muro de gira exterior o de festivales de uso intensivo, y COB Z para un muro COB de alquiler en escenarios interiores o frente a cámara. Confirme en la cotización los detalles de alimentación, conectores y distro para la configuración elegida.

## Fuentes

- Páginas de producto de Asia Vision: S Series, COB ZH, COB Z (especificaciones publicadas en noviembre de 2026).
- Ninguna de esas páginas publica un conector Cam-Lok o PowerLock, una capacidad de acometida AC, un modelo de distro, un presupuesto en kilovatios a nivel de muro ni cifras de corriente de irrupción o factor de potencia. COB Z publica DC 4.2 V y 6 A máx. como alimentación DC del gabinete, no como cifra de distro AC. COB ZH menciona cátodo común opcional y bajo consumo eléctrico de forma cualitativa. La página de S Series indica que los detalles de cierre y alimentación pueden diferir entre versiones de interior y exterior. Cualquier cifra de acometida, conector o presupuesto debe confirmarse en la cotización.
- Cam-Lok, PowerLock y otras tomas monopolares o de recinto son familias de conectores del sector; la elección correcta es el estándar que realmente utilizan el recinto o la gira. Verifique el servicio asignado, la puesta a tierra, los conectores y la aprobación final con el electricista de producción del proyecto y con el recinto. No trate una corriente DC de gabinete ni una afirmación de «bajo consumo» como si fueran una capacidad de acometida o de conector.

## Artículos relacionados

- [Guía de fuentes de alimentación para muros LED: voltaje, cálculo de carga y fuentes de respaldo](/blog/led-power-supply-guide)
- [Distribución eléctrica para pantallas LED: carga, circuitos y cableado](/blog/led-display-power-distribution-guide)
- [Guía de diseño eléctrico para pantallas LED para instaladores en 2026](/blog/led-display-power-design-guide)
- [Redundancia en muros LED de alquiler para espectáculos en vivo: guía 2026](/blog/rental-led-wall-redundancy-live-shows)
- [Pantalla LED COB de alquiler para giras: guía de compra 2026](/blog/cob-rental-led-display-touring-guide)

¿Está especificando un muro de gira o festival donde la acometida, el conector y el presupuesto de potencia son críticos? Envíenos las dimensiones del muro, el uso interior o exterior y la acometida asignada si dispone de ella, y le responderemos con los datos de los gabinetes y los detalles de potencia o distro que puedan confirmarse para esa configuración. [Iniciar consulta de proyecto](/contact).

---

- [Solicitar cotización](/contact)
- [WhatsApp](https://wa.me/8617276665558?text=Hi%20Asia%20Vision%21%20I%27d%20like%20help%20with%20an%20LED%20display%20project.)
