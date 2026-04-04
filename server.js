const http = require("http");
const fs = require("fs");
const https = require("https");
const path = require("path");
const { URL } = require("url");

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, "public");
const SOLANA_RPC_URL = process.env.SOLANA_RPC_URL || "https://api.devnet.solana.com";
const intentPolicies = new Map();
const intentSessions = new Map();

const scenarioCatalog = [
  {
    id: "defi-tilt",
    label: "Tilt em DeFi",
    wallet: "4T8N...YQ2p",
    cluster: "mainnet-beta",
    protocol: "MarginFi",
    transactionType: "borrow",
    amountSol: 18.4,
    repeatedTxLast15Min: 9,
    profitAndLossSol: -12.8,
    sessionDurationMin: 73,
    recentLiquidations: 1,
    nightActivityScore: 0.85,
    cooldownIgnoredCount: 2,
    intentText: "Quero recuperar a perda agora."
  },
  {
    id: "nft-fomo",
    label: "FOMO em mint",
    wallet: "9K2F...D8mm",
    cluster: "mainnet-beta",
    protocol: "Magic Eden",
    transactionType: "mint",
    amountSol: 4.6,
    repeatedTxLast15Min: 6,
    profitAndLossSol: -1.2,
    sessionDurationMin: 28,
    recentLiquidations: 0,
    nightActivityScore: 0.61,
    cooldownIgnoredCount: 1,
    intentText: "A colecao esta subindo rapido e eu nao posso ficar de fora."
  },
  {
    id: "healthy-investor",
    label: "Investidor disciplinado",
    wallet: "2J7A...Pq91",
    cluster: "mainnet-beta",
    protocol: "Jupiter",
    transactionType: "swap",
    amountSol: 2.1,
    repeatedTxLast15Min: 1,
    profitAndLossSol: 0.8,
    sessionDurationMin: 11,
    recentLiquidations: 0,
    nightActivityScore: 0.12,
    cooldownIgnoredCount: 0,
    intentText: "Rebalancear portfolio em linha com meu plano semanal."
  }
];

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data, null, 2));
}

function sendFile(res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const contentTypes = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml"
  };

  fs.readFile(filePath, (error, content) => {
    if (error) {
      sendJson(res, 404, { error: "Arquivo nao encontrado." });
      return;
    }

    res.writeHead(200, { "Content-Type": contentTypes[ext] || "text/plain; charset=utf-8" });
    res.end(content);
  });
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
      if (body.length > 1_000_000) {
        reject(new Error("Payload muito grande."));
      }
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(new Error("JSON invalido."));
      }
    });
    req.on("error", reject);
  });
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function postJson(targetUrl, payload) {
  return new Promise((resolve, reject) => {
    const parsedUrl = new URL(targetUrl);
    const data = JSON.stringify(payload);

    const request = https.request(
      {
        protocol: parsedUrl.protocol,
        hostname: parsedUrl.hostname,
        port: parsedUrl.port || 443,
        path: `${parsedUrl.pathname}${parsedUrl.search}`,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(data)
        }
      },
      (response) => {
        let body = "";
        response.on("data", (chunk) => {
          body += chunk.toString();
        });
        response.on("end", () => {
          try {
            const json = body ? JSON.parse(body) : {};

            if (response.statusCode && response.statusCode >= 400) {
              reject(
                new Error(
                  `RPC HTTP ${response.statusCode}: ${json.error?.message || response.statusMessage || "erro"}`
                )
              );
              return;
            }

            resolve(json);
          } catch (error) {
            reject(new Error(`Resposta RPC invalida: ${error.message}`));
          }
        });
      }
    );

    request.on("error", reject);
    request.setTimeout(12_000, () => {
      request.destroy(new Error("Timeout ao consultar o RPC da Solana."));
    });
    request.write(data);
    request.end();
  });
}

