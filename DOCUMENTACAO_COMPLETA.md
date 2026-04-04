# Volition Protocol

## Estado Atual do MVP

Link público principal: `https://volition-protocol.vercel.app`

O MVP atual demonstra:

- landing page de produto alinhada ao naming `Volition Protocol`
- `NeuroShield` como camada de inteligência comportamental
- demo visual de swap interceptado com smart escrow e validação cognitiva
- simulação de `Intent Policies` e `Intent Sessions`
- integração de wallet com suporte a `Phantom`, `Solflare` e `Backpack`
- uso de RPC oficial da Solana em `devnet`
- bloco de validação com pesquisa pronta para coleta e análise

Arquivos locais de validação:

- `RESULTADOS_PESQUISA_TEMPLATE.csv`
- `PESQUISA_VALIDACAO_GUIA.md`

## Documentação Completa para Jurados

## 1. Resumo Executivo

O **Volition Protocol** é uma infraestrutura de segurança comportamental para Solana que cria uma camada programável entre a intenção do utilizador e a execução final da transação.

Em vez de tratar a assinatura como um ato binário de confirmação, o protocolo introduz duas primitivas centrais:

- `Intent Policies`: regras persistentes por carteira
- `Intent Sessions`: estados intermediários por operação sensível

Sobre essa base, o **NeuroShield** atua como a funcionalidade de inteligência comportamental que avalia contexto, padrão de uso, sinais de impulsividade e risco operacional antes da liquidação final.

O objetivo do Volition Protocol é reduzir:

- decisões impulsivas em operações financeiras
- fadiga decisória
- erros humanos em momentos de pressão
- churn causado por arrependimento pós-transação
- risco operacional em fluxos institucionais e de retalho

Em termos práticos, o Volition Protocol transforma segurança em infraestrutura programável. Em vez de apenas alertar, ele decide se uma operação:

- pode prosseguir imediatamente
- deve entrar em cooldown
- precisa de guardian approval
- deve ser bloqueada por policy

## 2. Problema Estrutural

A Solana oferece uma experiência extremamente rápida. Essa velocidade é uma vantagem competitiva clara, mas também cria um problema novo: o tempo entre intenção e execução pode ser curto demais para permitir revisão consciente em operações sensíveis.

Hoje, a maior parte da UX transacional ainda funciona em um modelo binário:

1. assinar
2. cancelar

Esse modelo é insuficiente quando o utilizador está sob:

- FOMO
- stress de mercado
- pressão social
- overtrading
- perda recente
- baixa compreensão do risco real da operação

Do ponto de vista de produto, isso gera:

- perdas por impulsividade
- churn por arrependimento
- menor confiança em dApps e carteiras
- pior retenção de novos utilizadores
- maior risco operacional para tesourarias e equipas

O mercado ainda mede quase exclusivamente o risco financeiro da posição, mas não mede o risco comportamental do agente que está prestes a executar a transação.

É exatamente esse vazio que o Volition Protocol resolve.

## 3. Solução: Intent Firewall com NeuroShield

O Volition Protocol funciona como um **Intent Firewall**. Ele intercepta a passagem entre intenção e execução e aplica regras programáveis sobre a transação antes da liquidação.

O fluxo canónico é:

1. o utilizador inicia uma operação numa carteira, dApp ou fluxo institucional
2. o sistema cria uma `Intent Session`
3. a `Intent Policy` da carteira é carregada
4. o `NeuroShield` avalia o contexto comportamental do utilizador
5. a policy decide o destino da operação
6. a liquidação final só ocorre se as condições forem satisfeitas

As respostas possíveis da policy incluem:

- execução imediata
- cooldown programável
- pedido de guardian approval
- bloqueio temporário ou definitivo
- reconfirmação explícita do motivo da ação

O diferencial é que o protocolo cria um estado intermediário real. Não é apenas uma camada visual de aviso. É um mecanismo de enforcement.

## 4. Terminologia do Protocolo

