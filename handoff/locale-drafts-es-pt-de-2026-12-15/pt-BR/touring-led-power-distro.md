---
source_url: https://asiavisionled.com/blog/touring-led-power-distro
target_lang: pt-BR
path: /pt/blog/touring-led-power-distro
source_path: /blog/touring-led-power-distro
title: "Distribuição Elétrica de LED para Turnês, Cam-Lok e Orçamento de Energia"
description: "Como especificar energia para painel de LED em turnês: orçamento AC, conectores Cam-Lok ou do local e rack de distribuição versus valores DC do gabinete — e o que confirmar no orçamento."
noindex: true
hreflang: none
review_status: draft
not_for_indexing: true
word_qa_status: pass
sentence_qa_status: pass
glossary_exceptions: []
human_review_required: true
notes: "Rascunho em pt-BR traduzido da Wave 9. Terminologia alinhada ao glossário Asia Vision (aluguel, turnê, painel de LED, parede de LED, gabinete, orçamento, garantia de 3 anos, expedição de fábrica em 18 dias)."
---

[Início](/) › [Blog](/blog/) › Distribuição Elétrica de LED para Turnês, Cam-Lok e Orçamento de Energia

# Distribuição Elétrica de LED para Turnês, Cam-Lok e Orçamento de Energia

2026-11-15 · Asia Vision · Turnês

**O que são uma distribuição elétrica (distro) e um orçamento de energia de LED para turnês?** É o plano que leva a corrente alternada (AC) de uma chave seccionadora do local (company switch), de um gerador ou de uma alimentação predial, passando por um rack de distribuição e pelos conectores escolhidos pela turnê, até os gabinetes que compõem uma parede de LED para aluguel. A decisão de compra não é qual marca de fonte de alimentação está dentro de um gabinete. É se a solicitação de cotação (RFQ) declara a carga AC, o padrão de conector, quem fornece o rack de distribuição e como o orçamento energético foi calculado — ou se uma tensão DC de gabinete, uma alegação de “baixo consumo” ou um esquema genérico de circuito interno acaba sendo usado no lugar de um plano real de show.

Este guia é destinado a empresas de aluguel, eletricistas de turnê, eletricistas de produção e integradores que especificam uma parede de LED para shows, festivais ou palcos temporários. Ele cobre apenas o alimentador de turnê, o rack de distribuição (distro) e o orçamento de energia. O dimensionamento de fontes internas de gabinete e fontes reserva está no [guia de fonte de alimentação para parede de LED](/blog/led-power-supply-guide). Circuitos, cabos e proteção para instalação fixa estão no [guia de distribuição elétrica](/blog/led-display-power-distribution-guide) e no [guia de projeto elétrico](/blog/led-display-power-design-guide); essas páginas devem ser consultadas pelos princípios elétricos, não copiadas como rider de turnê. A redundância de sinal, energia e placa receptora para shows ao vivo é uma cláusula separada e está no [guia de redundância para parede de LED de aluguel em shows ao vivo](/blog/rental-led-wall-redundancy-live-shows). A escolha de gabinetes para estrada está no [guia de painel de LED COB de aluguel para turnês](/blog/cob-rental-led-display-touring-guide).

## Por Que a Energia de Turnês É Especificada Separadamente

Uma turnê não conecta a parede de LED a um circuito predial projetado junto com o painel. A alimentação pode ser uma company switch, um gerador ou uma entrada do local que também precisa alimentar áudio, iluminação e vídeo. O conector pode ser Cam-Lok, PowerLock ou um equivalente local, ou ainda uma tomada específica do espaço que a parede nunca encontrou antes. A montagem (load-in) é curta, a parede é remontada todo dia ou toda semana, e quem assina o rider elétrico muitas vezes não é quem escolheu os gabinetes. Se a RFQ mencionar apenas pixel pitch, tamanho do gabinete e “energia incluída”, o fornecedor fica livre para cotar o lado DC de um módulo e deixar o alimentador, o distro, a corrente de partida (inrush) e o adaptador de conector para o local — ou descobrir tarde demais que a parede não liga na alimentação alocada.

