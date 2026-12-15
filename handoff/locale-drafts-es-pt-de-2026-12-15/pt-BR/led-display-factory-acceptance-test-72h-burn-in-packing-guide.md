---
source_url: https://asiavisionled.com/blog/led-display-factory-acceptance-test-72h-burn-in-packing-guide
target_lang: pt-BR
path: /pt/blog/led-display-factory-acceptance-test-72h-burn-in-packing-guide
source_path: /blog/led-display-factory-acceptance-test-72h-burn-in-packing-guide
title: "Verificação Pré-Embarque de Painel de LED: Guia de Teste de Burn-In de 72 Horas, Calibração por Lote, Peças de Reposição e Embalagem de Exportação para 2026 | Asia Vision"
description: "Guia técnico de compras: Verificação Pré-Embarque de Painel de LED — Teste de Burn-In de 72 Horas, Calibração por Lote, Peças de Reposição e Embalagem de Exportação para 2026."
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

# Verificação Pré-Embarque de Painel de LED: Guia de Teste de Burn-In de 72 Horas, Calibração por Lote, Peças de Reposição e Embalagem de Exportação para 2026

Na aquisição internacional B2B de painéis de LED — em que as condições comerciais padrão são 30% de sinal via T/T e 70% de saldo antes do embarque — o controle de qualidade mais crítico acontece nas 72 horas imediatamente anteriores ao encaixotamento dos gabinetes. Depois que um contêiner marítimo de 40 pés deixa Shenzhen ou Guangzhou rumo a Roterdã, Los Angeles ou Limassol ([Guia de Importação de Painéis de LED no Chipre](https://asiavisionled.com/blog/cyprus-led-display-market)), descobrir uma solda fria, um módulo de lote com comprimento de onda divergente ou uma base de caixa de madeira fora das normas no porto de destino transforma um ajuste simples de fábrica em milhares de dólares de mão de obra em campo ou custos de armazenagem alfandegária (demurrage).

Enquanto nossos guias sobre seleção de fornecedores de painéis de LED na China e redação de especificações técnicas abordam como avaliar um fabricante antes de pagar o sinal, este guia técnico pré-embarque detalha o que acontece dentro da fábrica de 5.000 m² da Asia Vision Technology em Shenzhen antes do envio do seu pedido: a física do nosso protocolo de teste de envelhecimento / burn-in de 72 horas, como interpretar corretamente o MTBF em comparação à vida útil de 75.000–100.000 horas segundo as <a href="https://www.lightingeurope.org/images/guidelines/LightingEurope_-_Guide_-_Lifetime_Metrics_-_WG_APPROVED_-_20250107.pdf" rel="nofollow">diretrizes EN IEC 62717 / LightingEurope</a>, o cálculo de peças de reposição do mesmo lote e como escolher entre **caixas de madeira compensada isentas da ISPM 15, flight cases com rodízios e caixas de papelão para transporte aéreo** conforme a <a href="https://www.ippc.int/static/media/files/publication/en/2017/02/ISPM_15_ED_En_2017-02-10.pdf" rel="nofollow">IPPC ISPM 15</a> e as <a href="https://www.aphis.usda.gov/plant-imports/wood-packaging-material/import" rel="nofollow">regras de importação da USDA APHIS</a>.

> **Resumo Técnico e Escopo**
> Guia técnico de compras: Verificação Pré-Embarque de Painel de LED — Teste de Burn-In de 72 Horas, Calibração por Lote, Peças de Reposição e Embalagem de Exportação para 2026.

## Por Dentro da Cadeia de Produção e Qualidade de 18 Dias na Fábrica da Asia Vision em Shenzhen

Um Teste de Aceitação em Fábrica (FAT) confiável só é possível quando o fornecedor controla as etapas anteriores de montagem, em vez de comprar gabinetes prontos de intermediários terceirizados. Na [fábrica de 5.000 m² com certificação ISO 9001:2015 da Asia Vision em Shenzhen](https://asiavisionled.com/factory) (operada por mais de 50 especialistas em produção distribuídos em **8 linhas IC e 7 linhas SMT de LED**), cada pedido passa por quatro portões documentados de controle de qualidade dentro do nosso ciclo de **expedição de fábrica em 18 dias após confirmação do pedido** (15 a 20 dias úteis de produção padrão):

1. **Inspeção de Materiais Recebidos (IQC) e Montagem SMT Automatizada**: Três máquinas pick-and-place de alta velocidade (MPM / MSM, com **capacidade diária superior a 50.000 módulos de LED**) montam as placas de circuito impresso utilizando soldagem por refluxo sem chumbo e **Inspeção Automatizada de Pasta de Solda (SPI)**, detectando defeitos de volume de solda antes do início do ciclo térmico.
2. **Encapsulamento Flip-Chip COB em Sala Limpa Classe 10.000 e AOI**: Para nossas linhas **[COB EH-PRO](https://asiavisionled.com/products/cob-eh-pro)**, **[COB EF](https://asiavisionled.com/products/cob-ef)**, **[COB Z](https://asiavisionled.com/products/cob-z)**, **COB CV-PRO** e **RH-PRO COB**, os chips LED flip-chip são fixados em uma sala limpa antiestática Classe 10.000 e verificados por **Inspeção Óptica Automatizada (AOI)** ([Guia COB vs. SMD vs. GOB](https://asiavisionled.com/blog/cob-vs-smd-vs-gob-encapsulation)).
3. **Controle de Qualidade em Processo (IPQC) e Testes em Câmara Ambiental**: Gabinetes para exterior (como **D-PRO**, **[COB EH-PRO](https://asiavisionled.com/products/cob-eh-pro)** e **Transparente Exterior P3.91–7.82**) passam por verificação em **câmara de teste de impermeabilidade IP65**, enquanto estruturas para turnê (touring) passam por ensaios de vibração e queda.
4. **Teste de Envelhecimento / Burn-In de 72 Horas em Parede Completa e OQC**: Cada parede de LED montada — juntamente com seus respectivos módulos de peças de reposição do mesmo lote — permanece energizada continuamente por **72 horas** no laboratório de envelhecimento e é calibrada com medidores **Chroma / LightSpace** antes do encaixotamento.

![Máquina de inserção SMT Yamaha de alta velocidade montando placas de circuito de painel de LED na linha de produção](/blog/images/led-display-factory-acceptance-test-72h-burn-in-packing-guide/smt-placement-machine-led-module-line.jpg)
*Montagem automatizada de componentes SMT nas 7 linhas SMT de LED da Asia Vision em Shenzhen (foto de fábrica da Asia Vision).*

![Técnico com vestimenta de sala limpa operando uma máquina de montagem COB no chão de fábrica](/blog/images/led-display-factory-acceptance-test-72h-burn-in-packing-guide/cob-assembly-line-shenzhen-factory.jpg)
*Encapsulamento flip-chip COB em sala limpa Classe 10.000 e inspeção óptica na unidade fabril da Asia Vision em Shenzhen (foto de fábrica da Asia Vision).*

## Por Que o Burn-In Contínuo de 72 Horas Importa: Eliminando Falhas Precoces Antes da Embalagem

Na engenharia de confiabilidade de semicondutores e montagem de PCBs, as falhas de componentes seguem a "curva da banheira": uma **fase inicial de mortalidade infantil** elevada nas primeiras 24 a 72 horas de estresse térmico e elétrico, seguida por anos de baixa taxa de falhas aleatórias e, finalmente, pelo desgaste gradual.

Quando um módulo de LED é energizado pela primeira vez, defeitos microscópicos de fabricação — como uma ligação por fio ou pad flip-chip marginal, uma solda fria em um pino de CI driver, um capacitor fraco dentro de uma fonte de alimentação chaveada de 5V ou 4,5V, ou um conector HUB75E frouxo — manifestam-se à medida que a expansão térmica cicla a placa entre a temperatura ambiente e o equilíbrio operacional.

### O Que Verificar Durante o Teste de Burn-In de 72 Horas na Fábrica

Quer você visite nossa fábrica em Shenzhen pessoalmente ou solicite um **tour de FAT por vídeo ao vivo** ([Página de Visita à Fábrica](https://asiavisionled.com/factory)), verifique estes cinco padrões de teste e métricas antes de aprovar o embarque:

- **Teste Térmico e de Estabilidade de Tensão em Branco Total**: Opere a parede de LED em 100% de balanço de branco para verificar o consumo máximo de energia (por exemplo, **pico de 800 W/m²** em nossos painéis transparentes P3.91–7.82 e painéis gradeados P10.4/P15.625, conforme abordado em nosso [Guia de Fontes de Alimentação para Painéis de LED](https://asiavisionled.com/blog/led-power-supply-guide)) e verificar pontos quentes localizados ou queda de tensão CC no final das cadeias de alimentação.
- **Varredura de Defeitos em Vermelho, Verde, Azul Puros e Preto**: Alterne entre padrões de teste 100% Vermelho, 100% Verde, 100% Azul e 0% Preto para identificar LEDs mortos, subpixels travados acesos (linhas de curto-circuito tipo "lagarta") ou efeito fantasma (ghosting — eliminado por circuitos dedicados de supressão de ghosting em nossas placas driver FM6373 / ICN2153).
- **Verificação da Taxa de Pixels Fora de Controle**: Nas especificações de projeto da Asia Vision (como as fichas técnicas de nossos painéis gradeados para exterior P10.4 e P15.625), a **Taxa de Pixels Fora de Controle nominal é inferior a 0,0002** (menos de 2 pontos fora de controle a cada 10.000 pixels físicos). Na inspeção final OQC após o burn-in de 72 horas, qualquer módulo que apresente pixel morto ou travado durante o envelhecimento é reparado ou substituído antes da embalagem final e liberação OQC (os limites exatos de aceitação de pixels mortos e os termos de correção são definidos no contrato de exportação / PI assinado de cada projeto).
- **Balanço de Branco em Estado Aquecido e Backup do Arquivo de Calibração**: Conforme detalhado em nosso [Guia de Calibração de Balanço de Branco para Painéis de LED](https://asiavisionled.com/blog/led-display-white-balance-calibration-guide), os LEDs alteram sua cromaticidade ao aquecer. A calibração Chroma / LightSpace deve ser registrada após o painel atingir o equilíbrio térmico, e o banco de dados `.rcfgx` / calibração resultante deve ser arquivado em um pendrive USB enviado junto com a carga, além de gravado nas placas receptoras.

![Cronograma de produção de 18 dias na fábrica de painéis de LED e curva de triagem de mortalidade infantil no burn-in contínuo de 72 horas](/blog/images/led-display-factory-acceptance-test-72h-burn-in-packing-guide/led-display-factory-acceptance-test-72h-burn-in-packing-guide-data-chart-1-v1.jpg)
*Figura: Fluxo de fabricação de 18 dias da Asia Vision em Shenzhen e curva de triagem de defeitos do teste de burn-in contínuo de 72 horas.*

## Como Ler Corretamente os Dados de Confiabilidade na Ficha Técnica: Vida Útil de 100.000 Horas vs. MTBF ≥5.000 Horas

Compradores que analisam um orçamento técnico da Asia Vision frequentemente notam dois valores de horas muito diferentes na mesma ficha técnica — por exemplo, em nossos painéis gradeados para exterior P10.4 e P15.625:

- **Vida Útil do LED**: **75.000 a 100.000 horas** (e **100.000 horas** nas séries Transparente Exterior P3.91–7.82, [M-PRO](https://asiavisionled.com/products/m-pro) e [COB EH-PRO](https://asiavisionled.com/products/cob-eh-pro)).
- **MTBF (Tempo Médio Entre Falhas)**: **≥5.000 horas**.

Por que um número é 100.000 horas e o outro é ≥5.000 horas? De acordo com a estrutura europeia de desempenho de módulos de LED <a href="https://www.lightingeurope.org/images/guidelines/LightingEurope_-_Guide_-_Lifetime_Metrics_-_WG_APPROVED_-_20250107.pdf" rel="nofollow">EN IEC 62717 / IEC 62722-2-1 (Diretrizes LightingEurope 2025)</a>, os sistemas de LED devem separar a **degradação gradual do fluxo luminoso** da **falha abrupta de componentes**:

1. **Degradação Gradual do Fluxo Luminoso (Vida Útil do LED / Vida Útil Mediana Lx, 75.000–100.000 Horas)**: Chips semicondutores de LED raramente param de emitir luz subitamente; em vez disso, sua emissão luminosa decai gradualmente ao longo de dezenas de milhares de horas. Pela EN IEC 62717, a **Vida Útil Mediana (Lx, como L70B50 ou L50B50)** define as horas de operação até que 50% da população de LEDs decaia para x% do brilho inicial (observe que a LightingEurope recomenda limitar os valores declarados de vida útil a 100.000 horas e sempre combiná-los com planos de redução térmica em climas quentes).
2. **Eventos Abruptos do Sistema ou Eletrônica de Controle (MTBF ≥5.000 Horas)**: Um videowall de LED completo contém centenas de fontes de alimentação chaveadas, placas receptoras, cabos flat e conectores de aviação. Um **MTBF ≥5.000 horas** (mais de 208 dias de operação contínua 24/7 — ou mais de 1,1 ano a 12 horas/dia — entre qualquer evento isolado de manutenção de componente no sistema) mede o intervalo antes que um módulo individual, fonte de alimentação ou cabo exija troca de rotina.

Como a substituição de um módulo ou fonte leva apenas alguns minutos quando há peças de reposição do mesmo lote disponíveis, o seu **kit de peças de reposição** é o que conecta o intervalo de manutenção do sistema de 5.000 horas à vida útil de 100.000 horas da parede de LED.

## Cálculo de Peças de Reposição do Mesmo Lote: Quanto Pedir no Embarque Inicial

Nunca espere até o segundo ano para encomendar módulos de LED de reposição. Mesmo dentro do mesmo encapsulamento de LED (como NationStar SMD1921, SMD3535 ou SMD1515, ou nosso flip-chip COB próprio), lotes de produção adjacentes fabricados com seis meses de diferença apresentam comprimentos de onda dominantes (medidos em nanômetros) e faixas de fluxo luminoso (bins) ligeiramente distintos.

Veja como a Asia Vision estrutura as peças de reposição em nossas listas de materiais (BOMs) documentadas de projeto:

- **Proporção de Módulos Ativos vs. Reposição (Exemplo Verificado de 4,08%)**: Em um **orçamento de amostra documentado de 10 m² para P1.86 Interior Módulo sobre Estrutura**, a parede ativa requer **196 módulos** (320 × 160 mm), e o orçamento envia **204 módulos no total — incluindo 8 módulos de reposição do mesmo lote (8 ÷ 196 = 4,08%)**, além de um kit de acessórios sobressalentes contendo colunas magnéticas extras e chicotes CC de 5V.
- **Alocação Recomendada para Frotas e Projetos (3% a 5%)**: Para instalações fixas e frotas de turnê ([Guia de Passarela e Desfiles de Moda em LED](https://asiavisionled.com/blog/led-fashion-runway-guide)), especifique **3% a 5% de módulos de reposição do mesmo lote**, **2% a 3% de fontes de alimentação sobressalentes**, **2% de placas receptoras sobressalentes** e cabos jumpers HUB75E / conectores impermeáveis de aviação sobressalentes no pedido de compra inicial, e confirme que todos os módulos de reposição passem pelo teste de envelhecimento e calibração junto com a parede principal durante o burn-in de 72 horas.

![Parte traseira de um módulo de LED mostrando a PCB, CIs drivers, pontos de solda e suportes magnéticos](/blog/images/led-display-factory-acceptance-test-72h-burn-in-packing-guide/module-pcb-back-driver-ic-inspection.jpg)
*Montagem traseira da PCB de um módulo de LED da Asia Vision. Os módulos de reposição do mesmo lote passam por envelhecimento junto com a parede principal para que as peças sobressalentes correspondam ao mesmo bin e calibração (foto de produto da Asia Vision).*

## Engenharia de Embalagem de Exportação: Flight Cases vs. Caixas de Compensado ISPM 15 vs. Caixas de Papelão

A forma como o seu painel de LED é embalado determina tanto o valor do frete quanto a liberação ágil da carga na alfândega. Abaixo está uma comparação lado a lado dos **três formatos exatos de embalagem de exportação** documentados nas faturas proforma (PIs) de novembro de 2026 da Asia Vision:

| **Formato de Embalagem de Exportação** | **Exemplo Documentado de Projeto Asia Vision (Dados Verificados de PI)** | **Densidade de Embalagem e Matemática Unitária** | **Melhor Modal de Envio e Tipo de Projeto** | **Status Alfandegário e Fitossanitário ISPM 15** |
| :--- | :--- | :--- | :--- | :--- |
| Caixa de Madeira Compensada Internacional (胶合板木箱) | Painel Gradeado Exterior P10.4 / P15.625 de 240 m² (orçamento de amostra de 240 m² FOB Porto da China, nov. 2026) | 240 gabinetes (1.000 × 1.000 mm) embalados em 80 caixas de madeira compensada = 3 gabinetes (3,0 m²) por caixa (incluídas sem cobrança separada de embalagem nesse orçamento específico de amostra de 240 m² FOB; custos de embalagem em outros pedidos dependem do escopo do pedido e da PI por escrito) | Transporte marítimo (FCL/LCL, 3–6 semanas) ou ferroviário para instalações fixas em exterior ou interior | O compensado industrializado é isento conforme a <a href="https://www.ippc.int/static/media/files/publication/en/2017/02/ISPM_15_ED_En_2017-02-10.pdf" rel="nofollow">IPPC ISPM 15 Seção 3</a> e a <a href="https://www.aphis.usda.gov/plant-imports/wood-packaging-material/import" rel="nofollow">USDA APHIS</a>, desde que não haja travessas ou calços de madeira maciça não tratada ≥6 mm anexados. |
| Flight Case com Rodízios para Estrada (航空箱包装) | Painel Transparente Exterior P3.91–7.82 de 240 m² (orçamento de amostra de 240 m² FOB Porto da China, nov. 2026) | 480 gabinetes de alumínio fundido sob pressão (1.000 × 500 mm, ≤14,5 kg cada) embalados em 80 flight cases = 6 gabinetes (3,0 m²) por flight case (incluídos sem cobrança separada de embalagem nesse orçamento específico de amostra de 240 m² FOB; custos de embalagem em outros pedidos dependem do escopo do pedido e da PI por escrito) | Frotas de aluguel e turnê ([E-PRO](https://asiavisionled.com/products/e-pro), [COB Z](https://asiavisionled.com/products/cob-z), X Series) e paredes modulares fundidas sob pressão que exigem montagens repetidas | Flight cases de compensado/metal/plástico são isentos das regras de madeira maciça da ISPM 15; reutilizáveis por toda a vida útil da frota de aluguel. |
| Caixas de Papelão Reforçado para Exportação (纸箱包装) | Kit de Amostra P1.86 Interior Módulo sobre Estrutura de 10 m² (FOB China) | 204 módulos (320 × 160 mm) + 38 fontes de alimentação + 24 placas embalados em 4 caixas de módulos + 1 caixa de acessórios (5 caixas no total) | Transporte aéreo expresso (DHL / FedEx / Carga Aérea, 5–10 dias) para kits de componentes e reposições urgentes | 100% papelão/espuma — totalmente isento de inspeções de embalagem de madeira. |

### Verificação Alfandegária Crítica: Evitando Retenções Portuárias pela ISPM 15 em Caixas de Madeira

Uma das surpresas logísticas mais caras para importadores de primeira viagem nos Estados Unidos, Canadá, Austrália ou União Europeia é receber uma **Notificação de Ação de Emergência (EAN)** de inspetores alfandegários devido ao material de embalagem de madeira (WPM).

Segundo o <a href="https://www.ippc.int/static/media/files/publication/en/2017/02/ISPM_15_ED_En_2017-02-10.pdf" rel="nofollow">Documento Explicativo ISPM 15 da Convenção Internacional de Proteção de Plantas (Seção 3: Artigos Isentos)</a> e os <a href="https://www.aphis.usda.gov/plant-imports/wood-packaging-material/import" rel="nofollow">Regulamentos de Importação de Material de Embalagem de Madeira da USDA APHIS</a>:

- **Por Que a Asia Vision Usa Caixas de Madeira Compensada**: Embalagens construídas **exclusivamente com material de madeira processada/industrializada** — como **compensado (胶合板), OSB, aglomerado ou chapa de fibra** — ou madeira com espessura inferior a 6 mm já passaram por alta temperatura e pressão durante a laminação com cola e são **isentas de tratamento térmico ISPM 15 e carimbo IPPC**.
- **Atenção a Travessas ou Escoras Híbridas de Madeira Maciça**: Conforme adverte explicitamente o <a href="https://www.ippc.int/static/media/files/publication/en/2017/02/ISPM_15_ED_En_2017-02-10.pdf" rel="nofollow">guia explicativo IPPC ISPM 15 (Página 7)</a>, se uma caixa usa painéis de compensado isentos mas incorpora **bases para empilhadeira, cantoneiras ou calços de contêiner de madeira maciça com espessura superior a 6 mm**, cada peça de madeira maciça deve ser descascada, tratada termicamente a uma temperatura central de **56 °C por pelo menos 30 minutos contínuos (HT)** (ou aquecimento dielétrico a 60 °C por 60 segundos) e carimbada de forma legível em duas faces verticais opostas com a **marca oficial da espiga de trigo IPPC, código ISO de duas letras do país (CN), número da instalação e código HT**.

Confirme sempre com seu agente de cargas e com nossa equipe logística antes do carregamento se o porto de destino exige bases 100% em compensado ou calços de madeira maciça HT com carimbo IPPC dentro do contêiner.

![Fileira de flight cases abertos preenchidos com gabinetes de painel de LED na área de expedição da fábrica antes do embarque](/blog/images/led-display-factory-acceptance-test-72h-burn-in-packing-guide/led-cabinets-in-open-flight-cases-before-shipping.jpg)
*Gabinetes de painel de LED acomodados em flight cases personalizados na doca de expedição da fábrica em Shenzhen após aprovação no OQC de 72 horas (foto de fábrica da Asia Vision).*

![Comparativo de embalagens de exportação para painel de LED: flight cases vs caixas de compensado ISPM 15 vs caixas de papelão colmeia por proteção e volume](/blog/images/led-display-factory-acceptance-test-72h-burn-in-packing-guide/led-display-factory-acceptance-test-72h-burn-in-packing-guide-data-chart-2-v1.jpg)
*Figura: Comparativo de embalagens de exportação entre flight cases, caixas de compensado ISPM 15 e aproveitamento de espaço em contêiner.*

## Checklist de Liberação Pré-Embarque (Antes de Liberar o Saldo de 70%)

Antes de autorizar o pagamento do saldo final de 70% via T/T, percorra estas seis etapas de verificação com seu engenheiro de conta da Asia Vision:

1. **Revise o Vídeo do Burn-In de 72 Horas e o Relatório OQC**: Confirme que sua parede completa (ou lote faseado) operou por 72 horas nos padrões branco total, R/G/B e vídeo, com zero pixels mortos ou travados na liberação OQC.
2. **Verifique o Backup do Arquivo de Calibração e da Placa Receptora**: Confirme que o arquivo de calibração Chroma / LightSpace e os arquivos de configuração de gabinete `.rcfgx` da NovaStar / Colorlight foram salvos em um pendrive USB embalado dentro da Caixa de Acessórios nº 1 e enviados por e-mail ao seu líder técnico.
3. **Confira as Peças de Reposição do Mesmo Lote no Packing List**: Verifique se a fatura comercial (Commercial Invoice) e o packing list discriminam seus módulos de reposição (ex.: 3%–5% do mesmo lote de LED), fontes de alimentação sobressalentes, placas receptoras sobressalentes e cabos sobressalentes.
4. **Confirme a Contagem de Volumes, Dimensões e Peso Bruto**: Verifique o número exato de caixas de compensado, flight cases ou caixas de papelão (por exemplo, 80 caixas para uma parede de 240 m² a 3,0 m² por caixa) para que sua equipe local de movimentação e empilhadeira esteja dimensionada para o dia da entrega.
5. **Audite os Documentos de Exportação e Alfândega**: Conforme destacamos em nosso [Guia de Importação no Chipre](https://asiavisionled.com/blog/cyprus-led-display-market) e [Guia de Importação em Malta](https://asiavisionled.com/blog/malta-led-display-market), verifique se a Fatura Comercial, o Packing List, os dados do consignatário/EORI no Conhecimento de Embarque (Bill of Lading), o Certificado de Origem e as declarações específicas por modelo **CE / FCC / RoHS** (ou **UL / ETL / UKCA**) correspondem exatamente aos códigos de modelo impressos nas etiquetas dos gabinetes.
6. **Confirme os Incoterms e a Responsabilidade Portuária**: Seja no envio sob **EXW Shenzhen, FOB Porto da China (Shenzhen/Guangzhou), CIF, DAP ou DDP** ([Tabela de Termos Comerciais Asia Vision](https://asiavisionled.com/)), confirme o seguro de carga marítima e os sachês dessecantes contra umidade dentro de cada caixa de transporte marítimo.

## Perguntas Frequentes (FAQ)

### P1: Por que um painel de LED precisa de um teste completo de burn-in de 72 horas antes do embarque?

Um **teste de burn-in contínuo de 72 horas** submete os chips LED, pontos de solda, CIs drivers e fontes de alimentação chaveadas a ciclos repetidos de equilíbrio térmico para que qualquer defeito de fabricação de "mortalidade infantil" falhe na bancada de testes da fábrica em Shenzhen — onde os técnicos podem substituir o componente imediatamente — em vez de falhar na inauguração do seu cliente.

### P2: Qual é a diferença entre uma vida útil do LED de 100.000 horas e um MTBF ≥5.000 horas na ficha técnica?

De acordo com as <a href="https://www.lightingeurope.org/images/guidelines/LightingEurope_-_Guide_-_Lifetime_Metrics_-_WG_APPROVED_-_20250107.pdf" rel="nofollow">métricas de desempenho EN IEC 62717 / LightingEurope</a>, a vida útil de 75.000 a 100.000 horas mede a depreciação gradual de fluxo luminoso dos emissores semicondutores de LED (até que o brilho atinja lentamente L70 ou L50), enquanto o **MTBF ≥5.000 horas** mede o intervalo médio de operação entre qualquer evento eletrônico isolado que exija manutenção (como a troca de uma fonte de alimentação ou módulo) em toda a parede.

### P3: As caixas de madeira compensada são isentas de fumigação e carimbos de tratamento térmico ISPM 15?

Sim. Segundo a <a href="https://www.ippc.int/static/media/files/publication/en/2017/02/ISPM_15_ED_En_2017-02-10.pdf" rel="nofollow">IPPC ISPM 15 Seção 3</a> e os <a href="https://www.aphis.usda.gov/plant-imports/wood-packaging-material/import" rel="nofollow">regulamentos da USDA APHIS</a>, caixas feitas **100% de madeira compensada industrializada** são isentas de tratamento e marcação ISPM 15. No entanto, se forem utilizadas bases, blocos ou calços de contêiner de madeira maciça com espessura ≥6 mm, esses componentes de madeira maciça devem ser tratados termicamente (56 °C por 30 minutos) e ostentar uma marca oficial IPPC HT.

### P4: A Asia Vision cobra separadamente por caixas de madeira compensada ou flight cases em pedidos de grandes projetos?

Em dois orçamentos de amostra de exportação FOB Porto da China de 240 m² documentados (novembro de 2026) — um para Transparente Exterior P3.91–7.82 (80 flight cases) e um para Painel Gradeado Exterior P10.4/P15.625 (80 caixas internacionais de madeira compensada) — as embalagens de exportação foram incluídas sem item separado de cobrança de embalagem. Essa condição comercial aplicou-se apenas àqueles orçamentos específicos de amostra e não constitui uma política universal de embalagem gratuita; a inclusão ou cobrança separada de caixas de madeira ou flight cases é confirmada caso a caso na Fatura Proforma (PI) por escrito.

### P5: Posso acompanhar o teste de burn-in de 72 horas e a inspeção FAT remotamente antes de pagar o saldo de 70%?

Sim. Os compradores são bem-vindos para visitar nossa [fábrica de 5.000 m² em Shenzhen](https://asiavisionled.com/factory) pessoalmente, designar uma agência de inspeção terceirizada ou agendar um tour de FAT por vídeo ao vivo em alta definição com nossa equipe de engenharia para inspecionar padrões de teste, medições de brilho, contagem de peças de reposição e marcações nas caixas antes de liberar o saldo pré-embarque.

## Normas Técnicas e Referências Verificadas

- <a href="https://www.lightingeurope.org/images/guidelines/LightingEurope_-_Guide_-_Lifetime_Metrics_-_WG_APPROVED_-_20250107.pdf" rel="nofollow">Diretrizes EN IEC 62717 / LightingEurope</a>
- <a href="https://www.ippc.int/static/media/files/publication/en/2017/02/ISPM_15_ED_En_2017-02-10.pdf" rel="nofollow">IPPC ISPM 15</a>
- <a href="https://www.aphis.usda.gov/plant-imports/wood-packaging-material/import" rel="nofollow">Regras de importação da USDA APHIS</a>

## Guias Técnicos Relacionados

- [NovaStar VX1000 Pro vs. VX16s: Guia de Capacidade de Carga de Portas Ethernet](/blog/novastar-vx1000-pro-vs-vx16s-ethernet-port-loading-guide)
- [Guia de Resolução para Painel de LED com Pixel Pitch Assimétrico P3.91–7.82](/blog/asymmetric-pixel-pitch-led-display-p3-91-7-82-resolution-guide)
- [Guia de Proporção de Peças de Reposição em BOM e Binning por Lote para Painéis de LED](/blog/led-display-spare-parts-bom-ratio-batch-binning-guide)

### David (Especialista em Exportação e Conformidade de Projetos, Asia Vision Technology)

Orientação de engenharia e conformidade de exportação da fábrica de painéis de LED de 5.000 m² da Asia Vision Technology em Shenzhen — abrangendo COB, SMD, GOB, fachadas transparentes e entregas globais de projetos sob normas IEC/UL/CE.

*Nota sobre Valores de Referência:* Todos os preços em USD/m², configurações de embalagem e valores ópticos/elétricos neste guia e em seus gráficos são referências indicativas FOB direto da fábrica em Shenzhen com base em configurações de amostra de 2026 e não constituem oferta comercial vinculante; especificações finais, condições de embalagem e preços são confirmados por projeto em uma Fatura Proforma (PI) por escrito.

## Conclusão e Agendamento de Visita à Fábrica ou Consultoria Pré-Embarque

Uma instalação tranquila de painel de LED começa no chão de fábrica antes de a primeira caixa ser lacrada. Ao combinar produção interna SMT e COB em sala limpa Classe 10.000, protocolo obrigatório de teste de envelhecimento / burn-in de 72 horas, calibração Chroma/LightSpace, alocação de peças de reposição do mesmo lote e embalagem em compensado ou flight case em conformidade com normas de exportação, a [Asia Vision Technology](https://asiavisionled.com/) elimina os imprevistos que atrasam o comissionamento internacional.

Está planejando uma próxima importação de painel de LED ou deseja agendar um tour por vídeo ao vivo do nosso laboratório de envelhecimento em Shenzhen? Entre em contato com nossa equipe de engenharia de exportação pela [Página de Contato da Asia Vision](https://asiavisionled.com/factory), visite nossa [página de Visita à Fábrica](https://asiavisionled.com/factory) ou fale conosco pelo portal principal de atendimento (E-mail: info@asiavisionled.com | WhatsApp: +86-172-7666-5558) para receber um orçamento completo e um checklist de FAT em até 24 horas.

- [Solicitar Orçamento de Engenharia](https://asiavisionled.com/contact)
- [Conversar no WhatsApp](https://wa.me/8617276665558)
