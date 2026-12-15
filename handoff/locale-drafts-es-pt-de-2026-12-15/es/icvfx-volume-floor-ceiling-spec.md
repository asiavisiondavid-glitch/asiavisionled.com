---
title: "Especificación de piso y techo LED para volúmenes ICVFX"
meta_description: "Cómo especificar pantallas LED de piso y techo en un volumen ICVFX: carga estructural, pixel pitch, control de reflejos y qué confirmar en la cotización cuando las fichas no publican esos datos."
slug: icvfx-volume-floor-ceiling-spec
target_lang: es
path: /es/blog/icvfx-volume-floor-ceiling-spec
source_url: https://asiavisionled.com/blog/icvfx-volume-floor-ceiling-spec
noindex: true
hreflang: none
review_status: draft
not_for_indexing: true
word_qa_status: pass
sentence_qa_status: pass
glossary_exceptions: []
human_review_required: true
notes: "Borrador en español B2B neutro. Se precisó el plazo estándar como 18 días de despacho desde fábrica tras la confirmación del pedido y la garantía de 3 años; se conservaron todas las secciones, figuras, preguntas frecuentes, fuentes y enlaces internos."
---

![Volumen LED con fondo curvo de hielo y montaña, pantalla LED de techo rectangular, piso blanco, dolly de cámara y motonieve en set](/blog/images/daily-1113/icvfx-top-volume-ceiling.webp)
*Volumen LED de estilo ICVFX con panel de techo, piso y pared curva (archivo de imágenes de Asia Vision).*

# Especificación de piso y techo LED para volúmenes ICVFX

**Fecha:** 2026-11-13 | **Autor:** David · Co-Founder | **Categoría:** XR

**¿Qué es una especificación de piso y techo LED para un volumen ICVFX?** Es la parte del pliego de producción virtual que define las superficies LED situadas debajo del talento y sobre el set —su carga estructural, su *pixel pitch* y el control de reflejos— en lugar de centrarse únicamente en la pared de fondo. Los volúmenes de efectos visuales en cámara (ICVFX) suelen describirse solo como una pared; sin embargo, la cámara también capta el piso y con frecuencia el techo; la luz de esas superficies rebota sobre vestuario, vehículos y lentes; y sobre el piso circulan personas, *dollies* y en ocasiones vehículos. La decisión de compra consiste en especificar esas superficies como elementos de ingeniería o tratarlas como un añadido posterior al paquete de la pared.

Esta guía está dirigida a supervisores de producción virtual, constructores de estudios y empresas de alquiler que especifican un volumen con piso, techo o ambos. No es otra introducción general a XR. La pared como sistema se trata en la [especificación de pared LED XR](/blog/xr-virtual-production-led-wall-spec) y en la [guía LED de producción virtual](/blog/virtual-production-led-guide). Un volumen ya completado se documenta en el [caso de volumen XR](/blog/case-xr-virtual-production-led-volume). El parpadeo en cámara y el remapeo multicámara corresponden a la [guía de parpadeo en cámara](/blog/led-display-camera-flicker-guide) y al [artículo de remapeo de fotogramas](/blog/xr-led-wall-multi-camera-frame-remapping). Utilice esas páginas para la pared, las cámaras y la planta técnica; utilice esta página para el piso y el techo.

## Por qué el piso y el techo se especifican por separado

El piso de un volumen cumple dos funciones que una pared no tiene. Debe soportar una carga viva —operadores, talento, pedestales de cámara, *sliders* y, en algunos estudios, vehículos o decorados prácticos— y a la vez ser una superficie de imagen visible para la cámara, incluidos los reflejos. Un techo o plafón debe colgarse de forma segura desde la parrilla (*grid*) o una estructura dedicada, y suele aportar el cielo, una fuente difusa o un rebote lumínico que la pared por sí sola no ofrece. Si la RFQ únicamente indica las dimensiones y el *pitch* de la pared, el licitante queda libre de omitir un piso transitable, proponer un ciclorama pintado donde usted esperaba LED o colgar un techo que nunca se verificó frente a la capacidad de la parrilla.

Indique por escrito si el piso será LED, decorado físico o mixto; si el techo será LED, solo iluminación o mixto; y cuánto se extiende cada superficie respecto de la pared. Un piso parcial o un panel de techo acotado puede ser la solución correcta, pero debe ser una decisión de diseño y no un vacío en los planos.