async function callSolanaRpc(method, params = []) {
  const response = await postJson(SOLANA_RPC_URL, {
    jsonrpc: "2.0",
    id: Date.now(),
    method,
    params
  });

  if (response.error) {
    throw new Error(response.error.message || "Erro desconhecido do RPC da Solana.");
  }

  return response.result;
}

async function buildRpcStatus() {
  const [health, version, latestBlockhash] = await Promise.all([
    callSolanaRpc("getHealth").catch((error) => ({
      ok: false,
      error: error.message
    })),
    callSolanaRpc("getVersion"),
    callSolanaRpc("getLatestBlockhash", [{ commitment: "confirmed" }])
  ]);

  return {
    endpoint: SOLANA_RPC_URL,
    checkedAt: new Date().toISOString(),
    health,
    version,
    latestBlockhash
  };
}

function analyzeRisk(input) {
  const amountScore = clamp((Number(input.amountSol) || 0) * 2.8, 0, 22);
  const repetitionScore = clamp((Number(input.repeatedTxLast15Min) || 0) * 5.2, 0, 24);
  const pnlScore = clamp(Math.max(0, -(Number(input.profitAndLossSol) || 0)) * 1.7, 0, 18);
  const sessionScore = clamp((Number(input.sessionDurationMin) || 0) / 6, 0, 12);
  const liquidationScore = clamp((Number(input.recentLiquidations) || 0) * 10, 0, 14);
  const nightScore = clamp((Number(input.nightActivityScore) || 0) * 12, 0, 10);
  const ignoredScore = clamp((Number(input.cooldownIgnoredCount) || 0) * 8, 0, 16);

  const totalScore = clamp(
    Math.round(
      amountScore +
        repetitionScore +
        pnlScore +
        sessionScore +
        liquidationScore +
        nightScore +
        ignoredScore
    ),
    0,
    100
  );

  let frictionLevel = "green";
  let cooldownSeconds = 0;
  let recommendation = "Liberar operacao normalmente.";

  if (totalScore >= 75) {
    frictionLevel = "red";
    cooldownSeconds = 90;
    recommendation = "Bloquear momentaneamente e exigir pausa guiada com reconfirmacao de intencao.";
  } else if (totalScore >= 50) {
    frictionLevel = "amber";
    cooldownSeconds = 30;
    recommendation = "Inserir friccao adaptativa com pausa curta e resumo do risco.";
  }

  const reasons = [
    {
      label: "Frequencia recente",
      score: repetitionScore,
      insight:
        repetitionScore > 15
          ? "Padrao de execucao acelerada nas ultimas transacoes."
          : "Cadencia transacional dentro do esperado."
    },
    {
      label: "Perda acumulada",
      score: pnlScore,
      insight:
        pnlScore > 10
          ? "Historico recente sugere tentativa de recuperar perdas."
          : "Nao ha tilt evidente por aversao a perda."
    },
    {
      label: "Tamanho da aposta",
      score: amountScore,
      insight:
        amountScore > 14
          ? "Volume acima do padrao seguro para esta sessao."
          : "Valor compatível com exposicao moderada."
    },
    {
      label: "Persistencia sob alerta",
      score: ignoredScore,
      insight:
        ignoredScore > 0
          ? "Usuario ja ignorou cooldowns anteriores."
          : "Usuario ainda responde bem a alertas preventivos."
    }
  ];

  const explainability = {
    dominantPattern:
      totalScore >= 75
        ? "Loss chasing"
        : totalScore >= 50
          ? "FOMO com escalada de risco"
          : "Operacao coerente com plano declarado",
    recommendation,
    cooldownSeconds
  };

  return {
    score: totalScore,
    frictionLevel,
    allowTransaction: totalScore < 75,
    reasons,
    explainability
  };
}

