---
title: "Auditoría de reflujo SMT, inspección de huecos por rayos X y manejo de componentes sensibles a la humedad (MSL) en fabricantes de pantallas LED, más allá de ISO 9001"
meta_description: "Cómo los ingenieros de calidad de proveedores B2B auditan los perfiles de reflujo de pasta de soldadura SMT, los registros de huecos por rayos X en BGA/IC, los registros de horneado y armarios secos MSL-3/4 de LED y la disciplina de sala limpia Class 10,000."
slug: auditing-led-factory-smt-reflow-x-ray-msl-moisture-control-guide
target_lang: es
path: /es/blog/auditing-led-factory-smt-reflow-x-ray-msl-moisture-control-guide
source_url: https://asiavisionled.com/blog/auditing-led-factory-smt-reflow-x-ray-msl-moisture-control-guide
noindex: true
hreflang: none
review_status: draft
not_for_indexing: true
word_qa_status: pass
sentence_qa_status: pass
glossary_exceptions: []
human_review_required: true
notes: "Borrador de traducción automática al español B2B neutro; requiere revisión humana antes de publicar. Despacho de fábrica en 18 días tras la confirmación del pedido (despacho, no llegada). ISO 9001:2015 es una certificación; fundada en 2021. Sala limpia Class 10,000. Control por defecto NovaStar. El número exacto de líneas SMT/IC y los intervalos de muestreo por rayos X de terceros se confirman por proyecto (por confirmar). Imágenes conservadas con sus URL originales."
---

# Auditoría de reflujo SMT, inspección de huecos por rayos X y manejo de componentes sensibles a la humedad (MSL) en fabricantes de pantallas LED, más allá de ISO 9001

