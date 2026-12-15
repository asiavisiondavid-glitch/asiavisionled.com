---
title: "Pixel pitch assimétrico em painéis de LED transparentes (P3.91–7.82): resolução entrelaçada vs. esticada e guia de escalonamento de conteúdo para 2026 | Asia Vision"
meta_description: "Guia técnico de compra: pixel pitch assimétrico em painéis de LED transparentes (P3.91–7.82), resolução entrelaçada vs. esticada e escalonamento de conteúdo para 2026."
slug: asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide
target_lang: pt-BR
path: /pt/blog/asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide
source_url: https://asiavisionled.com/blog/asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide
noindex: true
hreflang: none
review_status: draft
not_for_indexing: true
word_qa_status: pass
sentence_qa_status: pass
glossary_exceptions: []
human_review_required: true
notes: "Rascunho pt-BR gerado a partir do HTML em inglês. Brilho de 7.000 nits citado na fonte excede o padrão outdoor de 4.000–5.500 cd/m²: sinalizado como teto personalizado / A confirmar. Revisão humana obrigatória antes de qualquer publicação."
---

Quando um integrador de AV ou arquiteto especifica um vídeo wall de LED de visualização direta (dvLED) convencional — como nossa [Série M-PRO](https://asiavisionled.com/products/m-pro) para ambientes internos ou a Série COB EH-PRO para ambientes externos — a matriz de pixels é sempre simétrica. Um gabinete P1.953 espaça seus clusters de LED a 1,953 mm na horizontal e 1,953 mm na vertical, formando uma grade uniforme de pixels quadrados em que um quadro de vídeo de 1920 × 1080 corresponde 1:1 à geometria física da tela.

Os painéis de LED transparentes para fachadas de vidro (curtain wall) quebram essa regra de propósito. Se você analisar a ficha técnica de um painel de alto brilho para fachadas de vidro — como a tela de LED transparente outdoor P3.91–7.82 em alumínio fundido da [Asia Vision Technology](https://asiavisionled.com/) — verá dois valores de pitch separados por hífen: horizontal 3,91 mm / vertical 7,82 mm (pixel pitch assimétrico 1:2). Mais intrigante ainda, a linha de resolução do gabinete lista dois modos de operação para o mesmo quadro de 1.000 × 500 mm: 256 × 128 (entrelaçado) versus 256 × 64 (esticado), com a observação de que o gabinete **pode ser girado 90° na instalação**.

Por que os gabinetes de LED transparentes usam um espaçamento retangular 1:2 em vez de pixels quadrados? Como configurar um processador de vídeo NovaStar para que logotipos circulares não virem ovais? E quando o instalador deve montar o gabinete de 1.000 × 500 mm na horizontal ou girado 90° na vertical? Este guia de engenharia explica a matemática óptica, o mapeamento no controle e as regras de renderização de conteúdo por trás dos painéis de LED transparentes assimétricos.

> **Resumo técnico e escopo**
>
> Guia técnico de compra: pixel pitch assimétrico em painéis de LED transparentes (P3.91–7.82): resolução entrelaçada vs. esticada e guia de escalonamento de conteúdo para 2026.

## Especificação-base verificada: gabinete transparente outdoor Asia Vision P3.91–7.82

| Parâmetro de especificação | Valor de fábrica verificado (Série outdoor P3.91–7.82) | Significado para engenharia e instalação |
|---|---|---|
| **Pixel pitch (horizontal × vertical)** | **3,91 mm (H) × 7,82 mm (V)** (fração exata: 3,90625 × 7,8125 mm) | O pitch assimétrico 1:2 preserva a nitidez do texto na horizontal e dobra o vão vertical para a luz do dia |
| **Referência de transparência (PI)** | Valores de referência de **55% / 72%** (confirmar separadamente, no desenho do projeto, a transmitância óptica da luz e a taxa líquida de área aberta estrutural) | Preserva a luz natural interna e reduz o arrasto do vento externo, uma vez verificada a taxa líquida de área aberta estrutural |
| **Densidade física de pixels** | **32.768 pontos/m²** (256 pontos/m H × 128 pontos/m V) | Equilibra a nitidez de visualização externa a mais de 10 m com a área aberta estrutural |
| **Dimensões do módulo e do gabinete** | Módulo: **L 500 × A 250 mm**; gabinete: **1.000 × 500 mm** (0,5 m², giro de 90°) | Leve: **≤14,5 kg por gabinete** (≤29 kg/m²) em alumínio fundido para uso externo |
| **Modos de endereçamento do gabinete** | **256 × 128 (entrelaçado)** ou **256 × 64 (esticado)** | Selecionável no controle NovaStar para corresponder a vídeo de pixels quadrados 1:1 ou às linhas físicas nativas |
| **Brilho, taxa de atualização e proteção contra ingresso** | **≥7.000 nits** (teto personalizado / A confirmar — acima do padrão outdoor de 4.000–5.500 cd/m²), **≥7.680 Hz** de atualização (<a href="https://www.weylan-d.com/blog/detail/296/" rel="nofollow">FM6373</a> / CI ICN2153), **IP65** | Legibilidade sob luz solar direta e captura por câmera sem cintilação (<a href="https://www.yuchip-led.com/1920hz-vs-3840hz-vs-7680hz/" rel="nofollow">Guia de taxa de atualização</a>) |
| **Fonte de alimentação e consumo** | **DC 4,5 V ±0,2 V** (100–240 VAC >90% PFC ou 220 VAC >80%); **800 W/m² máx. / 240 W/m² médio** | Trilho de 4,5 V de baixo calor, com 2 fontes YuanChi por gabinete (veja nosso [Guia de fontes de alimentação](https://asiavisionled.com/blog/led-power-supply-guide)) |

## Por que os painéis de LED transparentes usam pixel pitch assimétrico (1:2)

Em um gabinete de LED sólido (veja nosso explicativo [O que é um vídeo wall dvLED](https://asiavisionled.com/blog/what-is-a-dvled-video-wall)), toda a superfície é coberta por máscara preta de PCB. Em um gabinete de LED transparente, a tela é construída com barras de luz LED estreitas e estruturais ao longo de uma moldura de alumínio aberta, com ar e vidro entre as barras adjacentes.

Eis por que os engenheiros ópticos tornam o pitch assimétrico em vez de simétrico:

- **Ao longo da barra de LED (horizontal, 3,91 mm)**: depois que uma tira estrutural de PCB é instalada na moldura, aproximar as lâmpadas **NationStar SMD1921 (1R1G1B)** de montagem em superfície *ao longo* dessa tira **não** reduz o vão aberto entre as tiras. Por isso, os engenheiros compactam os LEDs ao longo da barra a **3,90625 mm (256 pixels por metro)** para maximizar a resolução horizontal em textos em rolagem e bordas verticais.
- **Perpendicular à barra de LED (vertical, 7,82 mm)**: cada barra de PCB horizontal bloqueia uma faixa de luz do dia. Se uma barra de PCB horizontal fosse colocada a cada 3,91 mm na vertical (256 barras por metro), as tiras de PCB e seu encapsulamento à prova d'água bloqueariam cerca de 65% a 75% da janela, derrubando a transparência óptica para menos de 30%. Ao espaçar as barras horizontais a **7,8125 mm (128 barras por metro)**, metade das linhas verticais fica totalmente aberta, o que viabiliza os **valores de referência de transparência de 55% / 72%** da especificação P3.91–7.82 de exemplo (distinguindo a transmitância óptica fotométrica na abertura ativa das tiras de LED da taxa geométrica líquida de área aberta estrutural em todo o gabinete emoldurado; os valores exatos do projeto são confirmados no desenho de engenharia), mantendo o peso do gabinete em **≤14,5 kg por unidade de 0,5 m²**.
- **Assimetria da acuidade visual humana**: em praças arquitetônicas, vitrines de lojas e saguões de aeroportos, os pedestres caminham na horizontal pelo campo de visão e leem linhas de texto horizontais. O sistema visual humano é bem mais sensível ao serrilhado horizontal dos pixels do que ao espaçamento vertical das linhas quando a tela é vista de 8 a 50 metros de distância.

![Geometria de pixels do LED transparente assimétrico P3.91-7.82 comparando o endereçamento entrelaçado 256x128 com a resolução nativa esticada 256x64.](/blog/images/asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide/asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide-data-chart-1-v1.jpg)

*Figura: grade de pixels do LED transparente assimétrico P3.91–7.82 comparando os modos de mapeamento entrelaçado 256×128 e esticado 256×64.*

![Átrio de edifício comercial moderno com grandes paredes de vidro e faixas de painel de LED integradas](/blog/images/asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide/architectural-glass-hall-led-installation.jpg)

*Halls de vidro arquitetônicos exigem um equilíbrio cuidadoso entre a resolução do painel de LED e a preservação da luz natural (acervo de casos da Asia Vision)*

## Decodificando a resolução de gabinete "256 × 128 (entrelaçado)" vs. "256 × 64 (esticado)"

Uma das dúvidas técnicas mais frequentes que nossa [equipe de engenharia de Shenzhen](https://asiavisionled.com/factory) recebe de operadores de servidores de vídeo é: *"Se um gabinete P3.91–7.82 de 1.000 × 500 mm contém fisicamente 256 LEDs na horizontal por 64 LEDs na vertical (256 × 64 = 16.384 LEDs físicos), por que a ficha técnica lista tanto 256 × 128 (entrelaçado) quanto 256 × 64 (esticado)?"*

Entender a diferença entre esses dois modos evita vídeo distorcido, achatado ou esticado na vertical no dia da instalação:

### Modo 1: 256 × 128 (entrelaçado / amostragem em grade quadrada virtual)

- **O que o processador de vídeo enxerga**: o controle de envio (como o <a href="https://www.ledincloud.com/novastar-vx16s/" rel="nofollow">NovaStar VX16s</a> ou o <a href="https://oss.novastar.tech/uploads/2025/10/VX1000-Pro-All-in-One-Controller-Specifications-V1.2.0.pdf" rel="nofollow">VX1000 Pro</a>) trata o gabinete de 1.000 × 500 mm (proporção 2:1) como uma **tela de 256 × 128 pixels** (que também tem proporção 2:1).
- **Por que este é o padrão para vídeo 16:9 convencional**: como o gabinete de 1.000 × 500 mm tem o dobro da largura da altura, uma tela virtual de 256 × 128 tem **proporção de pixels quadrados 1:1** (1000 ÷ 256 = 3,90625 mm; 500 ÷ 128 = 3,90625 mm). Quando o cliente envia ao processador uma saída de notebook de 1920 × 1080 ou um vídeo promocional padrão, sem renderização personalizada, a placa receptora amostra uma a cada duas linhas verticais (mapeamento de linhas entrelaçado, descartando ou mesclando linhas pares/ímpares entre as 64 barras de LED físicas).
- **Resultado na tela**: os círculos permanecem perfeitamente redondos, a tipografia da marca mantém sua proporção exata e o cliente pode reproduzir conteúdo 16:9 padrão imediatamente.
- **Observação sobre portas do controle**: verifique se a sua configuração no NovaLCT mapeia o gabinete em 256 × 128 (32.768 pixels endereçáveis por gabinete) ou se executa o descarte de linhas dentro do escalonador do processador.

### Modo 2: 256 × 64 (esticado / mapeamento nativo 1:1 de pixels físicos)

- **O que o processador de vídeo enxerga**: o controle mapeia a matriz física exata de LEDs do gabinete de 1.000 × 500 mm — **256 colunas × 64 linhas = 16.384 pixels por gabinete** (uma proporção de contagem de pixels de 4:1 mapeada em uma moldura física de gabinete 2:1).
- **O que acontece se você enviar vídeo sem escalonar**: se você mapear uma região de 256 × 64 pixels de um vídeo padrão de pixels quadrados 1:1 em um gabinete físico de 1.000 × 500 mm sem escalonamento, uma imagem de 64 pixels de altura é esticada fisicamente ao longo de 500 mm de altura — fazendo com que toda pessoa e todo logotipo circular pareçam **2× mais altos (esticados na vertical)** que o normal!
- **Como servidores de mídia profissionais usam o modo 256 × 64**: duas formas fazem o modo 256 × 64 brilhar:

1. **Escalonamento em tela cheia no processador**: configure o escalonador de entrada do NovaStar VX16s ou VX1000 Pro para ajustar o vídeo 16:9 recebido à tela total de pixels físicos (por exemplo, em uma parede de 20 m × 12 m = 240 m², composta por 20 colunas × 24 linhas = 480 gabinetes, a resolução física total é 5.120 × 1.536 = 7.864.320 pixels). O escalonador interno do processador reduz automaticamente a amostragem do eixo vertical em 50%, de modo que a geometria visual na fachada fica 100% proporcional, enquanto cada porta Ethernet só precisa transportar **16.384 pixels por gabinete** (permitindo 30 gabinetes = 491.520 pixels por porta em um único VX16s de 16 portas!).
2. **Renderização de conteúdo anamórfico (ponto a ponto)**: em animações 3D personalizadas, o estúdio renderiza o arquivo de vídeo na resolução física exata de pixels (5.120 × 1.536) com **proporção de pixel anamórfica 1:2** no After Effects ou no Cinema 4D, garantindo que cada barra de LED horizontal receba uma linha de pixels dedicada, sem interpolação.

![Frente e traseira de um processador de vídeo de LED NovaStar usado para escalonar e mapear fontes de vídeo nos gabinetes de LED](/blog/images/asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide/novastar-video-processor-scaling-interface.jpg)

*Um processador de vídeo NovaStar cuida do escalonamento de entrada para que conteúdo 16:9 padrão seja exibido de forma proporcional em matrizes de pixels assimétricas (acervo de imagens da Asia Vision)*

## Tabela comparativa: fluxo entrelaçado (256 × 128) vs. esticado (256 × 64)

| Dimensão do fluxo de trabalho | Modo A: 256 × 128 (entrelaçado / grade quadrada) | Modo B: 256 × 64 (esticado / nativo físico) |
|---|---|---|
| **Pixels por gabinete de 1.000 × 500 mm** | **32.768 pixels endereçáveis** (256 × 128) | **16.384 pixels físicos** (256 × 64) |
| **Proporção de pixel no arquivo de conteúdo** | **1,0 : 1,0 (pixels quadrados padrão)** | **1,0 : 2,0 (anamórfico)** ou escalonado via processador |
| **Carga total de parede de 240 m² (480 gabinetes)** | 15.728.640 pixels virtuais (requer 2 × VX16s) | **7.864.320 pixels físicos** (cabe em **1 × VX16s** com 30 gabinetes/porta) |
| **Melhor caso de uso** | Paredes pequenas a médias (menos de 100 m²) reproduzindo fontes HDMI/notebook sem escalonamento | Grandes fachadas de mídia (100–240 m²+) com escalonamento no processador ou mídia anamórfica personalizada |

## Rotação de 90° do gabinete: barras de luz horizontais vs. verticais

Conforme documentado em nosso [Guia de tamanhos de gabinete 500×500 vs. 640×480](https://asiavisionled.com/blog/led-display-cabinet-size-guide-2026), os gabinetes de LED sólidos padrão devem ser instalados na posição correta, porque suas viseiras solares externas e os furos de drenagem são direcionais.

O **gabinete transparente outdoor P3.91–7.82 em alumínio fundido (1.000 × 500 mm)** da Asia Vision foi projetado para **poder ser girado 90° na instalação** (montagem como **L 1.000 × A 500 mm** ou **L 500 × A 1.000 mm**):

1. **Orientação horizontal padrão (L 1.000 × A 500 mm, tiras de LED horizontais)**:

   - **Orientação do pitch**: horizontal 3,91 mm × vertical 7,82 mm.
   - **Onde usar**: fachadas de vidro de varejo ao nível da rua, átrios de shopping centers ([Guia para hotéis e hospitalidade](https://asiavisionled.com/blog/led-hotel-hospitality-buying-guide)) e painéis largos em pódios, onde os espectadores ficam do outro lado da rua em ângulo plano ou levemente ascendente, e onde as travessas da fachada de vidro do edifício correm na horizontal a cada 1,0 ou 1,5 metro.

2. **Orientação vertical girada 90° (L 500 × A 1.000 mm, tiras de LED verticais)**:

   - **Orientação do pitch**: horizontal 7,82 mm × vertical 3,91 mm (pixels físicos do gabinete: 128 × 256).
   - **Onde usar**: colunas de vidro verticais estreitas, torres cilíndricas curvas (onde uma largura de corda de 500 mm se adapta à curva com o dobro da suavidade de uma largura de 1.000 mm) ou coroas de torres em grande altitude, onde os espectadores olham muito para cima a partir da calçada (as tiras verticais evitam que a parte inferior de uma barra horizontal faça sombra nos LEDs acima dela em ângulos de visão ascendentes acentuados, enquanto quem se desloca na horizontal ainda enxerga através das fendas verticais).

![Fachada externa de edifício comercial com tela de LED sobre uma rua comercial iluminada pelo sol em Xangai](/blog/images/asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide/outdoor-building-facade-led-shanghai-daylight.jpg)

*Os ângulos de visão ao nível da rua e a orientação das travessas da fachada de vidro determinam se um gabinete transparente de 1.000 x 500 mm é montado na horizontal ou girado 90 graus (acervo de casos da Asia Vision)*

![Porcentagem de transparência óptica vs. densidade física de pixels e distância mínima de visualização em diferentes pitches de LED transparente.](/blog/images/asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide/asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide-data-chart-2-v2.jpg)

*Figura: transparência óptica, densidade física de pixels (32.768 pontos/m²) e compromissos de distância de visualização em fachadas de LED transparentes.*

## Arquitetura de driver de alta atualização: por que telas transparentes precisam de ≥7.680 Hz

Como um painel de LED transparente outdoor P3.91–7.82 (listado com valores de referência de transparência de 55% / 72% na PI de exemplo; a transmitância óptica exata e a taxa de área aberta estrutural são confirmadas no desenho de cada projeto) deixa uma área substancial de vidro aberta atrás das barras de LED, câmeras que filmam a fachada (como câmeras de smartphone em uma rua comercial ou câmeras de transmissão em um lançamento de moda — veja nosso [Guia de cintilação de câmera](https://asiavisionled.com/blog/led-display-camera-flicker-guide) e o [Guia para desfiles de moda](https://asiavisionled.com/blog/led-fashion-runway-guide)) expõem para a luz do dia intensa ou a iluminação interna brilhante da loja. Isso força o obturador automático da câmera a encurtar para 1/500 s ou 1/1.000 s.

Para evitar faixas pretas de varredura na câmera em velocidades de obturador diurnas rápidas, a Asia Vision equipa a Série Transparente Outdoor P3.91–7.82 com CIs drivers de corrente constante de alta velocidade (**FM6373 / ICN2153** com eliminação integrada de ghosting), alcançando **taxa de atualização ≥7.680 Hz** e **escala de cinza de 10–16 bits** com brilho **≥7.000 nits** sob sol pleno (teto personalizado / A confirmar — acima do padrão outdoor de 4.000–5.500 cd/m²).

## Perguntas frequentes (FAQ)

**Q1: "P3.91–7.82" significa que posso escolher entre P3.91 e P7.82, ou os dois pitches existem no mesmo gabinete?**

Os dois pitches existem simultaneamente dentro do mesmo gabinete! **3,91 mm** é a distância centro a centro entre as lâmpadas de LED ao longo da tira de luz (pitch horizontal na orientação padrão), e **7,82 mm** é a distância centro a centro entre tiras de luz adjacentes (pitch vertical). Juntos, resultam em 256 × 128 = **32.768 pontos/m²**.

**Q2: Qual é a diferença entre 55% e 72% de transparência na ficha técnica P3.91–7.82?**

A cotação de exemplo de 240 m² da tela transparente outdoor P3.91–7.82 (FOB porto da China, nov. 2026) lista "Transparência: 55% / 72%" sem separar a **transmitância óptica** fotométrica (luz que passa pela abertura ativa das tiras de LED) da **taxa de área aberta estrutural** geométrica (área aberta líquida dividida pela área bruta do gabinete montado, incluindo a moldura perimetral e a caixa de energia/controle). Como essas duas métricas regem verificações de engenharia diferentes — modelagem de luz natural vs. porosidade para carga de vento segundo ASCE 7-22 / EN 1991-1-4 —, ambas as definições e os valores aplicáveis devem ser confirmados no desenho de engenharia assinado do projeto.

**Q3: Posso instalar a tela transparente outdoor P3.91–7.82 na parte externa de um edifício exposta à chuva?**

Sim. Ao contrário das telas transparentes para janelas de vidro de uso somente interno (que são IP20/IP30), a Série Transparente Outdoor P3.91–7.82 em alumínio fundido da Asia Vision é totalmente classificada como **IP65**, operando de −20 °C a +40 °C (10%–90% UR sem condensação), com conectores aeronáuticos à prova d'água de energia/sinal e brilho de ≥7.000 nits (teto personalizado / A confirmar — acima do padrão outdoor de 4.000–5.500 cd/m²). Para coroas de edifícios com ventos fortes e distância de visualização acima de 15 metros, compare também nossas **telas grelha de LED outdoor ≥IP67 P10.4 e P15.625** (1.000 × 1.000 mm).

**Q4: Como os gabinetes transparentes de 1.000 × 500 mm são embalados para o transporte internacional?**

Cada gabinete de alumínio fundido de 1.000 × 500 mm pesa **≤14,5 kg**. Em pedidos de exportação, a Asia Vision embala **6 gabinetes por flight case pronto para estrada** (por exemplo, uma fachada de 240 m² / 480 gabinetes é enviada em 80 flight cases), protegendo as tiras de LED abertas contra a vibração de empilhadeiras ou do frete marítimo, com o respaldo da nossa garantia de 3 anos.

**Q5: Como nossa agência criativa deve renderizar conteúdo para uma parede transparente P3.91–7.82?**

Para obter o máximo contraste em uma tela transparente, crie conteúdo com **fundos pretos puros (RGB 0,0,0)**. Em uma tela de LED transparente, os pixels pretos se apagam por completo e viram vidro invisível! Evite fundos brancos em quadro inteiro, que obscurecem o vidro do edifício e consomem o máximo de energia (800 W/m² vs. 240 W/m² em animações dinâmicas sobre fundo preto).

![Flight cases prontos para estrada com gabinetes de painel de LED na área de expedição da fábrica da Asia Vision em Shenzhen](/blog/images/asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide/factory-dispatch-flight-cases-packing.jpg)

*Expedição em flight cases na fábrica da Asia Vision em Shenzhen. Os gabinetes transparentes outdoor de 1.000 x 500 mm seguem 6 unidades por flight case para proteção na exportação (foto da fábrica Asia Vision)*

## Normas técnicas e referências verificadas

- <a href="https://www.weylan-d.com/blog/detail/296/" rel="nofollow">FM6373</a>
- <a href="https://www.yuchip-led.com/1920hz-vs-3840hz-vs-7680hz/" rel="nofollow">Guia de taxa de atualização</a>
- <a href="https://www.ledincloud.com/novastar-vx16s/" rel="nofollow">NovaStar VX16s</a>
- <a href="https://oss.novastar.tech/uploads/2025/10/VX1000-Pro-All-in-One-Controller-Specifications-V1.2.0.pdf" rel="nofollow">VX1000 Pro</a>

## Guias de engenharia relacionados

- [Outdoor Led Grille Vs Transparent Vs Solid Facade Guide](/blog/outdoor-led-grille-vs-transparent-vs-solid-facade-guide)
- [Indoor Module On Frame Vs Die Cast Cabinet Led Guide](/blog/indoor-module-on-frame-vs-die-cast-cabinet-led-guide)
- [Virtual Pixel Vs Physical Pixel Cob Led Buying Guide](/blog/virtual-pixel-vs-physical-pixel-cob-led-buying-guide)

## Sobre o autor

**David · Co-Founder**

Orientação de engenharia e conformidade de exportação da fábrica de painéis de LED da Asia Vision Technology, de 5.000 m², em Shenzhen — abrangendo COB, SMD, GOB, fachadas transparentes e entrega global de projetos conforme IEC/UL/CE. Contato: +86-172-7666-5558.

*Nota sobre os valores de referência:* todos os preços em USD/m², configurações de embalagem e valores ópticos/de energia deste guia e de seus gráficos são referências indicativas FOB de fábrica em Shenzhen, baseadas em configurações de exemplo de 2026, e não constituem proposta comercial vinculante; as especificações finais, as condições de embalagem e os preços são confirmados por projeto em uma Proforma Invoice por escrito.

## Solicite um mapa de resolução da fachada transparente e um teste em vídeo de amostra

Especificar uma fachada de mídia transparente exige alinhar o espaçamento dos montantes da fachada de vidro, o peso próprio estrutural (≤14,5 kg/gabinete) e o escalonamento do controle NovaStar. Compare nossas arquiteturas outdoor transparentes e sólidas na [Série COB EH-PRO](https://asiavisionled.com/products/cob-eh-pro), na [Série COB EF](https://asiavisionled.com/products/cob-ef) e na [Série D-PRO Outdoor](https://asiavisionled.com/products/d-pro), ou **[entre em contato com a equipe de engenharia de fachadas da Asia Vision](https://asiavisionled.com/contact)** com seus desenhos de elevação de vidro para receber um layout de gabinetes, um mapa de resolução VX16s/VX1000 Pro e uma cotação FOB detalhada.

[Solicitar cotação de engenharia](https://asiavisionled.com/contact) · [Falar pelo WhatsApp](https://wa.me/8617276665558)
