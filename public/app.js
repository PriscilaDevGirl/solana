import {
  Connection,
  PublicKey,
  SystemProgram,
  Transaction,
  TransactionInstruction,
  clusterApiUrl
} from "https://esm.sh/@solana/web3.js@1.98.4";

const form = document.querySelector("#analyze-form");
const scenarioSelect = document.querySelector("#scenario-select");
const reasonList = document.querySelector("#reason-list");
const riskScore = document.querySelector("#risk-score");
const riskLabel = document.querySelector("#risk-label");
const nextStep = document.querySelector("#next-step");
const riskRing = document.querySelector("#risk-ring");
const connectWalletButton = document.querySelector("#connect-wallet");
const disconnectWalletButton = document.querySelector("#disconnect-wallet");
const protectedSignButton = document.querySelector("#protected-sign");
const walletStatusChip = document.querySelector("#wallet-status-chip");
const providerName = document.querySelector("#provider-name");
const walletAddress = document.querySelector("#wallet-address");
const walletCluster = document.querySelector("#wallet-cluster");
const walletLog = document.querySelector("#wallet-log");
const cooldownBox = document.querySelector("#cooldown-box");
const cooldownTimer = document.querySelector("#cooldown-timer");
const rpcEndpoint = document.querySelector("#rpc-endpoint");
const rpcHealth = document.querySelector("#rpc-health");
const rpcVersion = document.querySelector("#rpc-version");
const rpcSlot = document.querySelector("#rpc-slot");
const rpcBlockhash = document.querySelector("#rpc-blockhash");
const rpcUpdatedAt = document.querySelector("#rpc-updated-at");
const refreshRpcStatusButton = document.querySelector("#refresh-rpc-status");
const rpcForm = document.querySelector("#rpc-form");
const rpcMethod = document.querySelector("#rpc-method");
const rpcParams = document.querySelector("#rpc-params");
const rpcOutput = document.querySelector("#rpc-output");
const intentPolicyCount = document.querySelector("#intent-policy-count");
const intentOpenCount = document.querySelector("#intent-open-count");
const intentNarrative = document.querySelector("#intent-narrative");
const policyForm = document.querySelector("#policy-form");
const intentForm = document.querySelector("#intent-form");
const intentTimeline = document.querySelector("#intent-timeline");
const intentLog = document.querySelector("#intent-log");
const approveIntentButton = document.querySelector("#approve-intent");
const executeIntentButton = document.querySelector("#execute-intent");
const cancelIntentButton = document.querySelector("#cancel-intent");
const policyPdaLog = document.querySelector("#policy-pda-log");
const sessionPdaLog = document.querySelector("#session-pda-log");
const chainSteps = document.querySelector("#chain-steps");

const fieldIds = [
  "wallet",
  "protocol",
  "transactionType",
  "amountSol",
  "repeatedTxLast15Min",
  "profitAndLossSol",
  "sessionDurationMin",
  "recentLiquidations",
  "nightActivityScore",
  "cooldownIgnoredCount",
  "intentText"
];

let scenarios = [];
let activeProvider = null;
let activeProviderLabel = "Não detectado";
let latestAnalysis = null;
let cooldownInterval = null;
let latestIntentSession = null;

const rpcPresetParams = {
  getHealth: [],
  getVersion: [],
  getLatestBlockhash: [{ commitment: "confirmed" }],
  getBalance: ["11111111111111111111111111111111", { commitment: "confirmed" }]
};

const connection = new Connection(clusterApiUrl("devnet"), "confirmed");
const encoder = new TextEncoder();

function setRing(score, level) {
  let color = "#5ae4ff";
  let label = "Operação estável";

  if (level === "amber") {
    color = "#ffb13d";
    label = "Fricção recomendada";
  }

  if (level === "red") {
    color = "#ff6262";
    label = "Bloqueio temporário";
  }

  riskRing.style.setProperty("--score", String(score));
  riskRing.style.setProperty("--ring-color", color);
  riskScore.textContent = String(score);
  riskLabel.textContent = label;
}

function populateForm(data) {
  fieldIds.forEach((fieldId) => {
    const element = document.getElementById(fieldId);
    if (!element) {
      return;
    }

    element.value = data[fieldId] ?? "";
  });
}

function renderReasons(reasons) {
  reasonList.innerHTML = "";

  reasons.forEach((reason) => {
    const item = document.createElement("article");
    item.className = "reason-item";
    item.innerHTML = `
      <strong>${reason.label} · ${Math.round(reason.score)} pts</strong>
      <p>${reason.insight}</p>
    `;
    reasonList.appendChild(item);
  });
}

