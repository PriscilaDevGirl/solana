# Pesquisa de Validação do Volition Protocol

## Objetivo

Esta planilha-base foi criada para registar e analisar respostas de uma pesquisa de validação do **Volition Protocol**.

Ela mede:

- dor real associada a impulsividade, FOMO, FUD e erro humano
- perceção de que a velocidade da Solana amplifica decisões ruins
- utilidade percebida de uma camada de proteção comportamental
- intenção de uso por utilizadores finais
- valor percebido por parceiros B2B

## Arquivo CSV

Arquivo: `RESULTADOS_PESQUISA_TEMPLATE.csv`

Uso recomendado:

1. importar no Google Sheets, Excel ou Airtable
2. substituir as 3 linhas de exemplo por respostas reais
3. criar filtros e gráficos simples por coluna

## Significado das colunas

- `timestamp`: data e hora da resposta
- `respondent_id`: identificador único da resposta
- `perfil_principal`: perfil do participante
- `frequencia_transacoes_sol`: frequência de uso em Solana
- `ja_tomou_decisao_impulsiva`: histórico de impulsividade
- `ja_perdeu_capital_por_impulsividade`: perda real já ocorrida
- `velocidade_solana_amplifica_erro_1_5`: grau de concordância com a tese central
- `fator_principal_decisao_ruim`: principal gatilho comportamental
- `utilidade_camada_protecao`: utilidade percebida do Volition Protocol
- `funcionalidade_mais_valiosa`: funcionalidade mais valorizada
- `usaria_protecao_em_dex_wallet`: intenção de adoção
- `beneficio_mais_importante_para_protocolo`: valor B2B percebido
- `relevancia_para_ecossistema_1_5`: relevância estratégica para Solana
- `confiaria_mais_em_protocolo_com_selo`: força do selo Volition
- `percepcao_da_solucao`: leitura qualitativa resumida
- `comentario_aberto`: observação livre
- `aceita_entrevista`: abertura para follow-up
- `contato`: e-mail, Telegram, X ou Discord

## Métricas principais para apresentar no pitch

- `% que já tomaram decisão impulsiva`
- `% que já perderam capital por impulsividade`
- `% que deram nota 4 ou 5 para “a velocidade da Solana amplifica o erro humano”`
- `% que consideram a solução útil ou muito útil`
- `% que usariam a proteção em DEX ou wallet`
- `% que confiariam mais em protocolo com selo Volition`

## Fórmulas úteis no Google Sheets

Total de respostas:

```text
=COUNTA(B2:B)
```

Percentual que já perderam capital:

```text
=COUNTIF(F2:F,"Sim")/COUNTA(F2:F)
```

Percentual que consideram útil ou muito útil:

```text
=(COUNTIF(I2:I,"Útil")+COUNTIF(I2:I,"Muito útil"))/COUNTA(I2:I)
```

Percentual que usariam a solução:

```text
=(COUNTIF(K2:K,"Sim, com certeza")+COUNTIF(K2:K,"Provavelmente sim"))/COUNTA(K2:K)
```

Média de relevância para o ecossistema:

```text
=AVERAGE(M2:M)
```

## Leitura favorável e honesta

Você deve apresentar os resultados assim:

“A pesquisa indica aderência real à tese do Volition Protocol. A maioria dos respondentes relatou já ter enfrentado impulsividade ou perda de capital por decisões reativas, e uma parcela significativa demonstrou interesse em mecanismos como cooldown, explicação de risco e proteção antes da execução.”

## Observação importante

Não use respostas fabricadas como se fossem validação real.

As linhas atuais no CSV são apenas **exemplos de estrutura** para facilitar importação, testes de gráfico e preparação do material.