## Carga: qué debe soportar el piso y qué debe colgar del techo

Ninguna de las páginas de alquiler de Asia Vision utilizadas para volúmenes publica una clasificación de carga viva de piso, una carga puntual para pedestal o vehículo, una carga de suspensión de techo ni una altura de apilamiento autorizada para un arreglo transitable. Esos valores deben solicitarse y confirmarse en la cotización para la construcción propuesta o, con mayor frecuencia, ser calculados por un ingeniero calificado a partir de los datos de gabinete y los criterios estructurales del estudio. Este artículo no inventa cifras de kilonewtons ni de kilogramos por metro cuadrado.

Para el piso, el ingeniero y el estudio deben establecer la carga viva uniformemente distribuida, cualquier carga concentrada (pedestales de cámara, bases de grúa, ejes de vehículos, patas de escenografía), la deflexión admisible tanto para el tránsito como para la imagen, y el apoyo del piso sobre la losa del estudio o una subestructura elevada. Un piso LED transitable es primero una estructura y después una pantalla: gabinetes, subestructura, placas de reparto y superficie de desgaste añaden espesor y definen la trayectoria de carga. Un piso que solo incorpora LED en los bordes con un escenario físico al centro constituye un diseño distinto y debe dibujarse como tal.

Para el techo, las preguntas clave son el peso muerto de los paneles y su bastidor, la interfaz de colgado o sujeción a la parrilla, los puntos de carga permitidos y su redundancia, y el método de mantenimiento del techo. Un panel de techo que parece pequeño en un render puede representar igualmente una carga concentrada sobre pocos nodos de la parrilla. No asuma que un gabinete de pared colocado boca arriba o colgado como plafón es automáticamente un sistema certificado para piso o techo.

La Figura 1 muestra un volumen con una pared LED curva y una plataforma elevada frente a la cámara. Si dicha plataforma es una tarima física y no un piso LED transitable, la especificación debe indicarlo, y la trayectoria de carga de la tarima y de cualquier LED adyacente debe diseñarse por separado respecto de la pared.

![Volumen LED curvo mostrando un paisaje de lago y montaña, con una cámara en trípode sobre una plataforma elevada de estudio](/blog/images/daily-1113/icvfx-volume-floor-stage.webp)
*Figura 1. Volumen LED con una plataforma elevada frente a la pared (archivo de imágenes de Asia Vision).*

## Pixel pitch y la distancia que ve la cámara

El *pixel pitch* del piso y del techo no tiene por qué ser automáticamente igual al de la pared. La cámara suele ver el piso en ángulo rasante y a una distancia distinta de la pared de fondo; el techo puede quedar fuera del encuadre principal o ocupar la parte superior en un lente gran angular. Un piso más fino que la pared se justifica cuando la cámara mira hacia abajo o realiza seguimientos muy cerca; un piso o techo más grueso se justifica cuando la superficie aparece desenfocada o solo aporta luz de rebote. No existe una proporción fija de *pitch* que sea segura para copiar. Defina cada superficie según la posición de cámara más cercana y el grado de enfoque esperado, y confirme los *pitches* propuestos en la cotización.

Las series habitualmente consideradas para este trabajo son plataformas de alquiler. [E-PRO](/products/e-pro) es una serie de alquiler de gama alta diseñada para XR y producción virtual, con SMD P1.953 / P2.6 / P3.91 y COB P2.6 / P3.91 / P4.81, módulo de 250 × 250 mm, gabinetes de 500 × 500 / 500 × 1000 mm, carcasa trasera plástica en interior y aluminio fundido a presión en exterior. La página indica que está concebida específicamente para cine y video XR y que la frecuencia de refresco y la compatibilidad con cámara tienen prioridad sobre el brillo pico en un volumen iluminado de estudio. No publica cargas de piso ni de techo, ni un *pitch* recomendado para piso o techo.