Deixe claro, por escrito, onde termina o mundo do local ou do gerador e onde começa o mundo do LED. Um pacote completo de distribuição fornecido junto com a parede é um desenho. Gabinetes que se conectam a um distro que a produção já transporta é outro. Ambos podem estar corretos; a especificação precisa escolher um deles e declarar quem dimensiona, fornece, aterra e dá suporte a essa interface.

## O Que Deve Constar no Orçamento de Energia

Um orçamento de energia útil para turnês é específico sobre o lado AC, as condições de operação e o método, sem copiar um folheto comercial para o rider:

- a alimentação que a parede precisa aceitar: tensão, frequência, número de fases e se a fonte é energia do local, company switch ou gerador, declarada como a alimentação alocada pela produção e não como um rótulo promocional de “baixo consumo”;
- o padrão de conector que a turnê ou o local realmente utiliza — Cam-Lok, PowerLock ou equivalente local nomeado — incluindo gênero, código de cores ou convenção de ligação caso o local já adote um, e quem fornece eventuais adaptadores;
- um orçamento de energia para a parede proposta em uma condição operacional declarada (luminância ou carga de pixels definida, além de um ponto de pior caso ou branco total se o show puder exigir isso), destacando separadamente média e pico ou corrente de partida (inrush) quando forem diferentes;
- como esse orçamento foi montado: valores por gabinete ou por metro quadrado, tamanho da matriz, eventual fator de diversidade ou simultaneidade e se processadores, racks de envio e extensores de fibra ou cobre compartilham a mesma alimentação;
- o próprio distro: como o alimentador é dividido para a parede, proteção e seccionamento, aterramento e equipotencialização, e como cabos para área externa ou palco úmido são tratados caso o evento ocorra ao ar livre;
- quem fornece o distro, os rabichos alimentadores (feeder tails) e o trecho final até os gabinetes, e se versões internas e externas da mesma série compartilham esses detalhes — a própria página da [S Series](/products/s-series) observa que detalhes de travamento e energia podem diferir entre opções internas e externas.

Este artigo não inventa um valor em quilowatts, uma amperagem de Cam-Lok, uma receita trifásica nem um fator de diversidade. Esses números pertencem à parede proposta, ao brilho previsto e à alimentação alocada. Coloque o formato da energia do local ou do gerador no anexo e peça ao fornecedor que projete para ele, em vez de pedir que adivinhe ou tratar a corrente DC de um gabinete como se fosse a capacidade do alimentador.

A Figura 1 mostra a traseira de uma parede de LED de turnê durante a montagem: uma matriz suspensa de gabinetes sendo cabeada de um lado e técnicos realizando conexões de energia e sinal na parte traseira dos gabinetes do outro. O último trecho entre o distro e esses gabinetes faz parte do orçamento, não apenas o conector na company switch.

![Vista dividida da traseira de uma parede de LED de turnê: equipe trabalhando ao longo da parte traseira de uma matriz suspensa de gabinetes e técnicos conectando cabos de energia e sinal na traseira dos gabinetes sob luz roxa de palco](/blog/images/daily-1115/touring-wall-rear-cabling.webp)
*Figura 1. Traseira de uma parede de LED de turnê durante o cabeamento (biblioteca de imagens da Asia Vision).*

## O Que as Páginas de Produto Publicam e Não Publicam

Nenhuma das páginas de produtos de aluguel da Asia Vision voltadas para turnês publica conector Cam-Lok ou PowerLock, capacidade de alimentador AC, modelo de distro, orçamento de quilowatts em nível de parede, fator de potência ou corrente de inrush, nem declaração trifásica ou de gerador. Esse é o ponto de partida da RFQ: a interface AC e o orçamento precisam ser solicitados e confirmados no orçamento comercial para a série, o pixel pitch e a matriz propostos. Não deduza um plano de alimentador a partir do brilho, de uma frase de “baixo consumo” ou de uma tensão DC publicada.

