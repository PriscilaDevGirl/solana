# Volition Protocol

## Resumo Executivo

Volition Protocol é uma camada programável de segurança para Solana que separa intenção de execução. Em vez de tratar toda assinatura como um clique final, a solução transforma operações sensíveis em uma `Intent Session`, governada por uma `Intent Policy` da carteira.

Na prática, isso cria um firewall transacional para Solana com recursos como:

- `cooldown` antes da execução
- `guardian approval`
- limite por valor
- whitelist de protocolos
- execução condicionada ao cumprimento da política

O diferencial é simples de entender: a maioria das soluções só alerta o usuário; o Volition Protocol introduz um estado intermediário entre clique e assinatura.

## Estado Atual do MVP

Link público principal: `https://volition-protocol.vercel.app`

O MVP já demonstra:

- landing page narrativa alinhada ao branding `Volition Protocol`
- `NeuroShield` como funcionalidade de inteligência comportamental
- simulador técnico de risco comportamental
- emulador visual de swap interceptado com smart escrow e validação cognitiva
- `Intent Policy` e `Intent Session` simuladas no backend
- integração com wallet para `Phantom`, `Solflare` e `Backpack`
- uso de RPC oficial da Solana em `devnet`

## O Problema

Em Solana, a experiência é extremamente rápida, o que é ótimo para performance e UX. Mas essa mesma velocidade também amplifica:

- decisões impulsivas
- FOMO
- erro humano
- fadiga decisória
- falhas de governança em carteiras compartilhadas

Hoje, a maioria das carteiras oferece um fluxo binário:

1. assinar
2. cancelar

Falta uma camada intermediária de intenção segura antes da execução final. Essa dor é real para:

- usuários DeFi
- traders em situações de estresse
- tesourarias
- DAOs
- onboarding de novos usuários
- carteiras familiares ou institucionais

## A Solução

O Volition Protocol cria uma camada de intenção programável entre a vontade do usuário e a execução da transação.

Fluxo conceitual:

1. o usuário inicia uma ação sensível
2. a operação vira uma `Intent Session`
3. a `Intent Policy` da carteira define as regras aplicáveis
4. o sistema decide se a ação:
   - pode executar
   - precisa de espera
   - exige aprovação adicional
   - deve ser bloqueada
5. só depois disso a execução final é liberada

Isso transforma segurança em infraestrutura e não apenas em UX de alerta.

## Como Funciona Dentro da Solana

O MVP atual já demonstra a lógica do produto com:

- carteira conectada
- integração com RPC oficial da Solana
- criação de `Intent Policy`
- criação de `Intent Session`
- aprovação de guardian
- execução condicional
- leitura visual de `Policy PDA` e `Intent Session PDA`

### Arquitetura Solana-native proposta

No modelo on-chain, a solução evolui para um programa Solana com o seguinte desenho:

#### 1. `Intent Policy PDA`

Conta determinística associada à carteira do usuário.

Armazena:

- endereço da carteira
- guardian opcional
- cooldown padrão
- limite por valor
- whitelist de programas e protocolos
- limite diário de intents

#### 2. `Intent Session PDA`

Conta temporária criada para cada ação sensível.

Armazena:

- carteira autora
- política aplicada
- tipo de operação
- valor
- protocolo de destino
- status da intent
- timestamps de criação, cooldown e execução
- estado de aprovação do guardian

#### 3. Instruções do programa

O fluxo on-chain pode ser implementado com quatro instruções principais:

1. `create_policy`
2. `create_intent`
3. `approve_intent`
4. `execute_intent`

#### 4. Execução

A execução só acontece quando as condições forem satisfeitas:

- guardian aprovado, quando exigido
- cooldown encerrado
- valor dentro do limite
- protocolo dentro da whitelist

Se a política não for satisfeita, a ação não deve executar.

### Por que isso é natural na Solana

A Solana é especialmente adequada para esse modelo porque oferece:

- contas para guardar estado de política e sessão
- PDAs para modelagem determinística sem chave privada adicional
- transações rápidas para manter boa UX
- baixo custo, permitindo múltiplas etapas sem inviabilizar o fluxo
- composabilidade com carteiras, dApps e programas parceiros

