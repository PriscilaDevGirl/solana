# NeuroFlow Intent Firewall

Demo full stack de uma solução Solana para proteger usuários e tesourarias com uma camada de intenção programável antes da execução final da transação.

## O que está implementado

- `server.js`: backend HTTP sem dependências externas, com APIs para cenários, métricas, análise comportamental e um MVP de Intent Policy/Intent Session.
- `public/index.html`: landing page, demo interativa, wallet flow e painel de intent firewall.
- `public/app.js`: consumo da API, simulador de sessão, integração com wallet Solana e fluxo de policy + intent session.
- `public/styles.css`: interface visual para pitch/demo.

## Como rodar

```bash
npm start
```

Depois, abra `http://localhost:3000`.

## O diferencial novo

- `Intent Policy`: regras por wallet para cooldown, guardian, whitelist de protocolos e limite de valor.
- `Intent Session`: cada tentativa vira uma sessão intermediária separada da execução final.
- `Guardian approval`: a policy pode exigir aprovação antes da execução.
- `Execution firewall`: o score comportamental agora trabalha junto com enforcement de política.

## Fluxo com wallet Solana

- Detecta `Phantom` ou `Solflare` no navegador.
- Conecta a carteira e preenche o campo de wallet automaticamente.
- Analisa o risco da sessão antes da assinatura.
- Permite demonstrar a etapa intermediária de intent policy e intent session.
- Se o risco for alto, bloqueia a assinatura com cooldown.
- Se o risco for moderado, aplica espera adaptativa e só depois pede assinatura.
- Se o risco for seguro, monta uma transação demonstrativa em `devnet` e chama `signTransaction`.

Observação: a transação da demo é assinada, mas não é enviada para a rede. Isso evita depender de saldo para fees durante a apresentação.

## Endpoints

- `GET /api/health`
- `GET /api/scenarios`
- `GET /api/metrics`
- `GET /api/intent/state`
- `GET /api/solana/rpc/status`
- `POST /api/intent/policy`
- `POST /api/intent/session`
- `POST /api/intent/session/action`
- `POST /api/solana/rpc`
- `POST /api/session/analyze`

### Teste RPC da Solana

Os novos endpoints usam JSON-RPC HTTP contra `https://api.devnet.solana.com`, seguindo a documentação oficial:

- RPC overview: `https://solana.com/pt/docs/rpc`
- `getVersion`: `https://solana.com/pt/docs/rpc/http/getversion`
- `getLatestBlockhash`: `https://solana.com/pt/docs/rpc/http/getlatestblockhash`

Exemplo para executar um método arbitrário:

```json
{
  "method": "getLatestBlockhash",
  "params": [
    {
      "commitment": "confirmed"
    }
  ]
}
```

Exemplo de payload:

```json
{
  "wallet": "4T8N...YQ2p",
  "protocol": "MarginFi",
  "transactionType": "borrow",
  "amountSol": 18.4,
  "repeatedTxLast15Min": 9,
  "profitAndLossSol": -12.8,
  "sessionDurationMin": 73,
  "recentLiquidations": 1,
  "nightActivityScore": 0.85,
  "cooldownIgnoredCount": 2,
  "intentText": "Quero recuperar a perda agora."
}
```

## Próximo passo para virar produto em Solana

1. Migrar `Intent Policy` e `Intent Session` para contas determinísticas do programa Solana.
2. Implementar PDA por wallet/policy e instruções `create_policy`, `create_intent`, `approve_intent` e `execute_intent`.
3. Ler eventos de carteira e metadados de protocolos suportados para enriquecer o score.
4. Integrar políticas de execução segura customizadas por dApp parceira.