function normalizePolicyInput(input) {
  return {
    wallet: String(input.wallet || "demo-wallet"),
    policyName: String(input.policyName || "Volition Core"),
    guardian: String(input.guardian || "guardian-demo"),
    maxAmountSol: Math.max(Number(input.maxAmountSol) || 0, 0),
    cooldownSeconds: Math.max(Number(input.cooldownSeconds) || 0, 0),
    dailyIntentLimit: Math.max(Number(input.dailyIntentLimit) || 0, 0),
    requiresGuardian: Boolean(input.requiresGuardian),
    allowedProtocols: Array.isArray(input.allowedProtocols)
      ? input.allowedProtocols.filter(Boolean).map((item) => String(item))
      : []
  };
}

function buildPolicyAddress(wallet) {
  const suffix = Buffer.from(wallet).toString("hex").slice(0, 16) || "demo";
  return `intent-policy-${suffix}`;
}

function buildSessionAddress(wallet, nonce) {
  const suffix = Buffer.from(wallet).toString("hex").slice(0, 12) || "demo";
  return `intent-session-${suffix}-${nonce}`;
}

function seedIntentPolicy() {
  const policy = {
    address: buildPolicyAddress("demo-wallet"),
    wallet: "demo-wallet",
    policyName: "Guardian Mode",
    guardian: "guardian-demo.sol",
    maxAmountSol: 3,
    cooldownSeconds: 45,
    dailyIntentLimit: 3,
    requiresGuardian: true,
    allowedProtocols: ["Jupiter", "Sanctum", "Marinade"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  intentPolicies.set(policy.wallet, policy);

  const session = {
    address: buildSessionAddress(policy.wallet, 1),
    wallet: policy.wallet,
    policyAddress: policy.address,
    protocol: "Jupiter",
    transactionType: "swap",
    amountSol: 2.4,
    intentText: "Trocar para rebalancear a carteira sem pressa.",
    status: "awaiting_guardian",
    cooldownEndsAt: new Date(Date.now() + policy.cooldownSeconds * 1000).toISOString(),
    requiresGuardian: true,
    guardianApproved: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    analysis: analyzeRisk({
      amountSol: 2.4,
      repeatedTxLast15Min: 1,
      profitAndLossSol: 0,
      sessionDurationMin: 8,
      recentLiquidations: 0,
      nightActivityScore: 0.15,
      cooldownIgnoredCount: 0
    })
  };
  intentSessions.set(session.address, session);
}

function getIntentSummary() {
  const policies = Array.from(intentPolicies.values());
  const sessions = Array.from(intentSessions.values()).sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return {
    productName: "Volition Protocol",
    narrative:
      "Volition Protocol é a camada de inteligência comportamental que protege capital em Solana com policy por wallet, cooldown, guardian approval e execução condicional.",
    counts: {
      policies: policies.length,
      openSessions: sessions.filter((session) => session.status !== "executed" && session.status !== "cancelled").length,
      guardianRequired: sessions.filter((session) => session.requiresGuardian).length
    },
    policies,
    sessions
  };
}

function createIntentPolicy(input) {
  const normalized = normalizePolicyInput(input);
  const existing = intentPolicies.get(normalized.wallet);
  const policy = {
    address: existing?.address || buildPolicyAddress(normalized.wallet),
    createdAt: existing?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...normalized
  };
  intentPolicies.set(policy.wallet, policy);
  return policy;
}

function countWalletIntents(wallet) {
  return Array.from(intentSessions.values()).filter(
    (session) =>
      session.wallet === wallet &&
      session.status !== "cancelled" &&
      session.createdAt.slice(0, 10) === new Date().toISOString().slice(0, 10)
  ).length;
}

function createIntentSession(input) {
  const wallet = String(input.wallet || "");
  const policy = intentPolicies.get(wallet);

  if (!policy) {
    throw new Error("Crie uma Intent Policy antes de registrar a sessao.");
  }

  const amountSol = Math.max(Number(input.amountSol) || 0, 0);
  const protocol = String(input.protocol || "Desconhecido");
  const txAnalysis = analyzeRisk(input);
  const dailyCount = countWalletIntents(wallet);

  let status = "ready";
  const enforcementReasons = [];

  if (policy.maxAmountSol > 0 && amountSol > policy.maxAmountSol) {
    status = "blocked";
    enforcementReasons.push("Ultrapassa o limite maximo configurado na policy.");
  }

  if (policy.allowedProtocols.length > 0 && !policy.allowedProtocols.includes(protocol)) {
    status = "blocked";
    enforcementReasons.push("Protocolo fora da whitelist da policy.");
  }

  if (policy.dailyIntentLimit > 0 && dailyCount >= policy.dailyIntentLimit) {
    status = "blocked";
    enforcementReasons.push("Limite diario de intents ja consumido.");
  }

  if (status !== "blocked" && txAnalysis.frictionLevel === "red") {
    status = "cooldown";
    enforcementReasons.push("Risk engine pediu cooldown obrigatorio.");
  }

  if (status !== "blocked" && policy.requiresGuardian) {
    status = "awaiting_guardian";
    enforcementReasons.push("A policy exige aprovacao do guardian antes da execucao.");
  }

  if (status !== "blocked" && status !== "awaiting_guardian" && policy.cooldownSeconds > 0) {
    status = "cooldown";
    enforcementReasons.push("A policy exige delay minimo antes da execucao.");
  }

  const nonce = intentSessions.size + 1;
  const now = Date.now();
  const cooldownEndsAt =
    status === "cooldown" || status === "awaiting_guardian"
      ? new Date(now + policy.cooldownSeconds * 1000).toISOString()
      : null;

  const session = {
    address: buildSessionAddress(wallet, nonce),
    wallet,
    policyAddress: policy.address,
    protocol,
    transactionType: String(input.transactionType || "swap"),
    amountSol,
    intentText: String(input.intentText || ""),
    status,
    requiresGuardian: policy.requiresGuardian,
    guardianApproved: false,
    cooldownEndsAt,
    enforcementReasons,
    createdAt: new Date(now).toISOString(),
    updatedAt: new Date(now).toISOString(),
    analysis: txAnalysis
  };

  intentSessions.set(session.address, session);
  return session;
}

function updateIntentSessionStatus(address, action) {
  const session = intentSessions.get(address);

  if (!session) {
    throw new Error("Intent session nao encontrada.");
  }

  if (action === "approve") {
    session.guardianApproved = true;
    session.status = session.cooldownEndsAt && new Date(session.cooldownEndsAt) > new Date() ? "cooldown" : "ready";
  } else if (action === "execute") {
    if (session.status === "blocked") {
      throw new Error("Sessao bloqueada pela policy.");
    }
    if (session.requiresGuardian && !session.guardianApproved) {
      throw new Error("Guardian ainda nao aprovou esta intent.");
    }
    if (session.cooldownEndsAt && new Date(session.cooldownEndsAt) > new Date()) {
      throw new Error("Cooldown ainda ativo para esta intent.");
    }
    session.status = "executed";
  } else if (action === "cancel") {
    session.status = "cancelled";
  } else {
    throw new Error("Acao invalida para a intent.");
  }

  session.updatedAt = new Date().toISOString();
  return session;
}

function buildMetrics() {
  const enriched = scenarioCatalog.map((scenario) => ({
    ...scenario,
    analysis: analyzeRisk(scenario)
  }));

  const averageRisk = Math.round(
    enriched.reduce((acc, item) => acc + item.analysis.score, 0) / enriched.length
  );

  const blockedSessions = enriched.filter((item) => item.analysis.frictionLevel === "red").length;
  const frictionedSessions = enriched.filter((item) => item.analysis.frictionLevel !== "green").length;

  return {
    productName: "Volition Protocol",
    tagline: "Volition Protocol for behavioral security on Solana",
    summary: {
      monitoredWallets: 128,
      averageRisk,
      blockedSessions,
      frictionedSessions
    },
    scenarios: enriched
  };
}

seedIntentPolicy();

function routeApi(req, res, pathname) {
  if (req.method === "GET" && pathname === "/api/health") {
    sendJson(res, 200, {
      status: "ok",
      app: "Volition Protocol",
      timestamp: new Date().toISOString()
    });
    return true;
  }

  if (req.method === "GET" && pathname === "/api/scenarios") {
    sendJson(res, 200, scenarioCatalog);
    return true;
  }

  if (req.method === "GET" && pathname === "/api/metrics") {
    sendJson(res, 200, buildMetrics());
    return true;
  }

  if (req.method === "GET" && pathname === "/api/intent/state") {
    sendJson(res, 200, getIntentSummary());
    return true;
  }

  if (req.method === "POST" && pathname === "/api/intent/policy") {
    parseBody(req)
      .then((body) => {
        const policy = createIntentPolicy(body);
        sendJson(res, 200, {
          message: "Intent Policy atualizada com sucesso.",
          policy
        });
      })
      .catch((error) => sendJson(res, 400, { error: error.message }));
    return true;
  }

  if (req.method === "POST" && pathname === "/api/intent/session") {
    parseBody(req)
      .then((body) => {
        const session = createIntentSession(body);
        sendJson(res, 200, {
          message: "Intent Session criada e avaliada.",
          session
        });
      })
      .catch((error) => sendJson(res, 400, { error: error.message }));
    return true;
  }

  if (req.method === "POST" && pathname === "/api/intent/session/action") {
    parseBody(req)
      .then((body) => {
        const session = updateIntentSessionStatus(String(body.address || ""), String(body.action || ""));
        sendJson(res, 200, {
          message: "Intent Session atualizada.",
          session
        });
      })
      .catch((error) => sendJson(res, 400, { error: error.message }));
    return true;
  }

  if (req.method === "GET" && pathname === "/api/solana/rpc/status") {
    buildRpcStatus()
      .then((status) => sendJson(res, 200, status))
      .catch((error) =>
        sendJson(res, 502, {
          error: error.message,
          endpoint: SOLANA_RPC_URL
        })
      );
    return true;
  }

  if (req.method === "POST" && pathname === "/api/solana/rpc") {
    parseBody(req)
      .then(async (body) => {
        const method = typeof body.method === "string" ? body.method.trim() : "";
        const params = Array.isArray(body.params) ? body.params : [];

        if (!method) {
          sendJson(res, 400, { error: "Informe um metodo RPC da Solana." });
          return;
        }

        const result = await callSolanaRpc(method, params);
        sendJson(res, 200, {
          endpoint: SOLANA_RPC_URL,
          method,
          params,
          result
        });
      })
      .catch((error) => sendJson(res, 400, { error: error.message }));
    return true;
  }

  if (req.method === "POST" && pathname === "/api/session/analyze") {
    parseBody(req)
      .then((body) => {
        const analysis = analyzeRisk(body);
        sendJson(res, 200, {
          input: body,
          analysis,
          nextStep:
            analysis.frictionLevel === "red"
              ? "Solicitar pausa cognitiva + reconfirmacao do objetivo financeiro."
              : analysis.frictionLevel === "amber"
                ? "Exibir alerta contextual e atraso curto antes da assinatura."
                : "Permitir assinatura com feedback de operacao consciente."
        });
      })
      .catch((error) => sendJson(res, 400, { error: error.message }));
    return true;
  }

  return false;
}

function requestHandler(req, res) {
  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
  const pathname = parsedUrl.pathname;

  if (pathname.startsWith("/api/")) {
    const matched = routeApi(req, res, pathname);
    if (!matched) {
      sendJson(res, 404, { error: "Endpoint nao encontrado." });
    }
    return;
  }

  const safePath = pathname === "/" ? "/index.html" : pathname;
  const filePath = path.join(PUBLIC_DIR, safePath);

  if (!filePath.startsWith(PUBLIC_DIR)) {
    sendJson(res, 403, { error: "Acesso negado." });
    return;
  }

  sendFile(res, filePath);
}

const server = http.createServer(requestHandler);

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Volition Protocol rodando em http://localhost:${PORT}`);
  });
}

module.exports = {
  server,
  requestHandler
};
