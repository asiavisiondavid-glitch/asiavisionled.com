---
source_url: https://asiavisionled.com/blog/led-display-power-distribution-3-phase-breaker-inrush-guide
target_lang: es
path: /es/blog/led-display-power-distribution-3-phase-breaker-inrush-guide
source_path: /blog/led-display-power-distribution-3-phase-breaker-inrush-guide
title: "Distribución eléctrica y carga trifásica para pantallas LED: dimensionamiento de interruptores, reducción al 80 % NEC y control de corriente de arranque | Asia Vision LED"
description: "Manual de planificación eléctrica para videowalls LED comerciales: cálculo de corriente trifásica de 400 V, conteo de circuitos derivados de 20 A con carga continua al 80 % según NEC 210.20(A) (120 V frente a 230 V) y arranque secuencial para evitar disparos por corriente de arranque."
noindex: true
hreflang: none
review_status: draft
not_for_indexing: true
word_qa_status: pass
sentence_qa_status: pass
glossary_exceptions: []
human_review_required: true
notes: "Draft only. Pending native review and David approval."
---

# Distribución eléctrica y carga trifásica para pantallas LED: dimensionamiento de interruptores, reducción al 80 % NEC y control de corriente de arranque

![Compartimento eléctrico posterior de un gabinete de pantalla LED de exterior de Asia Vision con especificaciones verificadas de corriente trifásica y reducción al 80 % NEC](/blog/images/led-display-power-distribution-3-phase-breaker-inrush-guide/led-display-power-distribution-3-phase-breaker-inrush-guide-hero_v1.jpg)
*Los alimentadores de pantallas LED comerciales y los interruptores derivados de 20 A deben dimensionarse para el 100 % de la carga pico a blanco total bajo la regla de reducción al 80 % para carga continua NEC 210.20(A) (fotografía de producto de Asia Vision).*

La instalación de un videowall LED rara vez falla durante la puesta en marcha por LEDs defectuosos; suele fallar porque el electricista del sitio dimensionó el tablero de distribución usando «vatios promedio típicos» en lugar de la **potencia pico a blanco total**, omitió la **reducción de capacidad del interruptor por carga continua** o energizó todas las fuentes de alimentación conmutadas al mismo tiempo, disparando el interruptor principal por la corriente de arranque capacitiva (*inrush*).