function setWalletStatus(connected) {
  walletStatusChip.textContent = connected ? "Conectada" : "Desconectada";
  walletStatusChip.style.color = connected ? "#c6ff63" : "#eff5ff";
  walletStatusChip.setAttribute("aria-label", connected ? "Wallet conectada" : "Wallet desconectada");
}

function shortAddress(address) {
  if (!address || address.length < 10) {
    return address || "Aguardando conexão";
  }

  return `${address.slice(0, 4)}...${address.slice(-4)}`;
}

function logWallet(message) {
  walletLog.textContent = `${new Date().toLocaleTimeString("pt-BR")}\n${message}`;
}

function logRpcOutput(content) {
  rpcOutput.textContent = content;
}

function logIntent(content) {
  intentLog.textContent = content;
}

function renderChainModel(policy, session) {
  if (policy) {
    policyPdaLog.textContent = JSON.stringify(
      {
        pda: policy.address,
        wallet: policy.wallet,
        guardian: policy.guardian,
        maxAmountSol: policy.maxAmountSol,
        cooldownSeconds: policy.cooldownSeconds,
        dailyIntentLimit: policy.dailyIntentLimit,
        allowedProtocols: policy.allowedProtocols
      },
      null,
      2
    );
  }

  if (session) {
    sessionPdaLog.textContent = JSON.stringify(
      {
        pda: session.address,
        policyAddress: session.policyAddress,
        status: session.status,
        guardianApproved: session.guardianApproved,
        cooldownEndsAt: session.cooldownEndsAt,
        protocol: session.protocol,
        amountSol: session.amountSol
      },
      null,
      2
    );
  }

  const steps = [
    {
      title: "1. create_policy",
      body: "A wallet configura guardian, limites e whitelist em uma conta determinística da policy."
    },
    {
      title: "2. create_intent",
      body: "Cada transação sensível vira uma intent session separada da execução final."
    },
    {
      title: "3. approve_or_wait",
      body: session?.requiresGuardian
        ? "A sessão exige aprovação do guardian e pode respeitar um cooldown antes da execução."
        : "A policy não exige guardian para esta sessão, então ela pode seguir para readiness."
    },
    {
      title: "4. execute_intent",
      body:
        session?.status === "executed"
          ? "A intent foi executada depois de cumprir as condições da policy."
          : "A execução só seria liberada quando a sessão cumprisse as condições da policy."
    }
  ];

  chainSteps.innerHTML = "";
  steps.forEach((step) => {
    const item = document.createElement("article");
    item.className = "chain-step";
    item.innerHTML = `<strong>${step.title}</strong><p>${step.body}</p>`;
    chainSteps.appendChild(item);
  });
}

function detectProvider() {
  if (window.phantom?.solana?.isPhantom) {
    activeProviderLabel = "Phantom";
    return window.phantom.solana;
  }

  if (window.solflare?.isSolflare && typeof window.solflare.connect === "function") {
    activeProviderLabel = "Solflare";
    return window.solflare;
  }

  if (window.solana?.isPhantom) {
    activeProviderLabel = "Phantom";
    return window.solana;
  }

  activeProviderLabel = "Não detectado";
  return null;
}

function syncWalletUi(provider) {
  if (!provider?.publicKey) {
    setWalletStatus(false);
    providerName.textContent = activeProviderLabel;
    walletAddress.textContent = "Aguardando conexão";
    document.getElementById("wallet").setAttribute("aria-invalid", "false");
    return;
  }

  const publicKey = provider.publicKey.toString();
  setWalletStatus(true);
  providerName.textContent = activeProviderLabel;
  walletAddress.textContent = shortAddress(publicKey);
  document.getElementById("wallet").value = publicKey;
  document.getElementById("wallet").setAttribute("aria-invalid", "false");
}

async function connectWallet() {
  activeProvider = detectProvider();

  if (!activeProvider) {
    logWallet("Nenhuma wallet Solana detectada. Abra esta página em um navegador com Phantom ou Solflare.");
    return;
  }

  try {
    const response = await activeProvider.connect();
    syncWalletUi(activeProvider);
    logWallet(
      `Wallet ${activeProviderLabel} conectada com sucesso.\nPublic key: ${(response.publicKey || activeProvider.publicKey).toString()}`
    );
  } catch (error) {
    logWallet(`Falha ao conectar wallet.\n${error.message}`);
  }
}

async function disconnectWallet() {
  if (!activeProvider) {
    activeProvider = detectProvider();
  }

  try {
    if (activeProvider?.disconnect) {
      await activeProvider.disconnect();
    }
  } catch (error) {
    logWallet(`A wallet recusou a desconexão programática.\n${error.message}`);
  }

  activeProvider = null;
  syncWalletUi(null);
  logWallet("Wallet desconectada.");
}

