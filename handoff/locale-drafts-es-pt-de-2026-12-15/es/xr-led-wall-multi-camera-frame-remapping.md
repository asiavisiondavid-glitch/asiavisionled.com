---
source_url: https://asiavisionled.com/blog/xr-led-wall-multi-camera-frame-remapping
target_lang: es
path: /es/blog/xr-led-wall-multi-camera-frame-remapping
source_path: /blog/xr-led-wall-multi-camera-frame-remapping
title: "Muros LED XR multicámara: Guía de compra sobre Frame Remapping"
description: "Cómo Frame Remapping y GhostFrame permiten que dos o más cámaras graben un mismo muro LED XR: tasa de refresco, genlock, compromisos de exposición y qué especificar en 2026."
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

[Inicio](/) › [Blog](/blog/) › Muros LED XR multicámara: cómo funcionan Frame Remapping y GhostFrame

# Muros LED XR multicámara: cómo funcionan Frame Remapping y GhostFrame

*2026-11-10 · Asia Vision · XR y Producción Virtual*

Un volumen LED resuelve muchos de los problemas que genera una pantalla verde. El talento ve el entorno en el que se encuentra, los reflejos son reales y la toma queda terminada en cámara. Sin embargo, los VFX en cámara con seguimiento tienen un límite inherente: el fondo se renderiza para la posición de *una sola* cámara rastreada. Si se mueve una segunda cámara hacia otro ángulo, captará la misma imagen con la perspectiva incorrecta. En ficciones multicámara, programas en vivo y broadcast, esa limitación resulta costosa.

Los fabricantes de procesadores ofrecen actualmente una solución. Brompton la denomina **Frame Remapping** y Megapixel denomina a su conjunto de herramientas **GhostFrame**. Ambos aprovechan el margen de velocidad del muro LED para mostrar varias imágenes de forma alterna, de modo que cada cámara captura únicamente la suya. Esta guía explica cómo funciona, qué exige al muro LED y qué compromisos conviene contemplar antes de reservar un estudio. Si está especificando un volumen desde cero, consulte primero nuestra [guía de especificación de muros LED XR](/blog/xr-virtual-production-led-wall-spec).

## Por qué el XR con seguimiento suele servir a una sola cámara

El seguimiento de cámara actualiza la perspectiva del fondo conforme la cámara se desplaza, creando la ilusión de una localización real. La propia explicación de Brompton señala la restricción: la escena solo se ve correcta desde una cámara porque los efectos visuales se renderizan para una única posición. Las demás cámaras ven el fondo con un ángulo erróneo. Tradicionalmente, las producciones han sorteado esto cambiando el render a la cámara que está en vivo, lo que descarta la cobertura simultánea real y deja inutilizable el material de la cámara fuera de aire como plano de respaldo.

## Cómo funciona la multiplexación de subfotogramas

El método se apoya en que un buen muro LED se refresca mucho más rápido de lo que necesita una cámara. El procesador toma varios flujos de contenido y muestra sus fotogramas uno tras otro, más deprisa de lo que el ojo humano puede separar. Cada cámara está sincronizada mediante genlock a la misma referencia y desfasada en fase para que su obturador se abra únicamente mientras su propio fotograma está en el muro.

La guía rápida de Brompton ofrece el ejemplo básico: dos fuentes a 60 fps se intercalan y se muestran a 120 fps. La cámara A se sincroniza con los fotogramas A y la cámara B con los fotogramas B. Para una persona en el set, ambas imágenes aparecen superpuestas; para cada cámara, solo una es visible.

La Figura 1 ilustra esa temporización.

![Diagrama de temporización de dos fuentes a 60 fps intercaladas en un muro LED a 120 fps con dos obturadores de cámara desfasados en fase](/blog/images/daily-1110/xr-frame-remapping-timing-diagram.webp)
*Figura 1. Dos fuentes, un muro, dos cámaras. Ejemplo basado en la hoja de referencia de Brompton Frame Remapping (2025); temporización dibujada con fines ilustrativos.*

### Qué ofrecen los dos principales conjuntos de herramientas

- **Brompton Frame Remapping** funciona en procesadores Tessera mediante actualización de firmware. Brompton indica que es compatible con sus funciones High Frame Rate y Ultra Low Latency. También puede insertar fotogramas de color sólido entre fotogramas de contenido: fotogramas negros para reducir el desenfoque de movimiento, o fotogramas azules o verdes para que una segunda cámara grabe una máscara para posproducción. Brompton cita hasta «4+ cámaras» en un mismo volumen, según la tasa de refresco del panel y las propiedades de la cámara, y emplea su función ShutterSync para ajustar la temporización del LED al obturador.
- **Megapixel GhostFrame** funciona en la plataforma de procesamiento HELIOS. Su función MultiSource permite mostrar hasta cuatro señales de video a la vez. Megapixel señala que el número de divisiones de subfotograma depende del módulo o panel, por lo que debe consultarse la documentación del fabricante. GhostFrame Chroma y Track añaden fondos de croma y patrones de seguimiento ocultos, y la inversión de imagen de Megapixel los mantiene invisibles para las personas en el set.

