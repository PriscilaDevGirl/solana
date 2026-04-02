# NeuroFlow Intent Firewall

## One-liner

NeuroFlow é um Intent Firewall para Solana: uma camada programável entre intenção e execução, com policy, guardian e cooldown antes da assinatura final.

## Problema

Em Solana, a execução ficou extremamente rápida, mas o controle transacional ainda é binário: assinar ou cancelar.

Isso cria risco real para:

- usuários DeFi sob pressão
- traders em FOMO ou loss chasing
- tesourarias que precisam de governança adicional
- novos usuários que assinam rápido demais
- wallets familiares ou institucionais com regras operacionais

Hoje, falta uma camada intermediária de segurança entre o clique e a execução final.

## Solução

O NeuroFlow cria essa camada intermediária ao transformar operações sensíveis em uma `Intent Session`, governada por uma `Intent Policy` da wallet.

Cada policy pode definir:

- guardian approval
- cooldown obrigatório
- limite por valor
- whitelist de protocolos
- limite diário de intents

Em vez de confiar apenas em um alerta visual, o sistema separa:

1. Policy
2. Intent Session
3. Execution

Isso cria um firewall transacional programável para Solana.

## Inovação & Diferencial

O diferencial do NeuroFlow não está apenas em detectar risco, mas em decidir o que a execução pode fazer com esse risco.

A maior parte das soluções atuais:

- só alertam o usuário
- dependem do frontend
- não criam estado intermediário entre clique e assinatura

O NeuroFlow propõe uma nova primitive:

- `Intent Policy`
- `Intent Session`
- `Guardian / cooldown / limits`
- `Execution only when policy conditions are met`

Frase-chave:

> Não estamos criando mais um warning. Estamos criando uma nova camada programável entre intenção e execução.

## Relevância do Problema

O problema é real porque a Web3 evoluiu em velocidade, mas não em autocontrole transacional.

Isso se traduz em:

- erro humano
- impulsividade
- fadiga decisória
- falhas de governança
- perda de confiança no produto

Esse tipo de camada tem demanda clara em:

- DeFi
- tesourarias
- onboarding seguro
- wallets familiares
- operações sensíveis com maior risco

## Fit com a Solana

A escolha da Solana é estratégica, não superficial.

A Solana é ideal porque oferece:

- contas dedicadas para guardar policy e estado
- PDAs para modelar Policy e Session de forma determinística
- baixo custo para múltiplas etapas de segurança
- alta velocidade para manter boa UX
- composability com wallets, dApps e programas

Frase-chave:

> Na Solana, segurança programável não precisa competir com performance. Ela pode coexistir com performance.

## Aplicação em Solana

O MVP já demonstra:

- wallet conectada
- RPC real em devnet
- `Intent Policy`
- `Intent Session`
- guardian flow
- cooldown
- execução condicional
- visualização de `Policy PDA` e `Session PDA`

Roadmap on-chain:

1. `create_policy`
2. `create_intent`
3. `approve_intent`
4. `execute_intent`

## Clareza da Apresentação

A história da demo está organizada em cinco passos:

1. problema real
2. por que alertas não bastam
3. como o Intent Firewall funciona
4. por que isso faz sentido na Solana
5. como evolui para primitive on-chain

## Pitch de 60 segundos

Hoje, em Solana, uma transação vai rápido demais do clique para a assinatura. Isso maximiza performance, mas não maximiza controle, governança nem segurança comportamental. O NeuroFlow resolve isso criando um Intent Firewall para Solana: uma nova camada programável entre intenção e execução. Em vez de mandar a operação direto para assinatura, nós a transformamos em uma Intent Session governada por uma Intent Policy da wallet. Essa policy pode exigir guardian, cooldown, whitelist de protocolos e limite por valor. O nosso diferencial é que não somos apenas um sistema de alertas. Estamos criando uma nova primitive de execução segura para o ecossistema. A escolha da Solana é estratégica porque contas, PDAs, baixo custo, alta velocidade e composability tornam esse modelo viável sem destruir a UX. O MVP já demonstra policy, session, guardian, execução condicional e um mapeamento claro para PDAs e instruções on-chain.

## Q&A Rápido

### Por que isso é inovador?

Porque separa intenção de execução e transforma segurança em infraestrutura programável, não apenas em aviso visual.

### Por que Solana?

Porque contas, PDAs, custo baixo e performance alta tornam esse modelo prático e escalável.

### Qual o público inicial?

DeFi, tesourarias, wallets com governança, onboarding seguro e operações de maior risco.

### O que vem depois do MVP?

Migrar policy e session para contas on-chain e implementar enforcement real via programa Solana.