function startCooldown(seconds) {
  clearInterval(cooldownInterval);
  cooldownBox.hidden = false;
  let remaining = seconds;
  cooldownTimer.textContent = `${String(remaining).padStart(2, "0")}s`;

  cooldownInterval = window.setInterval(() => {
    remaining -= 1;
    cooldownTimer.textContent = `${String(Math.max(remaining, 0)).padStart(2, "0")}s`;

    if (remaining <= 0) {
      clearInterval(cooldownInterval);
      cooldownBox.hidden = true;
    }
  }, 1000);
}

async function loadMetrics() {
  const response = await fetch("/api/metrics");
  const metrics = await response.json();

  document.querySelector("#avg-risk").textContent = metrics.summary.averageRisk;
  document.querySelector("#blocked-sessions").textContent = metrics.summary.blockedSessions;
  document.querySelector("#frictioned-sessions").textContent = metrics.summary.frictionedSessions;
}

async function loadScenarios() {
  const response = await fetch("/api/scenarios");
  scenarios = await response.json();

  scenarioSelect.innerHTML = scenarios
    .map((scenario) => `<option value="${scenario.id}">${scenario.label}</option>`)
    .join("");

  const initial = scenarios[0];
  if (initial) {
    populateForm(initial);
    await analyzeCurrentForm();
  }
}

function renderIntentTimeline(sessions) {
  intentTimeline.innerHTML = "";

  if (!sessions.length) {
    intentTimeline.innerHTML = '<p class="assistive-copy">Nenhuma intent session registrada ainda.</p>';
    return;
  }

  sessions.forEach((session) => {
    const item = document.createElement("article");
    item.className = "intent-item";
    item.innerHTML = `
      <span class="status-chip status-${session.status}">${session.status}</span>
      <strong>${session.protocol} · ${session.transactionType} · ${session.amountSol} SOL</strong>
      <div class="intent-meta">
        Wallet: ${session.wallet}<br />
        Session: ${session.address}<br />
        Guardian: ${session.requiresGuardian ? (session.guardianApproved ? "aprovado" : "pendente") : "não exigido"}<br />
        Cooldown: ${session.cooldownEndsAt || "não aplicável"}<br />
        Motivos: ${(session.enforcementReasons || []).join(" | ") || "execução liberada"}
      </div>
    `;
    intentTimeline.appendChild(item);
  });
}

async function loadIntentState() {
  const response = await fetch("/api/intent/state");
  const data = await response.json();

  intentPolicyCount.textContent = String(data.counts.policies);
  intentOpenCount.textContent = String(data.counts.openSessions);
  intentNarrative.textContent = data.narrative;
  renderIntentTimeline(data.sessions);

  if (data.sessions[0]) {
    latestIntentSession = data.sessions[0];
    logIntent(JSON.stringify(latestIntentSession, null, 2));
  }

  renderChainModel(data.policies[0], data.sessions[0]);

  return data;
}

function buildPolicyPayload() {
  return {
    wallet: document.querySelector("#policy-wallet").value,
    policyName: document.querySelector("#policy-name").value,
    guardian: document.querySelector("#policy-guardian").value,
    maxAmountSol: Number(document.querySelector("#policy-max-amount").value || 0),
    cooldownSeconds: Number(document.querySelector("#policy-cooldown").value || 0),
    dailyIntentLimit: Number(document.querySelector("#policy-daily-limit").value || 0),
    requiresGuardian: document.querySelector("#policy-requires-guardian").checked,
    allowedProtocols: document
      .querySelector("#policy-allowed-protocols")
      .value.split(",")
      .map((item) => item.trim())
      .filter(Boolean)
  };
}

async function saveIntentPolicy(event) {
  event.preventDefault();
  const submitButton = policyForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = "Salvando policy...";

  try {
    const response = await fetch("/api/intent/policy", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildPolicyPayload())
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Falha ao salvar a policy.");
    }

    document.querySelector("#intent-wallet").value = data.policy.wallet;
    logIntent(JSON.stringify(data.policy, null, 2));
    await loadIntentState();
  } catch (error) {
    logIntent(`Erro ao salvar policy.\n${error.message}`);
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Salvar Intent Policy";
  }
}

function buildIntentPayload() {
  const payload = buildPayload();
  return {
    ...payload,
    wallet: document.querySelector("#intent-wallet").value,
    protocol: document.querySelector("#intent-protocol").value,
    transactionType: document.querySelector("#intent-transaction-type").value,
    amountSol: Number(document.querySelector("#intent-amount").value || 0),
    intentText: document.querySelector("#intent-text").value
  };
}

