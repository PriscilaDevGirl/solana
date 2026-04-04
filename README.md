# Volition Protocol

Demo full stack de uma solução Solana para proteger usuários e tesourarias com uma camada de intenção programável antes da execução final da transação.

## Links públicos

- Produção principal: `https://volition-protocol.vercel.app`
- Alias secundário: `https://neuroflow-intent-firewall-solana.vercel.app`

## O que está implementado

- `server.js`: backend HTTP sem dependências externas, com APIs para cenários, métricas, análise comportamental e um MVP de Intent Policy/Intent Session.
- `public/index.html`: landing page, demo interativa, wallet flow e painel de intent firewall.
- `public/app.js`: consumo da API, simulador de sessão, integração com wallet Solana e fluxo de policy + intent session.
- `public/styles.css`: interface visual para pitch e demo.

## Documentação para banca

- `DOCUMENTACAO_COMPLETA.md`: documentação técnica e estratégica completa para banca.
- `PITCH.md`: narrativa principal do projeto para apresentação.
- `JURADOS.md`: resumo executivo curto para leitura rápida da banca.
- `PITCH.pdf`: versão PDF do pitch.
- `DOCUMENTACAO_COMPLETA.pdf`: versão PDF da documentação completa.

## Validação da solução

- `RESULTADOS_PESQUISA_TEMPLATE.csv`: planilha-base para importação no Google Sheets ou Excel.
- `PESQUISA_VALIDACAO_GUIA.md`: guia para coleta, leitura e apresentação dos resultados da pesquisa.

## Como rodar

```bash
npm start
```

Depois, abra `http://localhost:3000`.

## Fluxo com wallet Solana

- Detecta `Phantom`, `Solflare` ou `Backpack` no navegador.
- Conecta a carteira e preenche o campo de wallet automaticamente.
- Analisa o risco da sessão antes da assinatura.
- Permite demonstrar a etapa intermediária de intent policy e intent session.
- Se o risco for alto, bloqueia a assinatura com cooldown.
- Se o risco for moderado, aplica espera adaptativa e só depois pede assinatura.
- Se o risco for seguro, monta uma transação demonstrativa em `devnet` e chama `signTransaction`.

Observação adicional: a interface tenta reencontrar a wallet no carregamento da página, no foco da aba e quando o provider é inicializado pela extensão.

Observação: a transação da demo é assinada, mas não é enviada para a rede. Isso evita depender de saldo para fees durante a apresentação.
