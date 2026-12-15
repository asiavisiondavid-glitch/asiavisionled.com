---
source_url: https://asiavisionled.com/blog/led-display-power-distribution-3-phase-breaker-inrush-guide
target_lang: pt-BR
path: /pt/blog/led-display-power-distribution-3-phase-breaker-inrush-guide
source_path: /blog/led-display-power-distribution-3-phase-breaker-inrush-guide
title: "Distribuição de Energia e Carga Trifásica para Painel de LED: Disjuntores, Regra NEC 80% e Controle de Inrush | Asia Vision LED"
description: "Manual de planejamento elétrico para videowalls de LED comerciais: cálculo de corrente trifásica em 400V, dimensionamento de disjuntores de 20A pela regra contínua de 80% da NEC 210.20(A) (120V vs. 230V) e partida sequencial contra desarmes por inrush."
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

# Distribuição de Energia e Carga Trifásica para Painel de LED: Disjuntores, Regra NEC 80% e Controle de Inrush

![Compartimento traseiro de energia de um gabinete de painel de LED para exterior da Asia Vision com especificações verificadas de corrente trifásica e fator de redução de 80% da NEC para disjuntores](/blog/images/led-display-power-distribution-3-phase-breaker-inrush-guide/led-display-power-distribution-3-phase-breaker-inrush-guide-hero_v1.jpg)
*Alimentadores de painéis de LED comerciais e disjuntores de circuitos ramais de 20A devem ser dimensionados para 100% da carga de pico em branco total sob o fator de redução de 80% para carga contínua da NEC 210.20(A) (foto de produto Asia Vision).*

A instalação de um videowall de LED raramente falha no comissionamento por causa de LEDs defeituosos — ela falha porque o eletricista do local dimensionou o quadro de distribuição usando a "potência média típica" em vez da **potência de pico em branco total**, omitiu o **fator de redução para carga contínua nos disjuntores** ou energizou todas as fontes chaveadas simultaneamente, desarmando o disjuntor geral devido à corrente de partida (inrush) capacitiva.