async function createIntentSession(event) {
  event.preventDefault();
  const submitButton = intentForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = "Criando intent...";

  try {
    const response = await fetch("/api/intent/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildIntentPayload())
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Falha ao criar a intent.");
    }

    latestIntentSession = data.session;
    logIntent(JSON.stringify(data.session, null, 2));
    await loadIntentState();
  } catch (error) {
    logIntent(`Erro ao criar intent.\n${error.message}`);
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Criar Intent Session";
  }
}

async function runIntentAction(action) {
  if (!latestIntentSession?.address) {
    logIntent("Crie ou carregue uma intent session antes de executar ações.");
    return;
  }

  try {
    const response = await fetch("/api/intent/session/action", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        address: latestIntentSession.address,
        action
      })
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Falha ao atualizar a intent.");
    }

    latestIntentSession = data.session;
    logIntent(JSON.stringify(data.session, null, 2));
    await loadIntentState();
  } catch (error) {
    logIntent(`Erro ao processar ${action}.\n${error.message}`);
  }
}

function syncRpcPreset() {
  const preset = rpcPresetParams[rpcMethod.value] || [];
  rpcParams.value = JSON.stringify(preset, null, 2);
}

function buildPayload() {
  const payload = {};

  fieldIds.forEach((fieldId) => {
    const element = document.getElementById(fieldId);
    payload[fieldId] = element.value;
  });

  [
    "amountSol",
    "repeatedTxLast15Min",
    "profitAndLossSol",
    "sessionDurationMin",
    "recentLiquidations",
    "nightActivityScore",
    "cooldownIgnoredCount"
  ].forEach((numericField) => {
    payload[numericField] = Number(payload[numericField] || 0);
  });

  payload.cluster = "devnet";
  return payload;
}

function setFormBusy(isBusy) {
  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = isBusy;
  submitButton.setAttribute("aria-busy", String(isBusy));
  submitButton.textContent = isBusy ? "Analisando sessão..." : "Analisar sessão";
}

async function analyzeCurrentForm() {
  setFormBusy(true);
  const payload = buildPayload();

  try {
    const response = await fetch("/api/session/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    latestAnalysis = data;
    setRing(data.analysis.score, data.analysis.frictionLevel);
    nextStep.textContent = `${data.analysis.explainability.recommendation} Padrão dominante: ${data.analysis.explainability.dominantPattern}.`;
    renderReasons(data.analysis.reasons);
    return data;
  } finally {
    setFormBusy(false);
  }
}

async function loadRpcStatus() {
  rpcHealth.textContent = "Consultando...";
  refreshRpcStatusButton.disabled = true;
  try {
    const response = await fetch("/api/solana/rpc/status");
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Falha ao consultar o status RPC.");
    }

    rpcEndpoint.textContent = data.endpoint;
    rpcHealth.textContent = data.health === "ok" ? "ok" : data.health?.error || "indisponível";
    rpcVersion.textContent = data.version["solana-core"] || "--";
    rpcSlot.textContent = String(data.latestBlockhash.context?.slot ?? "--");
    rpcBlockhash.textContent = shortAddress(data.latestBlockhash.value?.blockhash || "--");
    rpcUpdatedAt.textContent = new Date(data.checkedAt).toLocaleTimeString("pt-BR");

    logRpcOutput(JSON.stringify(data, null, 2));
    return data;
  } finally {
    refreshRpcStatusButton.disabled = false;
  }
}

async function runRpcMethod(event) {
  event.preventDefault();
  const submitButton = rpcForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = "Executando...";

  let parsedParams;
  try {
    parsedParams = JSON.parse(rpcParams.value || "[]");
  } catch (error) {
    logRpcOutput(`Params JSON inválido.\n${error.message}`);
    rpcParams.setAttribute("aria-invalid", "true");
    submitButton.disabled = false;
    submitButton.textContent = "Executar método RPC";
    return;
  }

  if (!Array.isArray(parsedParams)) {
    logRpcOutput('Os parâmetros precisam ser um array JSON, por exemplo [] ou ["11111111111111111111111111111111"].');
    rpcParams.setAttribute("aria-invalid", "true");
    submitButton.disabled = false;
    submitButton.textContent = "Executar método RPC";
    return;
  }

  rpcParams.setAttribute("aria-invalid", "false");
  logRpcOutput("Executando método RPC...");

  try {
    const response = await fetch("/api/solana/rpc", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        method: rpcMethod.value,
        params: parsedParams
      })
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || "Falha ao executar método RPC.");
    }

    logRpcOutput(JSON.stringify(data, null, 2));
  } catch (error) {
    logRpcOutput(`Erro no playground RPC.\n${error.message}`);
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Executar método RPC";
  }
}