Para manter consistência técnica e de produto, a arquitetura do projeto usa apenas os seguintes termos:

- **Volition Protocol**: o protocolo e a infraestrutura
- **NeuroShield**: a funcionalidade de inteligência comportamental
- **Intent Policies**: regras persistentes por carteira
- **Intent Sessions**: sessões intermediárias por operação

## 5. Arquitetura Técnica em Solana

O Volition Protocol foi desenhado para se tornar uma primitiva nativa da Solana.

### 5.1 Intent Policies via PDAs

Cada carteira pode ter uma `Intent Policy` persistente armazenada em uma **PDA (Program Derived Address)**.

Essa PDA funciona como a conta de configuração soberana da carteira e pode armazenar:

- endereço da carteira principal
- guardian opcional
- lista de protocolos permitidos
- limites por valor
- limites por janela temporal
- regras de cooldown
- requisitos de reconfirmação
- thresholds definidos para o NeuroShield

Por utilizar PDAs, o protocolo ganha:

- endereçamento determinístico
- baixo custo de leitura
- fácil composição com carteiras e dApps
- uma modelagem clara para governance e auditoria

Exemplo conceptual de derivação:

1. seed fixa do protocolo
2. public key da carteira
3. versão da policy

Isso permite que cada carteira tenha uma `Intent Policy` única, reproduzível e verificável on-chain.

### 5.2 Intent Sessions como Estado Intermediário

Cada operação sensível gera uma `Intent Session`, também modelada como conta derivada.

A `Intent Session` funciona como um **Smart Escrow de decisão**: a intenção do utilizador já foi declarada, mas a liquidação final ainda não aconteceu.

Essa sessão pode carregar:

- referência à `Intent Policy`
- wallet originadora
- tipo de transação
- protocolo de destino
- valor
- timestamps de criação e expiração
- estado atual da sessão
- flag de guardian approval
- justificativa declarada pelo utilizador
- score comportamental calculado pelo NeuroShield

Estados típicos de uma `Intent Session`:

1. `created`
2. `cooldown`
3. `awaiting_guardian`
4. `ready`
5. `executed`
6. `cancelled`
7. `blocked`

Na prática, isso separa duas camadas que hoje estão acopladas:

- a decisão do utilizador
- a liquidação da transação

Essa separação é a base da defensibilidade do Volition Protocol.

### 5.3 Liquidação Condicional

A liquidação final só pode acontecer quando a `Intent Session` comprovar que todas as condições da `Intent Policy` foram satisfeitas.

Condições possíveis:

- score comportamental dentro do aceitável
- cooldown concluído
- guardian approval recebido
- limite de valor respeitado
- protocolo permitido
- motivo declarado quando exigido
- sessão não bloqueada pelo NeuroShield

### 5.4 Instruções do Programa

Arquitetura inicial sugerida para o programa em Solana:

1. `create_policy`
2. `update_policy`
3. `create_intent_session`
4. `approve_intent_session`
5. `cancel_intent_session`
6. `execute_intent_session`
7. `settle_guardian_rule`

## 6. Vantagem Competitiva da Solana

O Volition Protocol depende de uma propriedade central da Solana: **latência muito baixa**.

Como a rede opera com latência inferior a 400 ms em condições normais de boa conectividade, torna-se viável inserir uma camada de análise e enforcement sem destruir a experiência do utilizador.

Essa é uma vantagem estrutural. Em redes mais lentas, adicionar uma etapa intermediária entre intenção e execução pode degradar a UX ao ponto de inviabilizar o produto. Na Solana, isso é diferente.

A baixa latência permite que o Volition:

- avalie contexto comportamental em tempo útil
- aplique cooldown sem parecer ruptura total de UX
- introduza guardian approval em fluxos específicos
- mantenha a experiência responsiva para retail
- preserve a previsibilidade operacional para fluxos institucionais

Em outras palavras: a Solana não é apenas o ambiente de deploy. Ela é o que torna o modelo do Volition economicamente e experiencialmente viável.