En el lado del servidor de medios, la guía de usuario de Disguise explica que el servidor sigue enviando una señal 4K60 normal. El procesador muestrea distintas regiones de ese ráster de entrada para cada subfotograma. En la práctica, el contenido de cada cámara se empaqueta en áreas separadas de una misma salida, y esas áreas deben coincidir con el mapeo del procesador.

## Qué exige al muro LED

### Margen de tasa de refresco

Cada cámara adicional divide el fotograma en más porciones, y cada porción debe seguir siendo una imagen limpia y completa en el muro. Por eso ambos fabricantes vinculan la cantidad de cámaras con la tasa de refresco del panel. Un muro que apenas evita el parpadeo con una cámara a 50 o 60 fps no dispone de margen suficiente. Busque paneles de alta tasa de refresco y solicite al proveedor resultados en subfotogramas con el procesador que planea utilizar. Nuestra [guía de compra de alta tasa de refresco](/blog/led-display-high-refresh-buying-guide) explica por qué la cifra nominal por sí sola no basta.

### Las tarjetas receptoras adecuadas

Frame Remapping y GhostFrame son funciones del procesador. El panel debe fabricarse con tarjetas receptoras compatibles con esa familia de procesadores o certificadas para ella. Esta es la cuestión más importante que debe cerrarse antes de emitir un pedido de paneles. Un panel excelente en un sistema de control puede no admitir en absoluto el modo multicámara de otro sistema.

### Brillo y exposición

Cada cámara ve ahora el muro durante solo una fracción del fotograma. La guía de Pixotope sobre conmutación de cámaras para XR señala que el tiempo efectivo de exposición de cada cámara disminuye a medida que aumenta el número de cámaras. Con cuatro cámaras, equivale aproximadamente a una cuarta parte de la exposición normal. Los equipos compensan esto con más iluminación, una apertura mayor o más ganancia, y el muro necesita margen de brillo para mantener el fondo correctamente expuesto. Planifique este aspecto con su director de fotografía antes de definir lentes y obturación.

### Qué ven las personas en el set

Sin inversión de imagen o procesamiento equivalente, el equipo técnico y el talento ven una mezcla de todos los flujos. A algunos intérpretes les resulta molesto, y además altera la luz que el muro proyecta sobre rostros y utilería. Decida desde el principio si ese aspecto mezclado es aceptable o si requiere un sistema que oculte a la vista los fotogramas adicionales.

## Más allá del cine: usos en broadcast y eventos en vivo

Los estudios multicámara obtienen el mayor beneficio, ya que un plató de broadcast se graba desde varios ángulos simultáneamente. Las funciones de subfotograma también ofrecen aplicaciones útiles con una sola cámara: un fotograma verde oculto como máscara de seguridad, marcadores de seguimiento invisibles o fotogramas negros para reducir el desenfoque de movimiento.

La Figura 2 muestra un estudio de broadcast multicámara típico construido en torno a superficies LED.

![Estudio de televisión con varias cámaras de broadcast frente a videowalls LED y una mesa de presentadores](/blog/images/daily-1110/xr-multi-camera-broadcast-studio.webp)
*Figura 2. Estudio de broadcast multicámara con superficies LED, el entorno donde los fondos independientes por cámara aportan mayor valor (biblioteca de imágenes de Asia Vision).*

Para requisitos específicos de estudio más allá de la operación multicámara, consulte nuestra [guía de compra de muros LED para estudios de broadcast](/blog/broadcast-studio-led-wall-buying-guide).

## Lista de verificación para planificar XR multicámara

1. **Velocidad de fotogramas y número de cámaras.** Defina la cadencia del proyecto (24, 25, 30, 50 o 60 fps), cuántas cámaras necesitan perspectiva propia y sus ángulos de obturación.
2. **Cadena de sincronización.** Utilice un único generador de referencia para cámaras, procesador y nodos de renderizado. Registre los ajustes de fase de cada cámara, tal como recomienda el procedimiento de alineación de Megapixel.
3. **Procesador y tarjetas receptoras.** Especifique el modelo de procesador y confirme que las tarjetas receptoras del panel admiten su modo multicámara a la velocidad de fotogramas requerida.
4. **Capacidad de renderizado.** Cada perspectiva supone un render independiente, por lo que los servidores de medios deben sostener todas las cámaras simultáneamente, no solo una.
5. **Presupuesto de iluminación.** Acuerde cómo recuperará la exposición el equipo: brillo del muro, iluminación adicional, apertura o ganancia.
6. **Jornada de pruebas.** Grabe con las cámaras, lentes y ajustes de obturador reales sobre una sección del muro antes del montaje principal. Nuestra [guía sobre parpadeo en cámara para pantallas LED](/blog/led-display-camera-flicker-guide) enumera los artefactos que conviene revisar.