O que essas páginas realmente publicam — e que é relevante para escolher o gabinete de turnê, não para certificar o distro — é o seguinte. A [S Series](/products/s-series) é uma plataforma competitiva de aluguel interno e externo para eventos, palcos, igrejas e instalações temporárias, com SMD P1.95 / P2.6 / P2.97 / P3.91 interno e P2.97 / P3.91 / P4.81 externo, módulo interno de 250 × 250 mm e módulo externo de 250 × 500 mm, e plataforma unificada de gabinetes de 500 × 500 / 500 × 1000 mm (interno sem tampa traseira; externo com tampa traseira plástica). A página declara que os modelos internos e externos compartilham o sistema de controle e que detalhes de travamento e energia podem variar entre versões internas e externas. Ela não publica tensão de alimentação, corrente, potência nem conector na tabela resumida de especificações.

A [COB ZH](/products/cob-zh) é uma série COB robusta de turnê para palcos e eventos externos: P1.95 / P2.6, COB flip-chip, módulo de 250 × 250 mm, gabinete de alumínio fundido sob pressão de 500 × 1000 × 94 mm, taxa de atualização ≥7680 Hz, brilho de 4000 cd/m², taxa de contraste ≥10000:1, curvatura de −7,5° a +7,5° e resistência ao vento de até 20 m/s. A página menciona cátodo comum opcional para economia de energia e descreve “baixo consumo de energia” de forma qualitativa. Também observa que o gabinete maior de 500 × 1000 mm reduz a quantidade de travas, pontos de rigging e passagens de cabo por metro quadrado. Nada disso constitui orçamento AC, especificação de distro ou padrão de conector. A [COB Z](/products/cob-z) é uma série COB de aluguel (P1.95 / P2.6, P0.97 / P1.3 virtual opcional, flip chip, módulo de 250 × 250 mm, gabinete de 500 × 500 mm com arco de ±5° e montagem em ângulo reto, sem tampa traseira, taxa de atualização ≥7680 Hz, brilho de 1200 cd/m², DC 4,2 V, corrente máxima 6 A). A tensão e a corrente publicadas referem-se à alimentação DC do gabinete, não a um alimentador AC, não a uma classificação Cam-Lok e não a um orçamento de energia de toda a parede. Um brilho alto ou taxa de atualização elevada publicados são propriedades ópticas ou de varredura para câmera da parede, não evidência de que o distro da turnê foi dimensionado.

A Figura 2 mostra um show ao vivo em arena com um grande painel de LED lateral, palco iluminado e público em pé. A parede precisa ligar e permanecer estável na alimentação alocada por toda a duração do show; essa é a condição para a qual o orçamento de energia deve ser escrito, não uma média de showroom.

![Show em arena visto da plateia, com um grande painel de LED lateral exibindo um guitarrista, palco iluminado e público em pé segurando bastões luminosos](/blog/images/daily-1115/touring-live-arena-show.webp)
*Figura 2. Show ao vivo em arena com parede de LED de turnê (biblioteca de imagens da Asia Vision).*

## Conectores, Distro e o Gabinete

Não existe um único conector correto. Cam-Lok é comum em muitas turnês e casas de show na América do Norte; PowerLock e outros padrões monopolares ou multipinos do local são comuns em outras regiões; alguns edifícios oferecem apenas uma entrada local. A especificação deve nomear o padrão que a produção efetivamente encontrará, incluindo quem fornece rabichos ou adaptadores, em vez de pressupor que a entrada de energia do gabinete já adota esse conector. Um rack de distribuição que divide o alimentador em circuitos protegidos para a parede pode ser fornecido junto com o aluguel ou ser um rack do local ou da produção ao qual a empresa de LED se conecta. Qualquer um dos dois formatos funciona se estiver declarado, se o aterramento estiver definido e se o último trecho até os gabinetes estiver claramente no escopo de alguém.