Utilizando densidades de potência de pico verificadas em sete plataformas de exibição da [Asia Vision Technology](https://asiavisionled.com/), este guia apresenta o cálculo exato de corrente de linha trifásica, a alocação de circuitos ramais monofásicos de 20A conforme a **NEC 210.20(A)** e as regras práticas de energização sequencial por CLP para uma **parede de LED comercial padrão de 30 m²**.

## Potência de Pico e Corrente de Linha Trifásica em 400V (Parede de Referência de 30 m²)

Alimentadores elétricos e disjuntores gerais em caixa moldada (MCCBs) devem sempre ser dimensionados para **100% da potência de pico** (padrão de teste em branco total durante a calibração ou sinalização de emergência), nunca para a média típica de vídeo de 30%–35%. Para uma alimentação trifásica em estrela (Wye) equilibrada (`400V` fase-fase, `230V` fase-neutro, assumindo um fator de potência conservador de fonte chaveada de **FP = 0,90**):

![Estrutura traseira de um videowall de LED suspenso com múltiplos gabinetes mostrando cabos jumper de energia CA organizados e distribuição de sinal entre colunas de gabinetes](/blog/images/led-display-power-distribution-3-phase-breaker-inrush-guide/led-display-power-distribution-3-phase-breaker-inrush-guide-inline-1_v1.jpg)
*Cadeias equilibradas de jumpers CA entre colunas de gabinetes mantêm as cargas trifásicas L1/L2/L3 dentro de ±10% e dentro dos limites dos circuitos ramais de 20A (foto de fábrica Asia Vision).*

> **Fórmula:** $I_{\text{linha}} = P_{\text{pico}} / (\sqrt{3} \times V_{\text{LL}} \times \text{FP}) = P_{\text{pico}} / (1{,}732 \times 400\text{ V} \times 0{,}90)$

| Plataforma Asia Vision | Densidade de Potência de Pico | Carga de Pico (30 m²) | Corrente Trifásica 400V (FP 0,90) | Aplicação Típica |
| :--- | :--- | :--- | :--- | :--- |
| **CV-PRO+ COB Interior** | 200 W/m² | **6,0 kW** | **9,6 A / fase** | Salas de diretoria e salas de controle 24/7 |
| **CV / X-COB Interior** | 450 W/m² | **13,5 kW** | **21,7 A / fase** | Lobbies corporativos e estúdios de broadcast |
| [**M-PRO**](https://asiavisionled.com/products/m-pro) **/ R-PRO Interior** | 560 W/m² | **16,8 kW** | **26,9 A / fase** | Videowalls de LED fixos comerciais e de varejo |
| **D-PRO Cátodo Comum** | 620 W/m² | **18,6 kW** | **29,8 A / fase** | Exterior com manutenção frontal e economia de energia |
| **E / ZH / [COB EH-PRO](https://asiavisionled.com/products/cob-eh-pro)** | 680 W/m² | **20,4 kW** | **32,7 A / fase** | Aluguel para turnê e COB para exterior |
| **EH Aluguel Exterior** | 780 W/m² | **23,4 kW** | **37,5 A / fase** | SMD de alto brilho para palco ao ar livre |
| **A-Series Exterior (AH4/5)** | 850 W/m² | **25,5 kW** | **40,9 A / fase** | Painéis publicitários fixos 5V para exterior |

![Gráfico de dados 1: Potência de Pico (kW) e Corrente Trifásica 400V (A, FP = 0,90) para parede de LED de 30 m² — Asia Vision](/blog/images/led-display-power-distribution-3-phase-breaker-inrush-guide/led-display-power-distribution-3-phase-breaker-inrush-guide-data-chart-1_v1.jpg)
*Gráfico de Dados 1: Potência de Pico (kW) e Corrente Trifásica 400V (A, FP = 0,90) para parede de LED de 30 m².*

*(Nota para locais com rede trifásica de 208V na América do Norte: a corrente de linha em `208V` é `400 / 208 = 1,92×` maior por fase — por exemplo, uma parede `A-Series` de 25,5 kW consome **78,6 A/fase** em 208V trifásico contra **40,9 A/fase** em 400V trifásico.)*

## Alocação de Circuitos Ramais de 20A Sob a NEC 210.20(A) (Regra Contínua de 80%)

Como paredes de LED comerciais operam continuamente por **3 horas ou mais**, elas são classificadas normativamente como **cargas contínuas**. Pela **Seção 210.20(A) da NEC**, disjuntores termomagnéticos padrão classificados para 80% devem ser dimensionados para pelo menos **125% da carga contínua** — o que significa que um **disjuntor de 20A** pode suportar no máximo **16A contínuos** (conforme detalhado por <a href="https://na.noark-electric.com/understanding-100-vs-80-rated-circuit-breaker/" rel="nofollow">NOARK Electric</a> e <a href="https://blog.se.com/datacenter/2014/06/12/clearing-confusion-80-vs-100-rated-circuit-breakers/" rel="nofollow">Schneider Electric</a>).

Aplicando `16A` contínuos com `FP = 0,90`:

- **Circuito monofásico de 20A em 120V**: 16 A × 120 V × 0,90 = **1,728 kW** úteis por disjuntor.
- **Circuito monofásico de 20A em 230V**: 16 A × 230 V × 0,90 = **3,312 kW** úteis por disjuntor.

| Plataforma Asia Vision (30 m²) | Carga de Pico (kW) | Mín. de Circuitos de 20A @ 120V | Mín. de Circuitos de 20A @ 230V |
| :--- | :--- | :--- | :--- |
| **CV-PRO+ (200 W/m²)** | 6,0 kW | **4 circuitos** | **2 circuitos** |
| **CV / X-COB (450 W/m²)** | 13,5 kW | **8 circuitos** | **5 circuitos** |
| **M-PRO / R-PRO (560 W/m²)** | 16,8 kW | **10 circuitos** | **6 circuitos** |
| **D-PRO CC (620 W/m²)** | 18,6 kW | **11 circuitos** | **6 circuitos** |
| **E / ZH / EH-PRO (680 W/m²)** | 20,4 kW | **12 circuitos** | **7 circuitos** |
| **EH Exterior (780 W/m²)** | 23,4 kW | **14 circuitos** | **8 circuitos** |
| **A-Series AH4/5 (850 W/m²)** | 25,5 kW | **15 circuitos** | **8 circuitos** |

![Gráfico de dados 2: Circuitos ramais de 20A necessários para parede de 30 m²: 120V vs. 230V (Regra NEC 80%) — Asia Vision](/blog/images/led-display-power-distribution-3-phase-breaker-inrush-guide/led-display-power-distribution-3-phase-breaker-inrush-guide-data-chart-2_v1.jpg)
*Gráfico de Dados 2: Circuitos ramais de 20A necessários para uma parede de 30 m²: 120V vs. 230V (Regra NEC 80%).*

Sempre que o código elétrico local permitir, alimentar grandes paredes de LED em **208V–240V** em vez de 120V reduz quase pela metade a quantidade de circuitos ramais, o cabeamento de cobre até o quadro e o tamanho do painel de distribuição.

## Balanceamento Trifásico e Prevenção de Desarmes por Inrush Capacitivo

Duas salvaguardas finais de engenharia evitam desarmes indesejados no dia do comissionamento:

![Compartimento traseiro aberto de energia de um gabinete de LED para exterior D-PRO da Asia Vision mostrando fontes chaveadas duplas e placa central de distribuição de energia](/blog/images/led-display-power-distribution-3-phase-breaker-inrush-guide/led-display-power-distribution-3-phase-breaker-inrush-guide-inline-2_v1.jpg)
*Fontes chaveadas duplas dentro de um gabinete D-PRO da Asia Vision: capacitores de entrada em 60–120 gabinetes exigem contatores sequenciais por CLP com escalonamento de 3–5 s para evitar desarmes por inrush (foto de produto Asia Vision).*

1. **Equilibre as cargas dos circuitos ramais dentro de ±10% entre L1, L2 e L3**: divida as colunas de gabinetes uniformemente entre as fases (por exemplo, em 6 circuitos ramais, atribua 2 circuitos para L1, 2 para L2 e 2 para L3). Fases severamente desequilibradas elevam a corrente de neutro e podem desarmar a proteção diferencial residual (DR/RCD) a montante.
2. **Use contatores de partida sequencial (escalonamento de 3–5 segundos)**: todo gabinete de LED contém uma fonte chaveada com capacitores de entrada de alta capacitância. Energizar 60–120 gabinetes exatamente no mesmo milissegundo gera um breve **pico de inrush** capaz de desarmar disjuntores padrão de curva B ou C mesmo quando a corrente em regime permanente é baixa. Especifique um **quadro de distribuição de energia com CLP em múltiplos estágios** que feche os contatores de saída em 3–4 grupos sequenciais espaçados de 3–5 segundos, combinado com **disjuntores de curva C ou curva D** e dispositivos de proteção contra surtos (DPS/SPDs) dedicados para instalações em exterior.

## Perguntas Frequentes (FAQ)

### 1. Posso dimensionar o disjuntor elétrico geral usando a potência média (cerca de 30%–35% do pico)?
Não. Embora a potência média seja correta para estimar **contas mensais de energia**, as normas elétricas e a engenharia segura exigem dimensionar alimentadores e disjuntores para **100% da carga de pico**, de modo que uma calibração em branco total ou um conteúdo publicitário muito claro nunca desarme o disjuntor.

### 2. Quantos gabinetes podem ser ligados em cascata (daisy-chain) em uma única linha PowerCON / jumper CA de 20A?
Some os watts de pico por gabinete (`Área do Gabinete × W/m² de pico`) e mantenha o total abaixo de **1.728 W** (120V) ou **3.312 W** (230V). Por exemplo, no `EH3.91` de 500×500 mm (`0,25 m² × 780 W/m² = 195 W/gabinete`), limite cada cadeia a **8 gabinetes @ 120V** ou **16 gabinetes @ 230V** — e nunca exceda a capacidade nominal de corrente do conector jumper CA.

### 3. Por que migrar da A-Series (850 W/m²) para a CV-PRO+ (200 W/m²) ou D-PRO (620 W/m²) simplifica a instalação elétrica do local?
Menor densidade de potência de pico reduz diretamente o número de circuitos ramais necessários e a bitola dos alimentadores. Em uma parede de 30 m² a 120V, a `D-PRO` reduz os disjuntores de 20A necessários de **15 para 11**, enquanto a `CV-PRO+` de interior precisa de apenas **4 circuitos**.

### 4. A Asia Vision fornece quadros de distribuição de energia com CLP pré-cabeados junto com pedidos de paredes de LED?
Sim. A Asia Vision pode fornecer quadros de distribuição trifásicos com CLP projetados sob medida para a potência de pico exata do seu painel, tensão local (`120/208V` ou `230/400V`) e estágios de partida sequencial diretamente de nossa [fábrica em Shenzhen](https://asiavisionled.com/factory).

## Referências de Engenharia e Fontes Primárias

- [Asia Vision Technology](https://asiavisionled.com/) (https://asiavisionled.com/)
- [**M-PRO**](https://asiavisionled.com/products/m-pro) (https://asiavisionled.com/products/m-pro)
- [COB EH-PRO](https://asiavisionled.com/products/cob-eh-pro) (https://asiavisionled.com/products/cob-eh-pro)
- <a href="https://na.noark-electric.com/understanding-100-vs-80-rated-circuit-breaker/" rel="nofollow">NOARK Electric</a> (https://na.noark-electric.com/understanding-100-vs-80-rated-circuit-breaker/)
- <a href="https://blog.se.com/datacenter/2014/06/12/clearing-confusion-80-vs-100-rated-circuit-breakers/" rel="nofollow">Schneider Electric</a> (https://blog.se.com/datacenter/2014/06/12/clearing-confusion-80-vs-100-rated-circuit-breakers/)
- [Fábrica em Shenzhen](https://asiavisionled.com/factory) (https://asiavisionled.com/factory)

## Guias Técnicos Relacionados

- [Painéis de LED de Cátodo Comum vs. Ânodo Comum: Física de Tensão Dupla, Potência de Pico e Cálculo de Energia em 5 Anos](/blog/common-cathode-vs-common-anode-led-display-power-voltage-guide)
- [Gabinetes de LED para Aluguel de 500×500 mm vs. 500×1000 mm: Economia no Preço de Fábrica, Emendas de Rigging e Cálculo de Frota](/blog/500x500-vs-500x1000-rental-led-cabinet-cost-rigging-guide)
- [Modo de Varredura em Painéis de LED Explicado (1/2S a 1/64S): Ciclo de Trabalho de Multiplexação, Brilho e Compromissos de CI Driver](/blog/led-display-scan-mode-multiplexing-1-8-1-16-1-32-1-64-guide)

## Sobre o Autor — Equipe de Engenharia da Asia Vision Technology

Escrito pela equipe de engenharia de sistemas B2B da [Asia Vision Technology](https://asiavisionled.com/) (fábrica de painéis de LED de 5.000 m² em Shenzhen, sala limpa COB Classe 10.000, controle de qualidade com teste de envelhecimento / burn-in de 72 horas). Todas as densidades de potência, geometrias de gabinetes, taxas de varredura e preços de referência EXW derivam de especificações verificadas de produção em fábrica.

---

### Solicite Desenhos de Engenharia e Orçamento EXW de Fábrica

Preparando os projetos elétricos de obra para uma futura parede de LED? Revise as especificações exatas de W/m² de pico dos modelos de interior e exterior da Asia Vision em [asiavisionled.com](https://asiavisionled.com/) antes de emitir os desenhos para o instalador elétrico.

- [Conversar no WhatsApp (+86 172 7666 5558)](https://wa.me/8617276665558)
- [Solicitar Orçamento de Projeto](https://asiavisionled.com/contact)