## 7. NeuroShield: IA Comportamental Aplicada

O **NeuroShield** é a funcionalidade que interpreta sinais de contexto e converte comportamento em política executável.

Ele pode considerar inputs como:

- repetição de transações em curto intervalo
- perdas recentes
- padrão de atividade noturna
- bypass recorrente de cooldown
- agressividade de alocação
- alteração brusca de estratégia
- histórico recente de interação com certos protocolos

O output do NeuroShield não é apenas um score decorativo. Ele alimenta diretamente a decisão das `Intent Policies`.

Exemplos de ações disparadas:

- cooldown adaptativo
- exigência de guardian approval
- pedido de reconfirmação do motivo
- bloqueio por janela temporal
- limitação de exposição

Isso transforma análise comportamental em enforcement transacional.

## 8. State Compression e Score de Saúde Comportamental

Uma extensão especialmente promissora do Volition Protocol é usar **Solana State Compression** para registar o **Score de Saúde Comportamental** do utilizador de forma escalável e barata.

### 8.1 O que seria registado

Em vez de escrever um histórico completo e caro on-chain para cada evento, o protocolo pode emitir um registo comprimido representando:

- score comportamental agregado
- classe de risco
- timestamp da última atualização
- flags de elegibilidade
- reputação de consistência operacional

### 8.2 Forma de representação

O modelo mais eficiente é usar **cNFTs** ou estruturas comprimidas equivalentes para representar uma credencial dinâmica de comportamento.

Essa credencial não precisa expor dados sensíveis do utilizador. Ela pode funcionar como um atestado verificável de estado comportamental, atualizado periodicamente.

### 8.3 Benefícios

Com State Compression, o Volition ganha:

- escalabilidade para milhões de utilizadores
- custo marginal muito baixo por atualização
- portabilidade de reputação entre aplicações
- base para underwriting comportamental
- camada de confiança reutilizável por carteiras e dApps

### 8.4 Casos de uso

Um score comprimido pode ser usado para:

- reduzir fricção para utilizadores consistentes
- aumentar fricção em perfis de risco
- adaptar limites por aplicação
- servir como input para crédito ou colateral comportamental
- melhorar onboarding institucional

Essa abordagem posiciona o Volition Protocol não apenas como middleware de segurança, mas como infraestrutura de reputação operacional nativa do ecossistema.

## 9. O Que o MVP Já Demonstra

O MVP atual já valida componentes essenciais da tese:

- interface navegável com narrativa de produto
- identidade visual consolidada com branding `Volition Protocol`
- emulador visual do NeuroShield com interceptor, smart escrow e decisão final
- simulação de `Intent Policies`
- simulação de `Intent Sessions`
- integração de wallet
- suporte a `Phantom`, `Solflare` e `Backpack`
- uso de RPC oficial da Solana
- cooldown e execução condicional
- lógica de guardian approval
- reconfirmação consciente da ação
- visualização conceptual de PDAs

Mesmo antes do programa completo on-chain, o MVP já demonstra o mais importante: a mudança de paradigma entre clique e execução.

## 10. Fit Estratégico com o Ideathon STBR 2026

Para a banca da Superteam Brasil, o caso do Volition Protocol pode ser resumido em dois eixos:

### 10.1 Fit Estratégico com o Ecossistema

O Volition Protocol melhora diretamente a qualidade da atividade económica da rede porque reduz churn gerado por experiências negativas.

Benefícios estratégicos:

- menos arrependimento pós-transação
- maior confiança do utilizador
- maior retenção em carteiras e dApps
- mais segurança para onboarding de novos utilizadores
- melhor ergonomia para capital institucional

Isso significa que o Volition não compete com a rede. Ele aumenta a qualidade da sua utilização.

### 10.2 Primitiva Nativa de Segurança

O protocolo tem potencial real de se tornar uma camada padrão do ecossistema:

- para wallets
- para tesourarias
- para dApps
- para fluxos B2B
- para governança operacional