O que a especificação não pode fazer é tratar o lado DC do gabinete como o plano de turnê. Um valor publicado de 4,2 V e 6 A na COB Z, ou uma menção qualitativa de economia de energia ou “baixo consumo” na COB ZH, diz algo sobre o módulo ou gabinete. Não informa a corrente AC na company switch, a corrente de partida quando uma grande parede é energizada, como as fases são equilibradas nem se versões internas e externas de uma série compartilham a mesma entrada elétrica. Se um gateway, processador ou extensor de fibra compartilhar a mesma alimentação, declare isso. Se forem necessários rabichos para área externa ou palco úmido, declare isso. Se a fronteira ficar indefinida, o acréscimo de última hora costuma ser um distro, um adaptador ou uma alimentação na qual a parede não consegue ligar.

## O Que Colocar na RFQ

Uma RFQ funcional de energia para turnês define a alimentação alocada e a fronteira de responsabilidade, solicitando um orçamento energético em vez de uma preferência de marca:

**Redação sugerida para RFQ:**
“O proponente deverá informar como a parede de LED proposta será alimentada a partir da fonte do local, company switch ou gerador descritos no [anexo], incluindo tensão AC, frequência e número de fases, o padrão de conector (por exemplo, Cam-Lok, PowerLock ou entrada predial nomeada) e se um rack de distribuição (distro), rabichos alimentadores ou adaptadores estão incluídos. O proponente deverá declarar um orçamento de energia para a série, pixel pitch e matriz propostos em uma luminância ou carga de pixels especificada, identificando média, pico e corrente de partida (inrush) quando diferirem, junto com o método de cálculo utilizado. Tensão ou corrente DC de gabinete, alegação qualitativa de ‘baixo consumo’ ou esquema genérico de circuito interno não são aceitos como orçamento de energia de turnê. Interfaces e cargas não publicadas na página do produto deverão ser confirmadas no orçamento.”

Anexe a alimentação alocada, o conector que o local ou a turnê já utiliza, se a parede será interna, externa ou ambas, o tamanho da matriz e se processadores e racks compartilham a alimentação. Se o eletricista de produção já definiu um limite de carga ou um padrão de conector, inclua isso no anexo e peça ao proponente que projete dentro desses parâmetros. As páginas de produto informam garantia de 3 anos e expedição de fábrica em 18 dias após confirmação do pedido; um pacote de distro, um adaptador específico do local, um estudo de carga ou uma visita de comissionamento podem levar mais tempo, e esse prazo deve entrar no cronograma do projeto, não na promessa padrão de envio.

## Como Solicitar Isso à Asia Vision

Para uma parede versátil de aluguel interno ou externo em plataforma unificada de gabinetes, comece pela S Series. Para uma parede robusta de turnê externa ou festival, comece pela COB ZH. Para uma parede COB de aluguel em palcos internos e eventos voltados para câmera, comece pela COB Z. Envie o tamanho da parede, o uso interno ou externo, a alimentação alocada caso já a tenha (tensão, fases e conector) e se precisa de distro no aluguel ou se conectará a um rack do local ou da produção. Confirmaremos a série de gabinetes e, no orçamento, quaisquer opções de energia, conectores ou distro que possam ser oferecidas. Não inventaremos uma classificação Cam-Lok, um orçamento em quilowatts nem um valor de alimentador AC que não estejam publicados na página do produto. Inicie a consulta pelo [formulário de contato](/contact).

## Perguntas Frequentes (FAQ)