Con base en densidades de potencia pico verificadas en siete plataformas de pantallas de [Asia Vision Technology](https://asiavisionled.com/), esta guía detalla el cálculo exacto de corriente de línea trifásica, la asignación de circuitos derivados monofásicos de 20 A conforme a **NEC 210.20(A)** y las reglas prácticas de encendido secuencial por PLC para un **muro LED comercial estándar de 30 m²**.

## Potencia pico y corriente de línea trifásica a 400 V (muro de referencia de 30 m²)

Los alimentadores eléctricos y los interruptores automáticos principales en caja moldeada (MCCB) deben dimensionarse siempre para el **100 % de la potencia pico** (patrón de prueba en blanco total durante la calibración o señalización de emergencia), nunca para el promedio típico de video del 30 %–35 %. Para una alimentación trifásica equilibrada en estrella (`400 V` fase-fase, `230 V` fase-neutro, asumiendo un factor de potencia conservador de fuente conmutada de **FP = 0,90**):

![Estructura posterior de un videowall LED de varios gabinetes suspendido que muestra las líneas de puenteo de alimentación CA organizadas y la distribución de señal entre columnas de gabinetes](/blog/images/led-display-power-distribution-3-phase-breaker-inrush-guide/led-display-power-distribution-3-phase-breaker-inrush-guide-inline-1_v1.jpg)
*Las cadenas equilibradas de puenteo de alimentación CA entre columnas de gabinetes mantienen las cargas trifásicas L1/L2/L3 dentro de ±10 % y dentro de los límites de circuitos derivados de 20 A (fotografía de fábrica de Asia Vision).*

> **Fórmula de corriente de línea trifásica:**
> `I_línea = P_pico / (√3 × V_LL × FP) = P_pico / (1,732 × 400 V × 0,90)`

| Plataforma Asia Vision | Densidad de potencia pico | Carga pico en 30 m² | Corriente trifásica 400 V (FP 0,90) | Aplicación típica |
| :--- | :--- | :--- | :--- | :--- |
| **CV-PRO+ COB de interior** | 200 W/m² | **6,0 kW** | **9,6 A / fase** | Salas de juntas ejecutivas y salas de control 24/7 |
| **CV / X-COB de interior** | 450 W/m² | **13,5 kW** | **21,7 A / fase** | Vestíbulos corporativos y estudios de broadcast |
| [**M-PRO**](https://asiavisionled.com/products/m-pro) **/ R-PRO de interior** | 560 W/m² | **16,8 kW** | **26,9 A / fase** | Videowalls fijos comerciales y de retail |
| **D-PRO cátodo común** | 620 W/m² | **18,6 kW** | **29,8 A / fase** | Exterior con mantenimiento frontal y ahorro energético |
| **E / ZH / [COB EH-PRO](https://asiavisionled.com/products/cob-eh-pro)** | 680 W/m² | **20,4 kW** | **32,7 A / fase** | Alquiler para giras (*touring*) y COB de exterior |
| **EH alquiler de exterior** | 780 W/m² | **23,4 kW** | **37,5 A / fase** | Escenario exterior SMD de alto brillo |
| **A-Series exterior (AH4/5)** | 850 W/m² | **25,5 kW** | **40,9 A / fase** | Vallas publicitarias fijas de exterior a 5 V |

![Gráfico de datos de ingeniería 1 de Asia Vision: Potencia pico (kW) y corriente trifásica 400 V (A, FP = 0,90) para un muro LED de 30 m²](/blog/images/led-display-power-distribution-3-phase-breaker-inrush-guide/led-display-power-distribution-3-phase-breaker-inrush-guide-data-chart-1_v1.jpg)
*Gráfico de datos 1: Potencia pico (kW) y corriente trifásica 400 V (A, FP = 0,90) para un muro LED de 30 m².*

*(Nota para sitios trifásicos de 208 V en Norteamérica: la corriente de línea a `208 V` es `400 / 208 = 1,92×` mayor por fase; por ejemplo, un muro `A-Series` de 25,5 kW consume **78,6 A/fase** en trifásica de 208 V frente a **40,9 A/fase** en trifásica de 400 V).*

## Asignación de circuitos derivados de 20 A según NEC 210.20(A) (regla de carga continua al 80 %)

Debido a que los muros LED comerciales operan de forma continua durante **3 horas o más**, se clasifican legalmente como **cargas continuas**. Conforme a la **Sección 210.20(A) del NEC**, los interruptores derivados termomagnéticos estándar con capacidad nominal del 80 % deben dimensionarse al menos al **125 % de la carga continua**, lo que significa que un **interruptor de 20 A** puede transportar un máximo de **16 A continuos** (según detallan <a href="https://na.noark-electric.com/understanding-100-vs-80-rated-circuit-breaker/" rel="nofollow">NOARK Electric</a> y <a href="https://blog.se.com/datacenter/2014/06/12/clearing-confusion-80-vs-100-rated-circuit-breakers/" rel="nofollow">Schneider Electric</a>).

Aplicando `16 A` continuos con `FP = 0,90`:

- **Circuito monofásico de 20 A a 120 V**: 16 A × 120 V × 0,90 = **1,728 kW** utilizables por interruptor.
- **Circuito monofásico de 20 A a 230 V**: 16 A × 230 V × 0,90 = **3,312 kW** utilizables por interruptor.

| Plataforma Asia Vision (30 m²) | Carga pico (kW) | Mín. circuitos de 20 A @ 120 V | Mín. circuitos de 20 A @ 230 V |
| :--- | :--- | :--- | :--- |
| **CV-PRO+ (200 W/m²)** | 6,0 kW | **4 circuitos** | **2 circuitos** |
| **CV / X-COB (450 W/m²)** | 13,5 kW | **8 circuitos** | **5 circuitos** |
| **M-PRO / R-PRO (560 W/m²)** | 16,8 kW | **10 circuitos** | **6 circuitos** |
| **D-PRO CC (620 W/m²)** | 18,6 kW | **11 circuitos** | **6 circuitos** |
| **E / ZH / EH-PRO (680 W/m²)** | 20,4 kW | **12 circuitos** | **7 circuitos** |
| **EH exterior (780 W/m²)** | 23,4 kW | **14 circuitos** | **8 circuitos** |
| **A-Series AH4/5 (850 W/m²)** | 25,5 kW | **15 circuitos** | **8 circuitos** |

![Gráfico de datos de ingeniería 2 de Asia Vision: Circuitos derivados de 20 A necesarios para un muro de 30 m²: 120 V frente a 230 V (regla del 80 % NEC)](/blog/images/led-display-power-distribution-3-phase-breaker-inrush-guide/led-display-power-distribution-3-phase-breaker-inrush-guide-data-chart-2_v1.jpg)
*Gráfico de datos 2: Circuitos derivados de 20 A necesarios para un muro de 30 m²: 120 V frente a 230 V (regla del 80 % NEC).*

Siempre que la normativa eléctrica local lo permita, alimentar muros LED de gran tamaño con **208 V–240 V** en lugar de 120 V reduce casi a la mitad el número de circuitos derivados, el cableado de cobre hacia el tablero y el tamaño del cuadro de distribución.

## Equilibrio de las tres fases y prevención de disparos por corriente de arranque capacitiva

Dos salvaguardas finales de ingeniería evitan disparos intempestivos el día de la puesta en marcha:

![Compartimento eléctrico posterior abierto de un gabinete LED de exterior D-PRO de Asia Vision mostrando fuentes de alimentación conmutadas duales y placa central de distribución eléctrica](/blog/images/led-display-power-distribution-3-phase-breaker-inrush-guide/led-display-power-distribution-3-phase-breaker-inrush-guide-inline-2_v1.jpg)
*Fuentes de alimentación conmutadas duales dentro de un gabinete D-PRO de Asia Vision: los capacitores de entrada de gran capacidad en 60–120 gabinetes requieren contactores PLC de encendido escalonado secuencial de 3–5 s para evitar disparos por corriente de arranque (fotografía de producto de Asia Vision).*

1. **Equilibrar las cargas derivadas dentro de ±10 % entre L1, L2 y L3**: divida las columnas de gabinetes de manera uniforme entre las fases (por ejemplo, con 6 circuitos derivados, asigne 2 circuitos a L1, 2 a L2 y 2 a L3). Un desequilibrio severo entre fases eleva la corriente de neutro y puede disparar la protección diferencial/RCD aguas arriba.
2. **Usar contactores de encendido escalonado secuencial (intervalo de 3–5 segundos)**: cada gabinete LED contiene una fuente de alimentación conmutada con capacitores de entrada de gran capacidad. Energizar 60–120 gabinetes en el mismo milisegundo genera un breve **pico de corriente de arranque** que puede disparar interruptores estándar curva B o curva C incluso cuando la corriente en régimen permanente es baja. Especifique un **tablero de distribución eléctrico con PLC multietapa** que cierre los contactores de salida en 3–4 grupos secuenciales espaciados 3–5 segundos entre sí, combinado con **interruptores curva C o curva D** y dispositivos dedicados de protección contra sobretensiones (SPD) en instalaciones de exterior.

## Preguntas frecuentes (FAQ)

### 1. ¿Se puede dimensionar el interruptor eléctrico principal usando la potencia promedio (alrededor del 30 %–35 % del pico)?

No. Aunque la potencia promedio es correcta para estimar el **consumo mensual de electricidad**, los códigos eléctricos y la ingeniería segura exigen dimensionar alimentadores e interruptores para el **100 % de la carga pico**, de modo que una pantalla de calibración en blanco total o una creatividad comercial muy luminosa nunca dispare el interruptor.

### 2. ¿Cuántos gabinetes se pueden conectar en cadena en una sola línea de puenteo CA / PowerCON de 20 A?

Sume la potencia pico por gabinete (`Área del gabinete × W/m² pico`) y manténgase por debajo de **1.728 W** (120 V) o **3.312 W** (230 V). Por ejemplo, en `EH3.91` de 500×500 mm (`0,25 m² × 780 W/m² = 195 W/gabinete`), limite cada cadena a **8 gabinetes @ 120 V** o **16 gabinetes @ 230 V**, y nunca supere la capacidad nominal de corriente del conector de puenteo CA.

### 3. ¿Por qué pasar de A-Series (850 W/m²) a CV-PRO+ (200 W/m²) o D-PRO (620 W/m²) simplifica la obra eléctrica en sitio?

Una menor densidad de potencia pico reduce directamente los circuitos derivados necesarios y el calibre del alimentador. En un muro de 30 m² a 120 V, `D-PRO` reduce los interruptores de 20 A requeridos de **15 a 11**, mientras que `CV-PRO+` de interior solo necesita **4 circuitos**.

### 4. ¿Asia Vision suministra tableros de distribución eléctrica PLC precableados con los pedidos de muros LED?

Sí. Asia Vision puede suministrar cajas de distribución trifásicas con PLC diseñadas a medida según los kW pico exactos de su pantalla, la tensión local (`120/208 V` o `230/400 V`) y las etapas de arranque secuencial desde nuestra [fábrica en Shenzhen](https://asiavisionled.com/factory).

### Referencias de ingeniería y fuentes primarias

- [Asia Vision Technology](https://asiavisionled.com/) (https://asiavisionled.com/)
- [**M-PRO**](https://asiavisionled.com/products/m-pro) (https://asiavisionled.com/products/m-pro)
- [COB EH-PRO](https://asiavisionled.com/products/cob-eh-pro) (https://asiavisionled.com/products/cob-eh-pro)
- <a href="https://na.noark-electric.com/understanding-100-vs-80-rated-circuit-breaker/" rel="nofollow">NOARK Electric</a> (https://na.noark-electric.com/understanding-100-vs-80-rated-circuit-breaker/)
- <a href="https://blog.se.com/datacenter/2014/06/12/clearing-confusion-80-vs-100-rated-circuit-breakers/" rel="nofollow">Schneider Electric</a> (https://blog.se.com/datacenter/2014/06/12/clearing-confusion-80-vs-100-rated-circuit-breakers/)
- [Fábrica en Shenzhen](https://asiavisionled.com/factory) (https://asiavisionled.com/factory)

### Guías técnicas relacionadas

- [Pantallas LED de cátodo común frente a ánodo común: física de voltaje de doble riel, potencia pico y cálculo energético a 5 años](/blog/common-cathode-vs-common-anode-led-display-power-voltage-guide)
- [Gabinetes LED de alquiler de 500×500 mm frente a 500×1000 mm: ahorro en precio de fábrica, uniones de montaje y cálculo de flota](/blog/500x500-vs-500x1000-rental-led-cabinet-cost-rigging-guide)
- [Modo de escaneo en pantallas LED explicado (1/2S a 1/64S): ciclo de trabajo de multiplexación, brillo y compromisos del IC controlador](/blog/led-display-scan-mode-multiplexing-1-8-1-16-1-32-1-64-guide)

---

**Sobre el autor — Equipo de Ingeniería de Asia Vision Technology**
Redactado por el equipo de ingeniería de sistemas B2B de [Asia Vision Technology](https://asiavisionled.com/) (planta de fabricación de pantallas LED de 5.000 m² en Shenzhen, sala limpia COB Clase 10.000, control de calidad con prueba de envejecimiento/*burn-in* de 72 horas). Todas las densidades de potencia, geometrías de gabinete, relaciones de escaneo y precios de referencia EXW proceden de especificaciones verificadas de producción en fábrica.

### Solicitar planos de ingeniería y cotización EXW de fábrica

¿Está preparando los planos eléctricos en sitio para un próximo muro LED? Revise las especificaciones exactas de W/m² pico en los modelos de interior y exterior de Asia Vision en asiavisionled.com antes de emitir los planos para el contratista eléctrico.

- [Chatear por WhatsApp (+86 172 7666 5558)](https://wa.me/8617276665558)
- [Solicitar cotización de proyecto](https://asiavisionled.com/contact)