![Zona de envejecimiento y ensamblaje de pantallas LED en la planta de fabricación de Shenzhen](https://asiavisionled.com/images/blog/batch27/10_auditing-led-factory-smt-reflow-x-ray-msl-moisture-control-guide_hero_v1.webp)

> **Resumen de ingeniería y alcance:** cómo los ingenieros de calidad de proveedores B2B auditan los perfiles de reflujo de pasta de soldadura SMT, los registros de huecos por rayos X en BGA/IC, los registros de horneado y armarios secos MSL-3/4 de LED y la disciplina de sala limpia Class 10,000.

2026-11-30 | Por David | Auditoría de proveedores

**Respuesta rápida:** un certificado ISO 9001:2015 enmarcado confirma que una fábrica cuenta con un sistema de calidad documentado; no demuestra que sus hornos de tecnología de montaje superficial (SMT), sus bobinas de LED sensibles a la humedad o sus zonas de bonding flip-chip funcionen bajo control. En una auditoría técnica de fábrica, los ingenieros de calidad de proveedores (SQE) deben revisar cuatro registros de proceso principales: **(1) perfiles térmicos de reflujo sin plomo SAC305 (pico de 235–250 °C, 45–75 s de tiempo sobre liquidus), (2) registros de inspección automática de pasta de soldadura (SPI) y de huecos de soldadura por rayos X en los circuitos integrados de control, (3) registros de armarios secos y horneado de nivel de sensibilidad a la humedad (MSL-3/4) según IPC/JEDEC J-STD-033, y (4) registros de partículas de la sala limpia Class 10,000 y de pulseras antiestáticas ESD.**

Nuestra [guía de burn-in de 72 horas y FAT previa al envío](https://asiavisionled.com/blog/led-display-factory-acceptance-test-72h-burn-in-packing-guide) cubre el envejecimiento de la pantalla terminada y el embalaje de exportación; sin embargo, la disciplina de ensamblaje SMT y COB aguas arriba determina si aparecen píxeles muertos o fallos de driver tipo «oruga» (caterpillar) entre 6 y 18 meses después de la instalación.

*Límite de divulgación de fábrica:* las [instalaciones de 5.000 m² de Asia Vision Technology en Shenzhen](https://asiavisionled.com/factory) operan con gestión de calidad ISO 9001:2015, SPI automatizada, soldadura por reflujo sin plomo, una sala limpia antiestática COB **Class 10,000** con AOI y envejecimiento burn-in de 72 horas, con un plan de **18 días de despacho desde fábrica tras la confirmación del pedido** para las líneas estándar. El número exacto de líneas SMT/IC internas y los intervalos de muestreo por rayos X de terceros se confirman en cada auditoría de proyecto y en la Proforma Invoice escrita, y no se generalizan a todas las configuraciones a medida (por confirmar).

## 1. Por qué el papeleo ISO 9001 no detecta los fallos tempranos de los LED

Las auditorías ISO 9001 verifican que existan procedimientos y que se archiven registros, no que las tolerancias térmicas de reflujo sean lo bastante estrictas para proteger los microscópicos encapsulados LED. Dos fábricas pueden tener certificados ISO 9001:2015 y, aun así, producir tasas de fallo en campo muy distintas:

- **Soldadura fría y «tombstoning»:** un mal control del volumen de pasta de soldadura o una zona de reflujo con calentamiento insuficiente dejan uniones marginales en circuitos integrados de control de paso fino; superan el primer encendido, pero se agrietan con los ciclos térmicos.
- **Delaminación por humedad («popcorning»):** los encapsulados LED expuestos al aire húmedo de la fábrica más allá de su vida útil de exposición (floor life) MSL absorben humedad; al entrar en un horno de reflujo a 245 °C, el vapor atrapado se expande y fractura la unión interna del chip o la lente de silicona.

![Conjunto trasero de cabinets de pantallas LED preparado para verificación de calidad en la planta](https://asiavisionled.com/images/blog/batch27/10_auditing-led-factory-smt-reflow-x-ray-msl-moisture-control-guide_photo1_v1.webp)
*Conjunto trasero de cabinets de pantallas LED preparado para verificación de calidad en la planta*

## 2. Auditoría del perfil térmico de reflujo sin plomo (SAC305)

Pida al ingeniero de procesos SMT de la fábrica que presente los **últimos 30 días de ejecuciones reales del perfilador de reflujo** (trazas de termopares KIC fijadas a una PCB real de módulo LED, no un póster genérico de pared).

![Referencia de ingeniería: auditoría del perfil térmico de reflujo SMT sin plomo (SAC305)](https://asiavisionled.com/images/blog/batch27/10_auditing-led-factory-smt-reflow-x-ray-msl-moisture-control-guide_chart1_v1.webp)
*Referencia de ingeniería: auditoría del perfil térmico de reflujo SMT sin plomo (SAC305)*

| Punto de control del reflujo | Ventana de ingeniería objetivo (SAC305) | Aspecto del fallo fuera de especificación | Acción de verificación del auditor |
| :--- | :--- | :--- | :--- |
| **Velocidad de rampa de precalentamiento** | 1,0–2,5 °C/s | El choque térmico agrieta los encapsulados cerámicos/LED | Inspeccionar la pendiente en la gráfica KIC de 40 °C a 150 °C |
| **Zona de mantenimiento (150–200 °C)** | 60–120 segundos | El flux no se activa; bolas de soldadura y puentes | Verificar ΔT entre el centro y el borde de la PCB (<5 °C) |
| **Tiempo sobre liquidus (217 °C)** | 45–75 segundos | <40 s = uniones frías; >90 s = crecimiento intermetálico excesivo | Comprobar el valor exacto de TAL en el resumen del perfilador |
| **Temperatura pico** | 235–250 °C (límite del LED ~255–260 °C) | >260 °C amarillea el encapsulante o daña el chip LED | Confirmar que el pico se mantiene claramente por debajo del máximo de la hoja de datos del LED |

Verifique también la **inspección automática de pasta de soldadura (SPI)** antes del montaje: se debe comprobar la repetibilidad de volumen, área y altura de las aperturas de la plantilla de pasta antes de que los componentes lleguen a tocar la placa.

## 3. Inspección de huecos por rayos X y AOI más allá de la inspección visual

La inspección óptica automática (AOI) detecta LED torcidos, resistencias ausentes y puentes de soldadura superficiales, pero no puede ver bajo los circuitos integrados de control QFN ni bajo las almohadillas flip-chip.

- **Muestreo de huecos de soldadura por rayos X:** en series interiores de paso fino (como la [serie M-PRO](https://asiavisionled.com/products/m-pro) y la [serie RH-PRO COB](https://asiavisionled.com/products/rh-pro-cob)), pregunte si la fábrica realiza inspección por rayos X en lotes nuevos de PCB o en las almohadillas térmicas de los circuitos integrados de control. Según las directrices IPC-A-610, un exceso de huecos (>25 %–30 % en almohadillas térmicas) limita la disipación de calor y provoca el apagado térmico prematuro del circuito integrado.
- **Bloqueo por inspección del primer artículo (FAI):** verifique que se complete una hoja de aprobación FAI en cada cambio de bobina, de modo que no pueda cargarse a mitad de producción un valor de resistencia incorrecto o un bin de longitud de onda de LED equivocado.

![Muro de inspección de uniformidad y defectos a pantalla completa en la zona de calidad de la fábrica](https://asiavisionled.com/images/blog/batch27/10_auditing-led-factory-smt-reflow-x-ray-msl-moisture-control-guide_photo2_v1.webp)
*Muro de inspección de uniformidad y defectos a pantalla completa en la zona de calidad de la fábrica*

## 4. Manejo de componentes sensibles a la humedad MSL-3 / MSL-4 y registros de armarios secos

Las lámparas LED de montaje superficial suelen clasificarse como **MSL 3 (168 horas de floor life)** o **MSL 4 (72 horas de floor life)** a ≤30 °C / 60 % HR según IPC/JEDEC J-STD-033. Una vez abierta la bolsa de aluminio sellada al vacío, comienza la cuenta atrás.

![Referencia de ingeniería: límites de floor life MSL según IPC/JEDEC J-STD-033 antes del horneado](https://asiavisionled.com/images/blog/batch27/10_auditing-led-factory-smt-reflow-x-ray-msl-moisture-control-guide_chart2_v1.webp)
*Referencia de ingeniería: límites de floor life MSL según IPC/JEDEC J-STD-033 antes del horneado*

### Cinco comprobaciones físicas en la planta SMT

1. **Tarjetas indicadoras de humedad (HIC):** abra una bolsa recién sellada de una bobina de LED y confirme que los puntos indicadores libres de cobalto del 5 %/10 %/60 % estén secos (azules, sin virar).
2. **Etiquetas de hora de apertura de la bolsa:** cada bobina parcial en un carro de alimentadores debe llevar una marca de hora manuscrita o con código de barras que indique cuándo se abrió.
3. **Higrómetros de armarios secos (<5 % HR):** revise los higrómetros digitales calibrados dentro de armarios secos de nitrógeno o desecante, no de estantes de almacenamiento sin alimentación.
4. **Registros de horneado controlado:** las bobinas que superen los límites de floor life deben hornearse a baja temperatura controlada (por ejemplo, 60–70 °C durante 24–48 horas según la especificación del fabricante del LED) antes del reflujo; nunca con calor elevado que derrita las bobinas de plástico.
5. **Disciplina de sala limpia Class 10,000 y ESD:** en líneas COB flip-chip, verifique las esclusas de entrada de la sala limpia **Class 10,000**, los registros diarios del contador de partículas y los registros en tiempo real del comprobador de pulseras/calzado ESD en cada puesto de trabajo.

## 5. Lista de verificación de auditoría SMT y MSL en fábrica para SQE

1. **Registros SPI y de reflujo:** solicite los archivos de perfiles térmicos KIC de 30 días para el espesor de PCB exacto que va a comprar.
2. **Trazabilidad de bobinas MSL:** compruebe al azar 5 bobinas de LED abiertas en alimentadores activos: etiquetas de hora de apertura y almacenamiento en armario seco con <5 % HR.
3. **Registros AOI y rayos X:** inspeccione los registros de Pareto de defectos (tendencias de defectos en ppm) y las imágenes de rayos X de las almohadillas de los circuitos integrados de control.
4. **Registros de sala limpia Class 10,000:** revise los recuentos de partículas, las gráficas de temperatura/HR y la verificación de puesta a tierra ESD.
5. **Alineación de controlador y repuestos:** confirme la coincidencia del firmware de las tarjetas receptoras **NovaStar** (o Colorlight/Brompton según el proyecto) y el envejecimiento, durante el burn-in de 72 horas, de módulos de repuesto opcionales de pago del 3 %–5 % del mismo lote.

## Relación entre las auditorías de proceso, las gamas de producto y la aprobación previa al envío

Cuando los ingenieros de calidad de proveedores (SQE) auditan los **perfiles de reflujo SMT**, la **inspección de huecos por rayos X** y el **horneado de LED sensibles a la humedad MSL**, el objetivo no es solo recopilar certificados ISO 9001:2015, sino verificar que la disciplina de proceso corresponda a la serie de pantallas concreta que se adquiere.

En la [fábrica de 5.000 m² de Asia Vision en Shenzhen](https://asiavisionled.com/factory), los controles de fabricación se ajustan directamente a la arquitectura del producto:

- **Ensamblaje COB en sala limpia ([RH-PRO COB](https://asiavisionled.com/products/rh-pro-cob), [COB CV-PRO](https://asiavisionled.com/products/cob-cv-pro), [COB Z](https://asiavisionled.com/products/cob-z)):** el bonding de chips flip-chip y la encapsulación óptica se realizan dentro de una **sala limpia Class 10,000**, con inspección óptica automática (AOI) y controles ESD para evitar la contaminación microscópica por partículas bajo la capa de resina.
- **Reflujo SMD / GOB y disciplina MSL ([M-PRO](https://asiavisionled.com/products/m-pro), [D-PRO](https://asiavisionled.com/products/d-pro)):** las bobinas de LED abiertas se controlan mediante almacenamiento en seco de baja humedad y protocolos de horneado MSL antes de la soldadura por reflujo sin plomo, para evitar grietas en el encapsulado inducidas por humedad durante el aumento térmico.
- **Burn-in de 72 horas y verificación de control:** cada pantalla terminada pasa por 72 horas de envejecimiento continuo, calibración de croma/brillo y verificación de tarjetas receptoras **NovaStar** (marca de sistema de control por defecto confirmada de Asia Vision; Colorlight o Brompton compatibles según la especificación del proyecto) antes del **despacho de fábrica en 18 días tras la confirmación del pedido**.

## Por qué el análisis de huecos por rayos X importa en muros de paso fino de alta densidad

En pantallas interiores de paso fino como [RH-PRO COB](https://asiavisionled.com/products/rh-pro-cob) y [COB CV-PRO](https://asiavisionled.com/products/cob-cv-pro), las almohadillas térmicas y las patillas de los circuitos integrados de control de paso fino quedan ocultas bajo los encapsulados de los componentes, donde las cámaras AOI no pueden verlas. La **inspección por rayos X** revela huecos de soldadura atrapados causados por curvas de mantenimiento de reflujo inadecuadas o por pasta de soldadura contaminada por humedad, y detecta defectos latentes de resistencia térmica en la planta antes de que los cabinets entren en el envejecimiento burn-in de 72 horas.

## Solicitud de evidencias SQE en 5 puntos antes de liberar el depósito de su PO

1. **Solicite registros de reflujo y SPI con marca de hora:** verifique la inspección automática de pasta de soldadura (SPI) y las temperaturas de las zonas de reflujo sin plomo correspondientes a su semana de producción.
2. **Audite los registros de higrómetros de armarios secos MSL:** confirme la humedad relativa (<5 %–10 % HR) y las etiquetas de seguimiento de floor life en las bobinas de LED activas.
3. **Inspeccione los controles de partículas y ESD de la sala limpia Class 10,000:** en pedidos COB, verifique los registros de vestimenta de sala limpia y de pruebas de pulseras antiestáticas.
4. **Verifique los informes de envejecimiento de 72 horas y de píxeles muertos:** vincule el pago del saldo previo al envío a la finalización documentada del burn-in de 72 horas y a fotos de uniformidad en escala de grises baja.
5. **Fije repuestos opcionales de pago del mismo lote:** incluya en su PI escrita un `3 %–5 %` de módulos de repuesto opcionales de pago del mismo lote de producción SMT/COB.

---

## Preguntas frecuentes (FAQ)

**¿Por qué el control de humedad MSL es más crítico en las pantallas LED que en las PCB de consumo estándar?**

Los encapsulados LED utilizan lentes porosas de silicona o epoxi unidas a diminutos marcos de conexión de oro/cobre. La humedad absorbida se vaporiza violentamente a las temperaturas de reflujo de 245 °C y genera microfisuras que permiten que la humedad mate píxeles lentamente, meses después de la entrega marítima.

**¿Qué clase de sala limpia utiliza Asia Vision para la fabricación COB?**

Las instalaciones de Asia Vision en Shenzhen operan una sala limpia antiestática Class 10,000 para el bonding COB flip-chip y la inspección AOI, junto con un laboratorio de envejecimiento burn-in de 72 horas.

**¿Deben los compradores auditar los registros de proceso SMT aunque el proveedor realice una prueba burn-in de 72 horas?**

Sí. Un burn-in de 72 horas detecta los fallos inmediatos de mortalidad infantil, pero los huecos de soldadura límite o la microdelaminación MSL suelen superar las 72 horas y fallar entre 6 y 18 meses después, bajo los ciclos térmicos del sitio de instalación.

**¿Pueden los compradores solicitar una visita en vídeo en directo o una auditoría SQE de terceros antes de pagar el depósito de producción?**

Sí. Los compradores pueden programar una visita presencial o un recorrido en vídeo en directo por nuestra planta de 5.000 m² en Shenzhen y alinear puertas de inspección específicas en la Proforma Invoice escrita, antes de nuestro ciclo de despacho de fábrica de 18 días tras la confirmación del pedido.

## Referencias verificadas y enlaces de ingeniería

- [Fábrica de Asia Vision en Shenzhen](https://asiavisionled.com/factory)
- [Verificación previa al envío de pantallas LED: guía de burn-in de 72 horas y FAT](https://asiavisionled.com/blog/led-display-factory-acceptance-test-72h-burn-in-packing-guide)
- [Serie RH-PRO COB](https://asiavisionled.com/products/rh-pro-cob) | [Serie M-PRO](https://asiavisionled.com/products/m-pro) | [Las 12 series de producto de Asia Vision](https://asiavisionled.com/products-v2)

---

**¿Va a programar una auditoría técnica de calidad de fábrica SMT y COB?** Contacte con el [equipo de ingeniería de Asia Vision](https://asiavisionled.com/products-v2) o consulte las capacidades de nuestra [fábrica de Shenzhen](https://asiavisionled.com/factory) para solicitar listas de verificación de calidad de muestra, registros de burn-in y especificaciones formales de PI.

### 5. ¿Cómo encaja el despacho de fábrica en 18 días de Asia Vision con el burn-in de 72 horas y el OQC?

El **despacho de fábrica en 18 días** confirmado de Asia Vision desde Shenzhen integra IQC, producción SMT/COB, envejecimiento burn-in continuo de 72 horas, calibración y embalaje final con OQC en un flujo de trabajo de fábrica unificado, tras la confirmación del pedido y la recepción del depósito (sin incluir el transporte marítimo o aéreo). Auditar los perfiles de reflujo SMT, la disciplina de armarios secos MSL y los controles de la **sala limpia Class 10,000** ofrece a los compradores B2B un aseguramiento de fabricación verificable más allá de los certificados de calidad genéricos. Exigir registros SPI de pasta de soldadura con marca de hora, umbrales de huecos por rayos X y fotos de uniformidad del burn-in de 72 horas antes del **despacho de fábrica en 18 días** garantiza que cada cabinet llegue listo para un funcionamiento comercial fiable de varios años. La combinación de perfiles de temperatura de reflujo SMT documentados, comprobaciones de huecos BGA por rayos X, registros de armarios secos MSL y disciplina de **sala limpia Class 10,000** proporciona a los ingenieros de compras una prueba verificable de la calidad de fabricación antes del pago final. Documentar estas puertas de fabricación en su Proforma Invoice escrita, junto con el hardware de control **NovaStar** por defecto y un `3 %–5 %` de repuestos opcionales de pago del mismo lote, asegura la fiabilidad a largo plazo en cada instalación LED comercial y en despliegues multisitio.

---

## Fuentes y lecturas adicionales

- [Asia Vision — Fábrica de Shenzhen (5.000 m² y sala limpia Class 10,000)](https://asiavisionled.com/factory)
- [Asia Vision — Serie insignia de paso fino RH-PRO COB](https://asiavisionled.com/products/rh-pro-cob)
- [Asia Vision — Serie interior de paso pequeño M-PRO 16:9](https://asiavisionled.com/products/m-pro)
- [Asia Vision — Serie de exterior con servicio frontal D-PRO](https://asiavisionled.com/products/d-pro)

## Artículos relacionados

- [Guía de auditoría de fábricas de pantallas LED](https://asiavisionled.com/blog/factory-audit-guide)
- [Guía de trazabilidad de componentes de pantallas LED](https://asiavisionled.com/blog/component-traceability)
- [Guía de prueba de aceptación en fábrica (FAT) de pantallas LED](https://asiavisionled.com/blog/led-display-factory-acceptance-test-72h-burn-in-packing-guide)

## Sobre el autor

**David · Co-Founder** — [Asia Vision Technology](https://asiavisionled.com/factory), fabricante de pantallas LED con sede en Shenzhen, fundada en 2021. Revisa cotizaciones de fábrica, condiciones de la Proforma Invoice (PI), documentación técnica y logística de exportación para compradores B2B e integradores AV de todo el mundo. Teléfono: +86-172-7666-5558.

## Solicite una cotización de proyecto

¿Listo para fijar las especificaciones técnicas, los plazos de fábrica y las condiciones comerciales de su próximo proyecto de videowall LED? Contacte con el [equipo de ingeniería y exportación de Asia Vision](https://asiavisionled.com/contact) con su paso de píxel objetivo, dimensiones de pantalla, entorno de montaje y puerto de destino para recibir una cotización de fábrica detallada en 24 horas.

### Solicite una especificación de fábrica y una cotización

Envíe a Asia Vision Technology el tamaño del muro, el paso de píxel, la distancia de visualización y el entorno de instalación. La producción estándar en la fábrica de 5.000 m² de Shenzhen incluye un burn-in de 72 horas y despacho de fábrica en 18 días tras la confirmación del pedido.

- [Solicitar cotización de ingeniería](https://asiavisionled.com/contact)
- [Chatear por WhatsApp](https://wa.me/8617276665558)