Em resumo: a Solana permite adicionar segurança programável sem perder velocidade.

## Respostas para os Critérios dos Jurados

### Inovação e Diferencial

Sim. O Volition Protocol não é apenas uma ferramenta de alerta, score ou UX de confirmação. O projeto propõe uma nova primitive de execução segura para Solana.

O que nos diferencia:

- separamos intenção de execução
- criamos estado intermediário real com `Intent Session`
- usamos política persistente por carteira com `Intent Policy`
- o modelo evolui para enforcement on-chain, não apenas sugestão visual
- a solução pode servir como infraestrutura para carteiras, tesourarias e dApps

Enquanto muitas soluções existentes dizem “isso parece arriscado”, o Volition Protocol diz “dado esse risco, esta execução precisa obedecer a estas regras”.

### Relevância do Problema

Sim. O problema é concreto e recorrente no ecossistema:

- usuários tomam decisões financeiras sob pressão
- carteiras executam muito rápido e com pouca governança intermediária
- tesourarias e equipes precisam de aprovação adicional em operações sensíveis
- novos usuários assinam sem contexto suficiente

A demanda existe porque hoje há uma lacuna clara entre:

- a interface da carteira
- a análise de risco
- a política real de execução

### Fit com a Solana

Sim. O projeto não usa Solana apenas como rede de demonstração. A arquitetura depende de características em que a Solana é especialmente forte.

O fit é alto porque:

- contas permitem armazenar estado persistente por carteira
- PDAs modelam `Policy` e `Session` de forma determinística
- alta performance preserva UX mesmo com etapas adicionais
- baixo custo permite inserir fricção inteligente sem inviabilizar uso real
- composabilidade facilita integração com carteiras e protocolos existentes

### Aplicação em Solana

Sim. O MVP já demonstra uso concreto de recursos do ecossistema Solana:

- integração de carteira
- leitura de estado via backend e frontend
- uso de RPC oficial da Solana
- métodos testados em devnet
- modelagem visual de PDAs
- fluxo de policy, session, approval e execution

Capacidades da Solana já exploradas ou prontas para evolução:

- JSON-RPC oficial
- carteiras compatíveis como Phantom, Solflare e Backpack
- modelagem por contas
- PDAs
- execução via instruções específicas do programa

### Clareza da Apresentação

Sim. A apresentação é forte porque conta uma história simples e progressiva:

1. existe um problema real
2. alertas não bastam
3. o Volition Protocol cria uma camada intermediária de intenção
4. a Solana é a melhor rede para esse desenho
5. o MVP já aponta claramente para a arquitetura on-chain

## Pitch de 60 Segundos

Hoje, em Solana, uma transação vai rápido demais do clique para a assinatura. Isso maximiza performance, mas não maximiza controle, governança nem segurança comportamental. O Volition Protocol resolve isso criando um Intent Firewall para Solana: uma nova camada programável entre intenção e execução. Em vez de mandar a operação direto para assinatura, nós a transformamos em uma `Intent Session`, governada por uma `Intent Policy` da carteira. Essa política pode exigir guardian, cooldown, whitelist de protocolos e limite por valor. O nosso diferencial é que não somos apenas um sistema de alertas. Estamos criando uma nova primitive de execução segura para o ecossistema. A escolha da Solana é estratégica porque contas, PDAs, baixo custo, alta velocidade e composabilidade tornam esse modelo viável sem destruir a UX. O MVP já demonstra policy, session, guardian, execução condicional e um caminho claro para enforcement on-chain.

## Q&A Rápido para Jurados

### Por que isso é inovador?

Porque cria um estado intermediário entre clique e assinatura e transforma segurança em infraestrutura programável, não em aviso visual.

### Por que isso não poderia ser igual em qualquer blockchain?

Porque o modelo depende muito de contas, PDAs, baixo custo operacional e UX rápida. Na Solana, isso é especialmente natural e viável.

### Qual é o público inicial?

DEXs, protocolos de lending, GameFi, tesourarias e utilizadores que precisam de proteção contra decisões impulsivas.

### O que já está funcionando no MVP?

Narrativa completa de produto, simulador técnico, emulador visual, wallet flow, integração RPC e a lógica intermediária de `Intent Policies` e `Intent Sessions`.