**P: As páginas de produto da Asia Vision publicam conector Cam-Lok, distro ou orçamento de energia em nível de parede?**
R: Não. As páginas de S Series, COB ZH e COB Z não publicam conector Cam-Lok ou PowerLock, capacidade de alimentador AC, modelo de distro nem orçamento em quilowatts da parede. Solicite a interface AC e o orçamento para a matriz proposta e confirme ambos na cotação.

**P: A tensão DC ou corrente máxima publicada do gabinete serve como orçamento de energia de turnê?**
R: Não. A COB Z publica DC 4,2 V e corrente máxima de 6 A como alimentação DC do gabinete. Isso não é valor de alimentador AC, não é classificação Cam-Lok e não é orçamento para a parede completa. Da mesma forma, o cátodo comum opcional e o termo ‘baixo consumo de energia’ da COB ZH não substituem um orçamento em quilowatts.

**P: Este artigo substitui os guias de fonte de alimentação ou de distribuição elétrica?**
R: Não. Esta página cobre apenas o alimentador de turnê, o distro e o orçamento de energia do show. Dimensionamento de fontes de gabinete, circuitos de instalação fixa e redundância para shows ao vivo são especificados em seus respectivos guias.

**P: Por qual série devo começar para uma parede de turnê?**
R: Use a S Series para uma plataforma versátil de aluguel interno ou externo, a COB ZH para uma parede robusta de turnê externa ou festival e a COB Z para uma parede COB de aluguel em palcos internos ou voltados para câmera. Confirme os detalhes de energia, conector e distro da configuração escolhida no orçamento.

## Fontes

- Páginas de produto da Asia Vision: S Series, COB ZH, COB Z (especificações conforme publicadas em novembro de 2026).
- Nenhuma dessas páginas de produto publica conector Cam-Lok ou PowerLock, capacidade de alimentador AC, modelo de distro, orçamento de quilowatts em nível de parede nem valores de inrush ou fator de potência. A COB Z publica DC 4,2 V e corrente máxima de 6 A como alimentação DC do gabinete, não como dado de distro AC. A COB ZH menciona cátodo comum opcional e baixo consumo qualitativo. A página da S Series observa que detalhes de travamento e energia podem diferir entre versões internas e externas. Qualquer valor de alimentador, conector ou orçamento deve ser confirmado na cotação.
- Cam-Lok, PowerLock e outras entradas monopolares ou prediais são famílias de conectores do setor; a escolha correta é o padrão que o local ou a turnê realmente utiliza. Valide a alimentação alocada, o aterramento, os conectores e a aprovação técnica com o eletricista de produção do projeto e com o local. Não trate uma corrente DC de gabinete nem uma alegação de ‘baixo consumo’ como capacidade de alimentador ou conector.

## Artigos Relacionados

- [Guia de Fonte de Alimentação para Parede de LED: Tensão, Cálculo de Carga e Fontes Reserva](/blog/led-power-supply-guide)
- [Distribuição Elétrica para Painel de LED: Carga, Circuitos e Cabeamento](/blog/led-display-power-distribution-guide)
- [Guia de Projeto Elétrico para Painel de LED para Instaladores em 2026](/blog/led-display-power-design-guide)
- [Redundância de Parede de LED de Aluguel para Shows ao Vivo: Guia 2026](/blog/rental-led-wall-redundancy-live-shows)
- [Painel de LED COB de Aluguel para Turnês: Guia do Comprador 2026](/blog/cob-rental-led-display-touring-guide)

Especificando uma parede para turnê ou festival em que alimentador, conector e orçamento de energia são decisivos? Envie o tamanho da parede, o uso interno ou externo e a alimentação alocada caso disponha dela, e responderemos com os dados de gabinete e os detalhes de energia ou distro que podem ser confirmados para essa configuração. [Iniciar uma consulta de projeto](/contact).

- [Solicitar Orçamento](/contact)
- [WhatsApp](https://wa.me/8617276665558?text=Hi%20Asia%20Vision%21%20I%27d%20like%20help%20with%20an%20LED%20display%20project.)