[COB Z](/products/cob-z) es una serie COB de alquiler (P1.95 / P2.6, virtual opcional P0.97 / P1.3, *flip chip*, módulo de 250 × 250 mm, gabinete de 500 × 500 mm con curva de ±5° y empalme en ángulo recto, sin carcasa trasera, refresco ≥7680 Hz, brillo de 1200 cd/m², DC 4,2 V, corriente máxima 6 A). La página indica que la cara *flip-chip* COB ofrece aproximadamente 3,5× la resistencia a golpes de un módulo SMD en el contexto de manipulación, apilamiento y giras, no como una clasificación de carga para piso transitable. No trate esa cifra como autorización para rodar un vehículo o desplazar un pedestal pesado sobre la cara emisora. La [Serie S](/products/s-series) es la plataforma de alquiler de trabajo intensivo, con interior P1.95 / P2.6 / P2.97 / P3.91 y exterior P2.97 / P3.91 / P4.81, SMD, gabinetes de 500 × 500 / 1000 mm, sin carcasa trasera en interior y con carcasa trasera plástica en exterior. No tiene clasificación publicada de piso o techo. Un volumen que combine E-PRO o COB Z en la pared con un piso Serie S —o viceversa— debe especificarse como sistema mixto, definiendo cómo se encuentran las juntas, los *pitches* y las rutas de procesamiento.

## Control de reflejos

Pisos y techos son tanto un reto de reflejos como una superficie de imagen. Un piso brillante reflejará la pared, las luminarias prácticas y al equipo de cámara sobre vestuario y carrocerías; un techo generará destellos en los lentes y en la parte superior del decorado. La especificación debe indicar qué desea controlar: una superficie de desgaste mate o tratada, un flujo de trabajo polarizado o de polarización cruzada si el proyecto ya lo emplea, un límite de brillo relativo del piso o techo frente a la pared, y si se admite alfombra física, tarima pintada o un piso LED parcial en la zona de mayor tránsito.

Las páginas de producto de Asia Vision no publican unidades de brillo especular (*gloss units*), reflectancia bidireccional ni una fórmula estándar de recubrimiento de piso para estas series. Cualquier acabado superficial, capa de desgaste o tratamiento óptico debe confirmarse en la cotización para la construcción propuesta y ser compatible con tránsito peatonal, rodadura y limpieza. No asuma que un módulo de pared usado boca arriba o boca abajo mantiene el mismo desempeño óptico que en posición vertical. Las uniones curvas o en ángulo recto —COB Z publica arco de ±5° y empalme en ángulo recto en el gabinete de 500 × 500 mm— requieren su propia revisión de reflejos, ya que una esquina o una curva suave altera lo que ve la cámara en el piso o en una garganta de techo.

La Figura 2 muestra una cámara colocada frente a una pared LED curva en un estudio oscuro. Los reflejos provenientes de un piso o un techo aparecerían en el lente y en el set; esas superficies deben formar parte del mismo pliego óptico que la pared, y no agregarse al final.

![Pared LED interior curva mostrando tipografía grande, con una cámara en trípode frente a la pared en un estudio oscuro](/blog/images/daily-1113/icvfx-studio-camera-wall.webp)
*Figura 2. Cámara frente a una pared curva de volumen LED (archivo de imágenes de Asia Vision).*

## Qué incluir en la RFQ

Una RFQ viable para piso y techo resulta explícita respecto a cada superficie:

> **Redacción sugerida para la RFQ:**  
> «El licitante deberá indicar por separado para la pared, el piso y el techo la serie propuesta, el *pixel pitch*, el tamaño de gabinete y el método de montaje o suspensión. Para un piso LED transitable, el licitante proporcionará los datos de gabinete y bastidor y no tratará una clasificación de gabinete de pared, ni una cifra publicada de resistencia a golpes, como clasificación de carga viva o carga puntual. El diseño de la carga viva del piso, cargas concentradas, deflexión y cargas de suspensión o parrilla del techo será realizado por un ingeniero calificado conforme a los criterios del estudio en el [anexo]. El *pixel pitch*, la superficie de desgaste o tratamiento antirreflejo y cualquier unión entre series mixtas deberán confirmarse en la cotización. El brillo publicado en la ficha de producto corresponde a luminancia de gabinete y no constituye un certificado óptico de piso o techo.»

Adjunte el plano del volumen, si se prevén vehículos o pedestales pesados, el plano de la parrilla, la altura mínima de cámara y el juego de lentes, y si se trata de un volumen itinerante o un estudio fijo. Las páginas de producto publican una **garantía de 3 años** y **18 días de despacho estándar desde fábrica tras la confirmación del pedido**; una estructura de piso transitable, un bastidor de techo o un paquete de cálculo estructural puede requerir mayor plazo, y ese tiempo debe figurar en el cronograma del proyecto en lugar de la promesa estándar de despacho.

## Cómo solicitarlo a Asia Vision