## Dónde encaja Asia Vision

Nosotros fabricamos los paneles LED; la función multicámara reside en el procesador que usted elija. Para proyectos XR nuestras plataformas principales son [E-PRO](/products/e-pro), un sistema de alquiler diseñado para cine y video XR con módulos COB o SMD desde P1.953 hasta P4.81, y [COB Z](/products/cob-z), un panel de alquiler COB flip chip con tasa de refresco de al menos 7680 Hz. Para estudios permanentes ofrecemos [RH-PRO](/products/rh-pro-cob) COB de paso fino, también clasificado en 7680 Hz o superior, con doble alimentación y doble tarjeta receptora.

Indíquenos qué plataforma de procesamiento utiliza su estudio antes de realizar el pedido. Le confirmaremos por escrito qué opciones de tarjeta receptora pueden montarse en los paneles que está evaluando. Los paneles se entregan con garantía de 3 años y 18 días de despacho de fábrica tras confirmación del pedido. Nuestro [caso de estudio de volumen XR de 17 m × 4 m](/blog/case-xr-virtual-production-led-volume) muestra una configuración de una sola cámara del tipo a partir del cual se planifican las ampliaciones multicámara.

## Preguntas frecuentes (FAQ)

### P: ¿Pueden dos cámaras grabar el mismo volumen LED con fondos diferentes?

R: Sí, mediante una función del procesador como Brompton Frame Remapping o Megapixel GhostFrame. El muro muestra los fotogramas de cada cámara por turnos, más rápido de lo que el ojo distingue, y cada cámara sincronizada por genlock se desfasa en fase para capturar únicamente el suyo.

### P: ¿Cuántas cámaras puede admitir Frame Remapping?

R: Depende de la tasa de refresco del panel, la velocidad de fotogramas y la configuración de la cámara. Brompton cita hasta 4+ cámaras en un mismo volumen y Megapixel hasta cuatro señales con MultiSource, pero la documentación del fabricante del panel fija el límite real.

### P: ¿El modo multicámara hace que el muro se vea más oscuro en cámara?

R: Sí. Cada cámara ve el muro solo durante una parte de cada fotograma, por lo que su exposición efectiva disminuye al añadir cámaras. Pixotope indica aproximadamente una cuarta parte con cuatro cámaras. Los equipos compensan con brillo del muro, luz adicional, apertura o ganancia.

### P: ¿Se necesitan paneles LED especiales para Frame Remapping?

R: Necesita paneles cuyas tarjetas receptoras sean compatibles con el procesador que ejecuta la función, además de suficiente margen de tasa de refresco para los subfotogramas. Confirme ambos puntos con el proveedor de paneles antes de hacer el pedido.

### P: ¿El talento en el set puede ver las imágenes adicionales?

R: Sin procesamiento adicional, verá una mezcla de todos los flujos. Megapixel ofrece inversión de imagen para ocultar a las personas en el set los fotogramas de croma y seguimiento. Planifique cómo percibirán el muro los intérpretes.

## Fuentes

- Brompton Technology, página de la función «Frame Remapping» y hoja de referencia «Frame Remapping?» (2025); página de la función «ShutterSync».
- Megapixel, página de producto «GhostFrame» y «GhostFrame on HELIOS Technology Overview» (2023).
- Disguise User Guide, «Multi Frame LED Processor Mapping».
- Pixotope Help Center, «Camera Switching for XR/LED Workflows: A Practical Guide».
- Páginas de producto de Asia Vision: E-PRO, COB Z, RH-PRO (especificaciones publicadas).

## Artículos relacionados

- [Guía LED de producción virtual 2026: cómo construir un volumen XR](/blog/virtual-production-led-guide)
- [Guía de especificación de muros LED XR para producción virtual 2026](/blog/xr-virtual-production-led-wall-spec)
- [Guía de compra de procesadores para videowall LED para proyectos 2026](/blog/led-video-wall-processor-buying-guide-2026)
- [Guía LED para estudios de broadcast y producción virtual 2026](/blog/led-studio-broadcast-guide)

¿Está planificando un estudio XR multicámara? Envíenos su velocidad de fotogramas, número de cámaras y plataforma de procesamiento. Le recomendaremos los paneles adecuados y le confirmaremos las opciones de tarjetas receptoras antes de comprometerse, o puede [contactar directamente con nuestro equipo](/contact).

- [Solicitar cotización](/contact)
- [WhatsApp](https://wa.me/8617276665558?text=Hi%20Asia%20Vision%21%20I%27d%20like%20help%20with%20an%20LED%20display%20project.)