Quanto mais agentes integrarem `Intent Policies` e `Intent Sessions`, mais o Volition se aproxima de uma primitive nativa de segurança da Solana.

## 11. Validação da Solução

Para apoiar a validação do problema e da aderência do produto, o projeto já inclui uma estrutura local de pesquisa.

Materiais disponíveis:

- `RESULTADOS_PESQUISA_TEMPLATE.csv`: base de respostas para importar em Google Sheets, Excel ou Airtable
- `PESQUISA_VALIDACAO_GUIA.md`: explicação das colunas, KPIs e fórmulas recomendadas

Os objetivos dessa validação são:

- medir quantos utilizadores já sofreram perdas por impulsividade
- testar concordância com a tese de que a velocidade da Solana amplifica erro humano
- avaliar utilidade percebida do Volition Protocol
- medir intenção de uso em wallets e DEXs
- capturar valor percebido para protocolos parceiros

KPIs recomendados para apresentação:

- percentual de utilizadores que já tomaram decisões impulsivas
- percentual de utilizadores que já perderam capital por agir rápido demais
- percentual que considera útil ou muito útil uma camada de proteção comportamental
- percentual que usaria a solução em uma wallet ou DEX
- percentual que confiaria mais em protocolos com selo Volition

## 12. Respostas Diretas aos Critérios dos Jurados

## 12.1 Inovação e Diferencial

O Volition Protocol é inovador porque não oferece apenas alertas. Ele cria um estado intermediário verificável e programável entre intenção e execução.

Diferenciais:

- enforcement em vez de warning
- separação estrutural entre decisão e liquidação
- arquitetura baseada em PDAs
- integração com IA comportamental
- possibilidade de reputação comprimida via State Compression
- claro caminho para standardização no ecossistema

## 12.2 Relevância do Problema

O problema é relevante porque afeta:

- utilizadores de retalho expostos a impulsividade
- tesourarias que precisam de governance operacional
- onboarding de novos utilizadores
- aplicações que sofrem com churn por má experiência

Não se trata apenas de segurança técnica. Trata-se de segurança de decisão.

## 12.3 Fit com Solana

O produto depende diretamente de propriedades da Solana:

- PDAs
- contas com estado
- baixa latência
- baixo custo
- composabilidade
- State Compression

Sem essas características, a proposta perde eficiência ou viabilidade.

## 12.4 Aplicação Técnica na Rede

O Volition Protocol já aponta para uma implementação concreta com:

- carteira conectada
- RPC oficial
- modelagem por contas
- roadmap de programa on-chain
- estrutura compatível com guardian approval
- uso futuro de State Compression

## 12.5 Clareza de Apresentação

A proposta é clara porque segue uma narrativa objetiva:

1. a Solana acelerou a execução
2. a segurança de decisão não acompanhou essa aceleração
3. o Volition cria uma camada intermediária programável
4. o NeuroShield transforma comportamento em enforcement
5. a Solana é a única base que preserva UX nesse modelo

## 13. Resumo Executivo Técnico

O Volition Protocol é uma camada de infraestrutura para Solana que utiliza `Intent Policies` persistentes e `Intent Sessions` temporárias para condicionar a liquidação final de transações sensíveis.

O NeuroShield calcula sinais de risco comportamental em tempo útil e transforma esse contexto em decisões executáveis pela policy, como cooldown, guardian approval, limitação de exposição ou bloqueio.

Tecnologicamente, a arquitetura usa:

- PDAs para configuração por carteira
- contas intermediárias para sessões de intenção
- lógica de liquidação condicional
- integração com carteiras e RPC oficial
- State Compression para score comportamental escalável

Estratégicamente, o Volition Protocol reduz churn, melhora retenção, eleva a confiança do utilizador e cria a base para uma primitive nativa de segurança em Solana.

## 14. Roadmap de Implementação: 75 Dias

### Fase 1: Fundamentos do Protocolo (Dias 1 a 15)

Objetivo: consolidar a especificação técnica do núcleo on-chain.

Entregáveis:

- definição formal das `Intent Policies`
- definição formal das `Intent Sessions`
- desenho das seeds de PDAs
- máquina de estados das sessões
- especificação das instruções do programa
- definição dos thresholds do NeuroShield

### Fase 2: Programa On-Chain Inicial (Dias 16 a 30)

Objetivo: implementar o primeiro núcleo executável do protocolo.

Entregáveis:

- instrução `create_policy`
- instrução `update_policy`
- instrução `create_intent_session`
- instrução `cancel_intent_session`
- validação de limites por valor e protocolo
- testes locais e em devnet

### Fase 3: Enforcement e Guardian Layer (Dias 31 a 45)

Objetivo: adicionar a camada real de enforcement transacional.

Entregáveis:

- instrução `approve_intent_session`
- instrução `execute_intent_session`
- guardian approval on-chain
- cooldown temporal por sessão
- gating de execução por estado
- auditoria funcional do fluxo completo

### Fase 4: NeuroShield em Produção Assistida (Dias 46 a 60)

Objetivo: conectar scoring comportamental com políticas executáveis.

Entregáveis:

- pipeline de score comportamental
- classificação de risco por sessão
- integração do output do NeuroShield nas `Intent Policies`
- regras de reconfirmação adaptativa
- dashboard para observabilidade de intents e bloqueios

### Fase 5: State Compression e Go-to-Ecosystem (Dias 61 a 75)

Objetivo: provar escalabilidade e preparar integração com o ecossistema.

Entregáveis:

- protótipo de score comportamental via State Compression
- credencial comprimida com score agregado
- demonstração de redução de custo por utilizador
- SDK inicial para wallets e dApps
- material técnico para integrações
- demo final para parceiros e banca

## 15. Pitch de 60 Segundos

O Volition Protocol cria a camada de segurança que faltava entre intenção e execução na Solana. Hoje, a rede é rápida o suficiente para maximizar performance, mas essa mesma velocidade pode transformar impulsividade e erro humano em perda instantânea. O que fazemos é introduzir `Intent Policies` persistentes por carteira e `Intent Sessions` intermediárias por operação. Sobre isso, o NeuroShield analisa o contexto comportamental do utilizador e decide se a transação pode prosseguir, se deve esperar cooldown, se precisa de guardian approval ou se deve ser bloqueada. A grande vantagem é que a baixa latência da Solana permite fazer isso sem destruir a UX. No longo prazo, o Volition Protocol pode tornar-se uma primitiva nativa de segurança do ecossistema, reduzindo churn, aumentando confiança e abrindo caminho para capital institucional e de retalho operar com mais segurança.

## 16. Perguntas e Respostas Rápidas

### Por que isso é inovador?

Porque cria uma camada verificável entre decisão e liquidação, em vez de depender apenas de alertas visuais.

### Por que isso faz sentido em Solana?

Porque PDAs, baixa latência, baixo custo e State Compression tornam o modelo tecnicamente viável e economicamente escalável.

### Onde entra a IA?

No NeuroShield, que converte sinais comportamentais em inputs executáveis para as `Intent Policies`.

### Como isso reduz churn?

Ao diminuir perdas por impulsividade e arrependimento, o utilizador confia mais na sua experiência e tende a permanecer ativo no ecossistema.

### Como isso vira infraestrutura?

Ao padronizar `Intent Policies`, `Intent Sessions` e credenciais comportamentais comprimidas como blocos reutilizáveis por wallets, dApps e tesourarias.

## 17. Conclusão

O Volition Protocol não é apenas uma camada adicional de UX. É uma proposta de infraestrutura nativa para segurança de decisão em Solana.

Ao combinar:

- enforcement programável
- análise comportamental via NeuroShield
- PDAs para governance por carteira
- `Intent Sessions` como smart escrow de decisão
- State Compression para reputação escalável

o protocolo constrói uma tese forte: tornar a Solana a rede mais segura para capital institucional e de retalho sem sacrificar velocidade, composabilidade ou experiência de utilização.