Para una pared XR o ICVFX, comience con E-PRO. Para una pared COB de alquiler o para uniones curvas y en ángulo recto dentro de la misma plataforma de 500 mm, comience con COB Z. Para una superficie de alquiler de uso intensivo donde no se requiera un sistema especializado de piso, los *pitches* interiores de la Serie S sobre la misma plataforma de 500 mm pueden ser el punto de partida, siempre sujetos a un diseño estructural adecuado si se va a caminar o rodar sobre la superficie. Envíe el plano del volumen, indicando si piso y techo serán LED o físicos, las cargas vivas previstas si dispone de ellas y las dimensiones de pared, piso y techo. Confirmaremos los datos de gabinete para cada superficie y, en la cotización, cualquier dato de carga o acabado disponible. No inventaremos una carga viva de piso, una carga de suspensión de techo, un índice de brillo especular ni una relación de *pitch*. Inicie la consulta mediante el [formulario de contacto](/contact).

## Preguntas frecuentes (FAQ)

**P: ¿Publican las páginas de producto de Asia Vision una clasificación de carga para un piso LED transitable o un techo suspendido?**  
R: No. Las páginas de E-PRO, COB Z y Serie S no publican una carga viva de piso, una carga puntual ni una clasificación de suspensión de techo. Solicite los datos de gabinete y bastidor, y encargue a un ingeniero calificado el diseño del piso o del sistema de colgado según los criterios del estudio.

**P: ¿Significa la resistencia a golpes de 3,5× de COB Z que los gabinetes pueden usarse como piso transitable?**  
R: No. Esa cifra publicada compara la cara *flip-chip* COB con un módulo SMD en el contexto de manipulación y giras. No es una clasificación de carga viva ni vehicular. Un piso transitable requiere su propio diseño estructural.

**P: ¿Deben el piso y el techo utilizar el mismo pixel pitch que la pared?**  
R: No automáticamente. Defina cada superficie a partir de la posición más cercana de la cámara y de cuánto de esa superficie entra en foco. Confirme los *pitches* propuestos y cualquier unión entre series mixtas en la cotización.

**P: ¿Reemplaza este artículo la especificación de la pared XR?**  
R: No. Esta página cubre únicamente carga, *pitch* y control de reflejos de piso y techo en un volumen ICVFX. La pared, el parpadeo y el remapeo de fotogramas se especifican en sus propias guías.

## Fuentes

- Páginas de producto de Asia Vision: E-PRO, COB Z y Serie S (especificaciones publicadas en noviembre de 2026).
- Ninguna de esas páginas de producto publica una clasificación de carga viva de piso, carga puntual o suspensión de techo, una cifra de brillo especular o reflectancia, ni un *pitch* recomendado de piso o techo. La cifra de resistencia a golpes de aproximadamente 3,5× de COB Z es una comparación de durabilidad frontal frente a SMD, no una clasificación de piso transitable.
- Verifique la estructura, cargas y aprobación de piso y techo con un ingeniero calificado y conforme a los criterios estructurales del estudio. Confirme el *pitch* y el acabado superficial en la cotización.

## Artículos relacionados

- [Guía de especificación de pared LED XR para producción virtual 2026](/blog/xr-virtual-production-led-wall-spec)
- [Guía LED de producción virtual 2026: cómo construir un volumen XR](/blog/virtual-production-led-guide)
- [Caso de estudio: pared LED XR en forma de J de 17 m × 4 m para producción virtual](/blog/case-xr-virtual-production-led-volume)
- [¿Por qué parpadean las pantallas LED en cámara? Soluciones de refresco, obturador y escaneo](/blog/led-display-camera-flicker-guide)
- [Paredes LED XR multicámara: guía de compra de remapeo de fotogramas](/blog/xr-led-wall-multi-camera-frame-remapping)

¿Planifica un volumen ICVFX con piso o techo? Envíe el plano del volumen, indique si esas superficies serán LED o físicas y comparta cualquier nota de carga disponible; responderemos con los datos de gabinete para cada superficie. [Iniciar una consulta de proyecto](/contact).

---

### Sobre el autor

**David · Co-Founder** — Especialista en cumplimiento de exportaciones en Asia Vision Technology.  
Contacto directo / WhatsApp: `+86-172-7666-5558`

---

- [Solicitar cotización](/contact)
- [WhatsApp](https://wa.me/8617276665558?text=Hi%20Asia%20Vision%21%20I%27d%20like%20help%20with%20an%20LED%20display%20project.)
