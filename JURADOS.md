# Guia para Jurados

## O que é o Volition Protocol

Volition Protocol é um `Intent Firewall` para Solana: uma camada programável que separa intenção de execução.

Em vez de enviar toda transação diretamente para assinatura, a solução cria uma etapa intermediária chamada `Intent Session`, governada por uma `Intent Policy` da carteira.

Essa política pode aplicar:

- cooldown
- aprovação de guardian
- limite por valor
- whitelist de protocolos
- execução condicionada

## O que o MVP já demonstra

- landing page com narrativa de produto
- `NeuroShield` como funcionalidade de inteligência comportamental
- simulador técnico de risco
- emulador visual de transação interceptada
- integração com wallets `Phantom`, `Solflare` e `Backpack`
- uso de RPC oficial da Solana
- fluxo de `Intent Policy`, `Intent Session`, approval e execution

## Como julgar a proposta

### Inovação e Diferencial

O diferencial principal é que a solução não se limita a avisar o usuário. Ela cria uma nova primitive de execução segura:

- `Policy`
- `Session`
- `Approval`
- `Conditional execution`

### Relevância do Problema

A dor é clara e atual:

- impulsividade em DeFi
- assinaturas rápidas demais
- erro humano
- necessidade de governança em carteiras compartilhadas

### Fit com a Solana

O projeto se encaixa bem na Solana porque depende de:

- contas para guardar estado
- PDAs para modelagem determinística
- alta velocidade
- baixo custo
- composabilidade com o ecossistema

### Aplicação em Solana

O MVP já demonstra:

- carteira conectada
- RPC oficial da Solana
- arquitetura de `Policy PDA`
- arquitetura de `Intent Session PDA`
- fluxo real de policy, session, approval e execution

### Clareza da Apresentação

A proposta é apresentada de forma direta:

1. problema real
2. limitação das soluções atuais
3. nova camada de intenção
4. encaixe natural com Solana
5. caminho de evolução para on-chain

## Link público

`https://volition-protocol.vercel.app`

## Mensagem principal

> Volition Protocol não é apenas um alerta de risco. É uma nova camada programável entre intenção e execução na Solana.