async function buildDemoTransaction(publicKeyString) {
  const publicKey = new PublicKey(publicKeyString);
  const latestBlockhash = await connection.getLatestBlockhash("finalized");
  const memoInstruction = new TransactionInstruction({
    keys: [],
    programId: new PublicKey("MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr"),
    data: encoder.encode("NeuroFlow demo: risk-aware signing flow")
  });

  const transaction = new Transaction({
    feePayer: publicKey,
    blockhash: latestBlockhash.blockhash,
    lastValidBlockHeight: latestBlockhash.lastValidBlockHeight
  });

  transaction.add(
    SystemProgram.transfer({
      fromPubkey: publicKey,
      toPubkey: publicKey,
      lamports: 0
    })
  );
  transaction.add(memoInstruction);
  return transaction;
}

async function runProtectedSigning() {
  if (!activeProvider?.publicKey) {
    logWallet("Conecte uma wallet antes de tentar assinar.");
    return;
  }

  const analysis = latestAnalysis || (await analyzeCurrentForm());
  const { frictionLevel, explainability, score } = analysis.analysis;

  if (frictionLevel === "red") {
    startCooldown(explainability.cooldownSeconds || 90);
    logWallet(
      `Assinatura bloqueada pelo NeuroFlow.\nRisk score: ${score}\nMotivo: ${explainability.dominantPattern}\nAção: ${explainability.recommendation}`
    );
    return;
  }

  if (frictionLevel === "amber" && explainability.cooldownSeconds > 0) {
    startCooldown(explainability.cooldownSeconds);
    logWallet(
      `Fricção adaptativa ativada.\nRisk score: ${score}\nAguardando ${explainability.cooldownSeconds}s antes de liberar a assinatura.`
    );

    await new Promise((resolve) => window.setTimeout(resolve, explainability.cooldownSeconds * 1000));
    cooldownBox.hidden = true;
  }

  try {
    const transaction = await buildDemoTransaction(activeProvider.publicKey.toString());
    const signedTransaction = await activeProvider.signTransaction(transaction);
    const signaturePreview = signedTransaction.signature
      ? Array.from(signedTransaction.signature)
          .slice(0, 8)
          .map((byte) => byte.toString(16).padStart(2, "0"))
          .join("")
      : "assinatura recebida";

    logWallet(
      `Transação demo assinada em devnet.\nRisk score final: ${score}\nPadrão: ${explainability.dominantPattern}\nPreview da assinatura: ${signaturePreview}`
    );
  } catch (error) {
    logWallet(`A assinatura não foi concluída.\n${error.message}`);
  }
}

scenarioSelect.addEventListener("change", async (event) => {
  const selected = scenarios.find((scenario) => scenario.id === event.target.value);
  if (!selected) {
    return;
  }

  populateForm(selected);
  await analyzeCurrentForm();
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  await analyzeCurrentForm();
});

connectWalletButton.addEventListener("click", connectWallet);
disconnectWalletButton.addEventListener("click", disconnectWallet);
protectedSignButton.addEventListener("click", runProtectedSigning);
refreshRpcStatusButton.addEventListener("click", () => {
  loadRpcStatus().catch((error) => {
    rpcHealth.textContent = "erro";
    logRpcOutput(`Falha ao consultar RPC.\n${error.message}`);
  });
});
rpcMethod.addEventListener("change", syncRpcPreset);
rpcForm.addEventListener("submit", runRpcMethod);
policyForm.addEventListener("submit", saveIntentPolicy);
intentForm.addEventListener("submit", createIntentSession);
approveIntentButton.addEventListener("click", () => runIntentAction("approve"));
executeIntentButton.addEventListener("click", () => runIntentAction("execute"));
cancelIntentButton.addEventListener("click", () => runIntentAction("cancel"));

activeProvider = detectProvider();
providerName.textContent = activeProviderLabel;
walletCluster.textContent = "devnet";
syncWalletUi(activeProvider);
syncRpcPreset();

loadMetrics().catch(console.error);
loadScenarios().catch(console.error);
loadIntentState().catch((error) => {
  logIntent(`Falha ao carregar intent firewall.\n${error.message}`);
});
loadRpcStatus().catch((error) => {
  rpcHealth.textContent = "erro";
  logRpcOutput(`Falha ao consultar RPC.\n${error.message}`);
});
