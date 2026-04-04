import {
  Connection,
  PublicKey,
  SystemProgram,
  Transaction,
  TransactionInstruction,
  clusterApiUrl
} from "https://esm.sh/@solana/web3.js@1.98.4";

const APP_LANG = window.__volitionI18n?.isEnglish ? "en" : "pt-BR";
const APP_LOCALE = APP_LANG === "en" ? "en-US" : "pt-BR";

const TEXT = {
  "pt-BR": {
    stableOperation: "Operação estável",
    frictionRecommended: "Fricção recomendada",
    temporaryBlock: "Bloqueio temporário",
    connected: "Conectada",
    disconnected: "Desconectada",
    walletConnectedAria: "Wallet conectada",
    walletDisconnectedAria: "Wallet desconectada",
    waitingConnection: "Aguardando conexão",
    providerNotDetected: "Não detectado",
    analyzeButton: "Analisar sessão",
    analyzeBusy: "Analisando sessão...",
    rpcConsulting: "Consultando...",
    rpcButton: "Executar método RPC",
    rpcButtonBusy: "Executando...",
    rpcRunning: "Executando método RPC...",
    unavailable: "indisponível",
    walletAwaitingConnection: "Aguardando conexão da wallet.",
    providerWaiting: "Aguardando conexão",
    walletSignFirst: "Conecte uma wallet antes de tentar assinar.",
    walletNotDetected:
      "Nenhuma wallet Solana detectada. Abra esta página em um navegador com Phantom, Solflare ou Backpack.",
    walletDisconnectedLog: "Wallet desconectada.",
    walletDetectedConnected: "Wallet {provider} detectada e conectada.",
    accountUpdated: "Conta ativa atualizada.\nPublic key: {publicKey}",
    walletConnectedSuccess: "Wallet {provider} conectada com sucesso.\nPublic key: {publicKey}",
    walletConnectFailed: "Falha ao conectar wallet.\n{message}",
    walletDisconnectRejected: "A wallet recusou a desconexão programática.\n{message}",
    readyToAnalyze: "Pronto para analisar",
    awaitingContextualAnalysis:
      "O Volition Protocol aguarda uma análise contextual antes de liberar a confirmação.",
    chooseScenarioToStart:
      "Escolha um cenário no simulador abaixo e depois clique em iniciar fluxo para ver a camada comportamental interceptar a operação.",
    protectedFlowButton: "Iniciar fluxo protegido",
    lowRiskDetected: "Risco baixo detectado. O usuário ainda recebe uma confirmação protegida.",
    interventionNeeded: "Intervenção necessária",
    adaptiveFriction: "Fricção adaptativa",
    stableFlow: "Fluxo estável",
    noSessionYet: "Nenhuma intent session registrada ainda.",
    savePolicyBusy: "Salvando policy...",
    savePolicyError: "Falha ao salvar a policy.",
    savePolicyLogError: "Erro ao salvar policy.\n{message}",
    savePolicyButton: "Salvar Intent Policy",
    creatingIntent: "Criando intent...",
    createIntentError: "Falha ao criar a intent.",
    createIntentLogError: "Erro ao criar intent.\n{message}",
    createIntentButton: "Criar Intent Session",
    loadIntentFirst: "Crie ou carregue uma intent session antes de executar ações.",
    consciousExecutionBlocked:
      "Execução bloqueada pela confirmação consciente.\nMarque que deseja seguir e explique o motivo da ação.",
    updateIntentError: "Falha ao atualizar a intent.",
    processIntentError: "Erro ao processar {action}.\n{message}",
    rpcStatusError: "Falha ao consultar o status RPC.",
    invalidJsonParams: "Params JSON inválido.\n{message}",
    paramsMustBeArray:
      'Os parâmetros precisam ser um array JSON, por exemplo [] ou ["11111111111111111111111111111111"].',
    rpcRunError: "Falha ao executar método RPC.",
    rpcPlaygroundError: "Erro no playground RPC.\n{message}",
    loadIntentFirewallError: "Falha ao carregar intent firewall.\n{message}",
    loadRpcError: "Falha ao consultar RPC.\n{message}"
  },
  en: {
    stableOperation: "Stable operation",
    frictionRecommended: "Friction recommended",
    temporaryBlock: "Temporary block",
    connected: "Connected",
    disconnected: "Disconnected",
    walletConnectedAria: "Wallet connected",
    walletDisconnectedAria: "Wallet disconnected",
    waitingConnection: "Waiting for connection",
    providerNotDetected: "Not detected",
    analyzeButton: "Analyze session",
    analyzeBusy: "Analyzing session...",
    rpcConsulting: "Checking...",
    rpcButton: "Run RPC method",
    rpcButtonBusy: "Running...",
    rpcRunning: "Running RPC method...",
    unavailable: "unavailable",
    walletAwaitingConnection: "Waiting for wallet connection.",
    providerWaiting: "Waiting for connection",
    walletSignFirst: "Connect a wallet before attempting to sign.",
    walletNotDetected:
      "No Solana wallet detected. Open this page in a browser with Phantom, Solflare, or Backpack.",
    walletDisconnectedLog: "Wallet disconnected.",
    walletDetectedConnected: "Wallet {provider} detected and connected.",
    accountUpdated: "Active account updated.\nPublic key: {publicKey}",
    walletConnectedSuccess: "Wallet {provider} connected successfully.\nPublic key: {publicKey}",
    walletConnectFailed: "Failed to connect wallet.\n{message}",
    walletDisconnectRejected: "The wallet rejected programmatic disconnect.\n{message}",
    readyToAnalyze: "Ready to analyze",
    awaitingContextualAnalysis:
      "Volition Protocol is waiting for contextual analysis before releasing confirmation.",
    chooseScenarioToStart:
      "Choose a scenario below and then click start flow to watch the behavioral layer intercept the operation.",
    protectedFlowButton: "Start protected flow",
    lowRiskDetected: "Low risk detected. The user still receives a protected confirmation.",
    interventionNeeded: "Intervention required",
    adaptiveFriction: "Adaptive friction",
    stableFlow: "Stable flow",
    noSessionYet: "No intent session has been recorded yet.",
    savePolicyBusy: "Saving policy...",
    savePolicyError: "Failed to save policy.",
    savePolicyLogError: "Error saving policy.\n{message}",
    savePolicyButton: "Save Intent Policy",
    creatingIntent: "Creating intent...",
    createIntentError: "Failed to create intent.",
    createIntentLogError: "Error creating intent.\n{message}",
    createIntentButton: "Create Intent Session",
    loadIntentFirst: "Create or load an intent session before running actions.",
    consciousExecutionBlocked:
      "Execution blocked by conscious confirmation.\nCheck that you want to proceed and explain the reason for the action.",
    updateIntentError: "Failed to update intent.",
    processIntentError: "Error processing {action}.\n{message}",
    rpcStatusError: "Failed to load RPC status.",
    invalidJsonParams: "Invalid JSON params.\n{message}",
    paramsMustBeArray:
      'Parameters must be a JSON array, for example [] or ["11111111111111111111111111111111"].',
    rpcRunError: "Failed to run RPC method.",
    rpcPlaygroundError: "RPC playground error.\n{message}",
    loadIntentFirewallError: "Failed to load intent firewall.\n{message}",
    loadRpcError: "Failed to query RPC.\n{message}"
  }
};

function t(key, vars = {}) {
  const template = TEXT[APP_LANG][key] || TEXT["pt-BR"][key] || key;
  return template.replace(/\{(\w+)\}/g, (_, token) => String(vars[token] ?? ""));
}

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
const confirmationStatus = document.querySelector("#confirmation-status");
const confirmIntentReason = document.querySelector("#confirm-intent-reason");
const emulatorWalletName = document.querySelector("#emulator-wallet-name");
const emulatorWalletBalance = document.querySelector("#emulator-wallet-balance");
const emulatorScore = document.querySelector("#emulator-score");
const emulatorScoreBar = document.querySelector("#emulator-score-bar");
const emulatorScoreCaption = document.querySelector("#emulator-score-caption");
const emulatorScenarioName = document.querySelector("#emulator-scenario-name");
const emulatorStateCopy = document.querySelector("#emulator-state-copy");
const emulatorSwapCard = document.querySelector("#emulator-swap-card");
const emulatorStatusPill = document.querySelector("#emulator-status-pill");
const emulatorToAmount = document.querySelector("#emulator-to-amount");
const emulatorTokenSelect = document.querySelector("#emulator-token-select");
const emulatorAlertLine = document.querySelector("#emulator-alert-line");
const emulatorActionArea = document.querySelector("#emulator-action-area");
const emulatorOverlay = document.querySelector("#emulator-overlay");
const emulatorPattern = document.querySelector("#emulator-pattern");
const emulatorLog = document.querySelector("#emulator-log");
const emulatorAchievementLive = document.querySelector("#emulator-achievement-live");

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
let activeProviderLabel = t("providerNotDetected");
let latestAnalysis = null;
let cooldownInterval = null;
let latestIntentSession = null;
let emulatorState = "swap";
let emulatorEscrowInterval = null;
let emulatorTimers = [];
let emulatorZenOrder = [];
let providerListenersBound = false;

const scenarioTranslations = {
  "defi-tilt": "DeFi tilt loop",
  "nft-fomo": "NFT mint FOMO",
  "healthy-investor": "Disciplined investor"
};

const reasonLabelTranslations = {
  "Frequencia recente": "Recent frequency",
  "Perda acumulada": "Accumulated loss",
  "Tamanho da aposta": "Bet size",
  "Persistencia sob alerta": "Persistence under alerts"
};

const reasonInsightTranslations = {
  "Padrao de execucao acelerada nas ultimas transacoes.": "Accelerated execution pattern across recent transactions.",
  "Cadencia transacional dentro do esperado.": "Transaction cadence remains within the expected range.",
  "Historico recente sugere tentativa de recuperar perdas.": "Recent history suggests an attempt to recover losses.",
  "Nao ha tilt evidente por aversao a perda.": "No clear tilt driven by loss aversion is visible.",
  "Volume acima do padrao seguro para esta sessao.": "Trade size is above the safe range for this session.",
  "Valor compatível com exposicao moderada.": "Trade size is compatible with moderate exposure.",
  "Usuario ja ignorou cooldowns anteriores.": "The user has already ignored previous cooldowns.",
  "Usuario ainda responde bem a alertas preventivos.": "The user still responds well to preventive alerts."
};

const recommendationTranslations = {
  "Liberar operacao normalmente.": "Release the operation normally.",
  "Bloquear momentaneamente e exigir pausa guiada com reconfirmacao de intencao.":
    "Temporarily block the operation and require a guided pause with intent reconfirmation.",
  "Inserir friccao adaptativa com pausa curta e resumo do risco.":
    "Insert adaptive friction with a short pause and a risk summary."
};

const patternTranslations = {
  "Loss chasing": "Loss chasing",
  "FOMO com escalada de risco": "FOMO with escalating risk",
  "Operacao coerente com plano declarado": "Operation consistent with the declared plan"
};

const enforcementReasonTranslations = {
  "Ultrapassa o limite maximo configurado na policy.": "Exceeds the maximum limit configured in the policy.",
  "Protocolo fora da whitelist da policy.": "Protocol is outside the policy whitelist.",
  "Limite diario de intents ja consumido.": "Daily intent limit has already been consumed.",
  "Risk engine pediu cooldown obrigatorio.": "The risk engine requested a mandatory cooldown.",
  "A policy exige aprovacao do guardian antes da execucao.": "The policy requires guardian approval before execution.",
  "A policy exige delay minimo antes da execucao.": "The policy requires a minimum delay before execution."
};

const rpcPresetParams = {
  getHealth: [],
  getVersion: [],
  getLatestBlockhash: [{ commitment: "confirmed" }],
  getBalance: ["11111111111111111111111111111111", { commitment: "confirmed" }]
};

function translateScenarioLabel(scenario) {
  if (APP_LANG !== "en") {
    return scenario.label;
  }

  return scenarioTranslations[scenario.id] || scenario.label;
}

function translateReason(reason) {
  if (APP_LANG !== "en") {
    return reason;
  }

  return {
    ...reason,
    label: reasonLabelTranslations[reason.label] || reason.label,
    insight: reasonInsightTranslations[reason.insight] || reason.insight
  };
}

function translateRecommendation(text) {
  return APP_LANG === "en" ? recommendationTranslations[text] || text : text;
}

function translatePattern(text) {
  return APP_LANG === "en" ? patternTranslations[text] || text : text;
}

function translateEnforcementReasons(reasons = []) {
  if (APP_LANG !== "en") {
    return reasons;
  }

  return reasons.map((reason) => enforcementReasonTranslations[reason] || reason);
}

const connection = new Connection(clusterApiUrl("devnet"), "confirmed");
const encoder = new TextEncoder();

function setRing(score, level) {
  let color = "#8b4dff";
  let label = t("stableOperation");

  if (level === "amber") {
    color = "#ffb13d";
    label = t("frictionRecommended");
  }

  if (level === "red") {
    color = "#ff6262";
    label = t("temporaryBlock");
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
    const translatedReason = translateReason(reason);
    const item = document.createElement("article");
    item.className = "reason-item";
    item.innerHTML = `
      <strong>${translatedReason.label} · ${Math.round(translatedReason.score)} pts</strong>
      <p>${translatedReason.insight}</p>
    `;
    reasonList.appendChild(item);
  });
}

function setWalletStatus(connected) {
  walletStatusChip.textContent = connected ? t("connected") : t("disconnected");
  walletStatusChip.style.color = connected ? "#14f1a7" : "#eff5ff";
  walletStatusChip.setAttribute("aria-label", connected ? t("walletConnectedAria") : t("walletDisconnectedAria"));
}

function shortAddress(address) {
  if (!address || address.length < 10) {
    return address || t("waitingConnection");
  }

  return `${address.slice(0, 4)}...${address.slice(-4)}`;
}

function logWallet(message) {
  walletLog.textContent = `${new Date().toLocaleTimeString(APP_LOCALE)}\n${message}`;
}

function logRpcOutput(content) {
  rpcOutput.textContent = content;
}

function logIntent(content) {
  intentLog.textContent = content;
}

function logEmulator(content) {
  emulatorLog.textContent = content;
}

function clearEmulatorTimers() {
  emulatorTimers.forEach((timer) => window.clearTimeout(timer));
  emulatorTimers = [];
  window.clearInterval(emulatorEscrowInterval);
  emulatorEscrowInterval = null;
}

function scheduleEmulator(callback, delay) {
  const timer = window.setTimeout(callback, delay);
  emulatorTimers.push(timer);
  return timer;
}

function renderEmulatorActionArea(markup) {
  emulatorActionArea.innerHTML = markup;
}

function renderEmulatorOverlay(markup = "") {
  if (!markup) {
    emulatorOverlay.hidden = true;
    emulatorOverlay.innerHTML = "";
    return;
  }

  emulatorOverlay.hidden = false;
  emulatorOverlay.innerHTML = `<div class="emulator-overlay-card">${markup}</div>`;
}

function setEmulatorCardState({ frozen = false, alert = false } = {}) {
  emulatorSwapCard.classList.toggle("is-frozen", frozen);
  emulatorSwapCard.classList.toggle("is-alert", alert);
}

function updateEmulatorScore(score) {
  emulatorScore.textContent = String(score);
  emulatorScoreBar.style.width = `${Math.max(10, Math.min(100, score / 10))}%`;
}

function getEmulatorHealthScore(analysisScore) {
  return Math.max(260, Math.min(940, 920 - analysisScore * 5));
}

function getTokenProjection(token) {
  if (token === "WIF") {
    return "~5.8K";
  }

  if (token === "JUP") {
    return "~7.4K";
  }

  return "~42.5M";
}

function resetEmulatorFlow() {
  clearEmulatorTimers();
  emulatorState = "swap";
  emulatorZenOrder = [];
  setEmulatorCardState({ frozen: false, alert: false });
  renderEmulatorOverlay();
  emulatorStatusPill.textContent = t("readyToAnalyze");
  emulatorStatusPill.style.borderColor = "rgba(139, 77, 255, 0.3)";
  emulatorStatusPill.style.background = "rgba(139, 77, 255, 0.12)";
  emulatorStatusPill.style.color = "#efe5ff";
  emulatorAlertLine.className = "emulator-alert-line";
  emulatorAlertLine.textContent = t("awaitingContextualAnalysis");
  emulatorStateCopy.textContent = t("chooseScenarioToStart");
  renderEmulatorActionArea(
    `<button class="primary-button full-width" id="emulator-start" type="button">${t("protectedFlowButton")}</button>`
  );
}

function syncEmulatorVisuals(analysis) {
  if (!analysis?.analysis) {
    return;
  }

  const scenarioLabel =
    scenarioSelect.options[scenarioSelect.selectedIndex]?.textContent ||
    (APP_LANG === "en" ? "Protected swap flow on Solana" : "Fluxo protegido de swap em Solana");
  const token = emulatorTokenSelect.value || "BONK";
  const healthScore = getEmulatorHealthScore(analysis.analysis.score);
  const friction = analysis.analysis.frictionLevel;
  const explainability = analysis.analysis.explainability;
  const amount = Number(document.querySelector("#amountSol").value || 1000);

  emulatorScenarioName.textContent = scenarioLabel;
  emulatorPattern.textContent = translatePattern(explainability.dominantPattern);
  emulatorToAmount.textContent = getTokenProjection(token);
  emulatorScoreCaption.textContent =
    friction === "red"
      ? (APP_LANG === "en"
        ? "Highly reactive session. Volition Protocol prioritizes capital preservation."
        : "Sessão altamente reativa. A prioridade do Volition Protocol é preservar capital.")
      : friction === "amber"
        ? (APP_LANG === "en"
          ? "Session under attention. The operation requires conscious friction before execution."
          : "Sessão sob atenção. A operação exige fricção consciente antes da execução.")
        : (APP_LANG === "en"
          ? "Stable session. The policy allows protected execution with low friction."
          : "Sessão estável. A política permite uma execução protegida com baixa fricção.");

  updateEmulatorScore(healthScore);

  if (activeProvider?.publicKey) {
    emulatorWalletName.textContent = shortAddress(activeProvider.publicKey.toString());
    emulatorWalletBalance.textContent =
      APP_LANG === "en"
        ? `Protected balance: ${amount.toLocaleString(APP_LOCALE)} SOL under monitoring`
        : `Saldo protegido: ${amount.toLocaleString(APP_LOCALE)} SOL em monitoramento`;
  } else {
    emulatorWalletName.textContent = "Sarah.sol";
    emulatorWalletBalance.textContent =
      APP_LANG === "en"
        ? `Protected balance: ${amount.toLocaleString(APP_LOCALE)} SOL under monitoring`
        : `Saldo protegido: ${amount.toLocaleString(APP_LOCALE)} SOL em monitoramento`;
  }

  if (friction === "red") {
    emulatorStatusPill.textContent = t("interventionNeeded");
    emulatorStatusPill.style.borderColor = "rgba(255, 98, 98, 0.35)";
    emulatorStatusPill.style.background = "rgba(255, 98, 98, 0.14)";
    emulatorStatusPill.style.color = "#ffd1d1";
    emulatorAlertLine.className = "emulator-alert-line is-danger";
    emulatorAlertLine.textContent = `${APP_LANG === "en" ? "Alert" : "Alerta"}: ${translateRecommendation(
      explainability.recommendation
    )}`;
  } else if (friction === "amber") {
    emulatorStatusPill.textContent = t("adaptiveFriction");
    emulatorStatusPill.style.borderColor = "rgba(255, 177, 61, 0.35)";
    emulatorStatusPill.style.background = "rgba(255, 177, 61, 0.12)";
    emulatorStatusPill.style.color = "#ffe4b5";
    emulatorAlertLine.className = "emulator-alert-line";
    emulatorAlertLine.textContent = `${APP_LANG === "en" ? "Attention" : "Atenção"}: ${translateRecommendation(
      explainability.recommendation
    )}`;
  } else {
    emulatorStatusPill.textContent = t("stableFlow");
    emulatorStatusPill.style.borderColor = "rgba(20, 241, 167, 0.35)";
    emulatorStatusPill.style.background = "rgba(20, 241, 167, 0.12)";
    emulatorStatusPill.style.color = "#c5ffeb";
    emulatorAlertLine.className = "emulator-alert-line is-success";
    emulatorAlertLine.textContent = t("lowRiskDetected");
  }

  logEmulator(
    `${t("scenario")}: ${scenarioLabel}\n` +
      `${t("riskScore")}: ${analysis.analysis.score}\n` +
      `${t("estimatedCognitiveScore")}: ${healthScore}\n` +
      `${t("dominantPattern")}: ${translatePattern(explainability.dominantPattern)}\n` +
      `${t("recommendedAction")}: ${translateRecommendation(explainability.recommendation)}`
  );
}

function enterEmulatorDecision() {
  emulatorState = "decision";
  setEmulatorCardState({ frozen: false, alert: false });
  renderEmulatorOverlay();
  emulatorStateCopy.textContent =
    APP_LANG === "en"
      ? "Volition Protocol completed the validation step and now returns control to the user with context and responsibility."
      : "O Volition Protocol completou a etapa de validação e agora devolve o controlo ao utilizador com contexto e responsabilidade.";
  renderEmulatorActionArea(`
    <div class="emulator-decision-row">
      <button class="primary-button" id="emulator-confirm" type="button">${APP_LANG === "en" ? "Confirm consciously" : "Confirmar conscientemente"}</button>
      <button class="secondary-button" id="emulator-cancel" type="button">${APP_LANG === "en" ? "Cancel and preserve capital" : "Cancelar e preservar capital"}</button>
    </div>
  `);
}

function completeEmulatorFlow(kind) {
  clearEmulatorTimers();
  emulatorState = kind === "confirm" ? "reward-confirm" : "reward-cancel";
  const positive = kind === "confirm";
  const currentScore = Number(emulatorScore.textContent || "700");
  const nextScore = Math.min(990, currentScore + (positive ? 24 : 36));

  updateEmulatorScore(nextScore);
  emulatorAchievementLive.classList.add("is-live");
  emulatorAchievementLive.textContent =
    positive
      ? (APP_LANG === "en" ? "Conscious execution validated" : "Execução consciente validada")
      : (APP_LANG === "en" ? "Capital preserved" : "Capital preservado");

  renderEmulatorOverlay(
    positive
      ? APP_LANG === "en"
        ? "<strong>Execution released</strong><p>The operation advanced only after the cognitive checkpoint and user validation.</p>"
        : "<strong>Execução liberada</strong><p>A operação só avançou depois do checkpoint cognitivo e da validação do utilizador.</p>"
      : APP_LANG === "en"
        ? "<strong>Capital preserved</strong><p>The session was canceled before final settlement, reducing churn and protecting the user.</p>"
        : "<strong>Capital preservado</strong><p>A sessão foi cancelada antes da liquidação final, reduzindo churn e protegendo o utilizador.</p>"
  );

  emulatorAlertLine.className = positive ? "emulator-alert-line is-success" : "emulator-alert-line";
  emulatorAlertLine.textContent = positive
    ? APP_LANG === "en"
      ? "Transaction approved with context, explanation, and reconfirmed intent."
      : "Transação aprovada com contexto, explicação e intenção reconfirmada."
    : APP_LANG === "en"
      ? "Session interrupted before final execution. The protocol prioritized longevity over impulse."
      : "Sessão interrompida antes da execução final. O protocolo priorizou longevidade sobre impulso.";
  emulatorStateCopy.textContent = positive
    ? APP_LANG === "en"
      ? "This is where Volition turns speed into discipline: the order only moves forward when there is clarity."
      : "Este é o ponto em que o Volition transforma velocidade em disciplina: a ordem só segue quando há clareza."
    : APP_LANG === "en"
      ? "This is where Volition reduces churn: the user makes fewer mistakes, preserves capital, and stays on the platform."
      : "Este é o ponto em que o Volition reduz churn: o utilizador erra menos, preserva capital e continua na plataforma.";

  logEmulator(
    `${positive ? (APP_LANG === "en" ? "Execution completed" : "Execução concluída") : APP_LANG === "en" ? "Execution canceled" : "Execução cancelada"}\n` +
      `${APP_LANG === "en" ? "New cognitive score" : "Novo score cognitivo"}: ${nextScore}\n` +
      `${APP_LANG === "en" ? "Result" : "Resultado"}: ${emulatorAlertLine.textContent}`
  );

  renderEmulatorActionArea(
    `<button class="primary-button full-width" id="emulator-reset" type="button">${APP_LANG === "en" ? "Run another simulation" : "Rodar nova simulação"}</button>`
  );
}

function handleEmulatorZenClick(color) {
  if (emulatorState !== "zen") {
    return;
  }

  const expected = ["green", "purple", "red"];
  emulatorZenOrder.push(color);
  document.querySelectorAll(".emulator-zen-btn").forEach((button) => {
    if (button.dataset.color === color) {
      button.disabled = true;
    }
  });

  const sequence = emulatorZenOrder.map((item) =>
    item === "green"
      ? APP_LANG === "en"
        ? "Green"
        : "Verde"
      : item === "purple"
        ? APP_LANG === "en"
          ? "Purple"
          : "Roxo"
        : APP_LANG === "en"
          ? "Red"
          : "Vermelho"
  );
  const sequenceLabel = emulatorOverlay.querySelector(".emulator-sequence");
  if (sequenceLabel) {
    sequenceLabel.textContent = `${APP_LANG === "en" ? "Current sequence" : "Sequência atual"}: ${sequence.join(" → ")}`;
  }

  const position = emulatorZenOrder.length - 1;
  if (expected[position] !== color) {
    emulatorZenOrder = [];
    document.querySelectorAll(".emulator-zen-btn").forEach((button) => {
      button.disabled = false;
    });
    if (sequenceLabel) {
      sequenceLabel.textContent =
        APP_LANG === "en"
          ? "Sequence reset. The correct order is Green → Purple → Red."
          : "Sequência reiniciada. A ordem correta é Verde → Roxo → Vermelho.";
    }
    return;
  }

  if (emulatorZenOrder.length === expected.length) {
    renderEmulatorOverlay(
      APP_LANG === "en"
        ? "<strong>Focus validated</strong><p>The user completed the attention micro-challenge and can make the final decision more calmly.</p>"
        : "<strong>Foco validado</strong><p>O utilizador completou o micro-desafio de atenção e pode tomar a decisão final com mais calma.</p>"
    );
    scheduleEmulator(() => {
      enterEmulatorDecision();
    }, 900);
  }
}

function enterEmulatorZen() {
  emulatorState = "zen";
  emulatorZenOrder = [];
  emulatorStateCopy.textContent =
    APP_LANG === "en"
      ? "The operation entered cognitive validation mode. The user needs to recover focus before deciding."
      : "A operação entrou em modo de validação cognitiva. O utilizador precisa recuperar foco antes de decidir.";
  renderEmulatorOverlay(`
    <strong>${APP_LANG === "en" ? "Breathe." : "Respire."}</strong>
    <p>${APP_LANG === "en" ? "To continue, complete the attention sequence: Green → Purple → Red." : "Para prosseguir, complete a sequência de atenção: Verde → Roxo → Vermelho."}</p>
    <div class="emulator-zen-row">
      <button class="emulator-zen-btn green" type="button" data-color="green" aria-label="${APP_LANG === "en" ? "Green" : "Verde"}"></button>
      <button class="emulator-zen-btn purple" type="button" data-color="purple" aria-label="${APP_LANG === "en" ? "Purple" : "Roxo"}"></button>
      <button class="emulator-zen-btn red" type="button" data-color="red" aria-label="${APP_LANG === "en" ? "Red" : "Vermelho"}"></button>
    </div>
    <div class="emulator-sequence">${APP_LANG === "en" ? "Current sequence: waiting." : "Sequência atual: aguardando."}</div>
  `);
}

function enterEmulatorEscrow(seconds) {
  emulatorState = "escrow";
  setEmulatorCardState({ frozen: true, alert: true });
  emulatorStateCopy.textContent =
    APP_LANG === "en"
      ? "The order left the impulsive interface and was placed in an intermediate Intent Session until the cooldown expires."
      : "A ordem saiu da interface impulsiva e foi colocada numa Intent Session intermediária até o cooldown expirar.";

  let remaining = Math.max(5, Math.min(30, seconds || 15));
  renderEmulatorOverlay(`
    <strong>Smart Escrow</strong>
    <p>${APP_LANG === "en" ? "Capital remains safe on Solana while the cognitive cooldown takes place." : "O capital permanece seguro na Solana enquanto o cooldown cognitivo acontece."}</p>
    <div class="emulator-timer" id="emulator-timer">00:${String(remaining).padStart(2, "0")}</div>
  `);

  emulatorEscrowInterval = window.setInterval(() => {
    remaining -= 1;
    const timer = document.querySelector("#emulator-timer");
    if (timer) {
      timer.textContent = `00:${String(Math.max(remaining, 0)).padStart(2, "0")}`;
    }

    if (remaining <= 0) {
      window.clearInterval(emulatorEscrowInterval);
      emulatorEscrowInterval = null;
      setEmulatorCardState({ frozen: false, alert: false });
      enterEmulatorZen();
    }
  }, 1000);
}

async function startEmulatorFlow() {
  clearEmulatorTimers();
  const analysis = latestAnalysis || (await analyzeCurrentForm());
  const friction = analysis.analysis.frictionLevel;
  const explainability = analysis.analysis.explainability;

  emulatorState = "interceptor";
  setEmulatorCardState({ frozen: false, alert: false });
  emulatorStateCopy.textContent =
    APP_LANG === "en"
      ? "The emulator is now in the interception stage, where Volition Protocol reads context and identifies risk patterns."
      : "O emulador agora está no estágio de interceptação, em que o Volition Protocol lê contexto e identifica padrões de risco.";
  emulatorStatusPill.textContent = APP_LANG === "en" ? "Analyzing session" : "Analisando sessão";
  emulatorStatusPill.style.borderColor = "rgba(139, 77, 255, 0.35)";
  emulatorStatusPill.style.background = "rgba(139, 77, 255, 0.16)";
  emulatorStatusPill.style.color = "#f2e8ff";
  emulatorAlertLine.className = "emulator-alert-line";
  emulatorAlertLine.textContent =
    APP_LANG === "en"
      ? "Analyzing behavioral metadata and transactional context..."
      : "Analisando metadados comportamentais e contexto transacional...";
  renderEmulatorActionArea(
    `<button class="primary-button full-width" type="button" disabled>${APP_LANG === "en" ? "Analyzing session..." : "Analisando sessão..."}</button>`
  );

  logEmulator(
    `${APP_LANG === "en" ? "Interceptor active" : "Interceptor ativo"}\n` +
      `${APP_LANG === "en" ? "Estimated latency" : "Latência estimada"}: <400ms ${APP_LANG === "en" ? "on Solana" : "na Solana"}\n` +
      `${APP_LANG === "en" ? "Detected pattern" : "Padrão detectado"}: ${translatePattern(explainability.dominantPattern)}\n` +
      `${APP_LANG === "en" ? "Recommendation" : "Recomendação"}: ${translateRecommendation(explainability.recommendation)}`
  );

  scheduleEmulator(() => {
    if (friction === "green") {
      emulatorStatusPill.textContent = APP_LANG === "en" ? "Stable session" : "Sessão estável";
      emulatorStatusPill.style.borderColor = "rgba(20, 241, 167, 0.35)";
      emulatorStatusPill.style.background = "rgba(20, 241, 167, 0.12)";
      emulatorStatusPill.style.color = "#c5ffeb";
      emulatorAlertLine.className = "emulator-alert-line is-success";
      emulatorAlertLine.textContent =
        APP_LANG === "en"
          ? "Low risk detected. The user may proceed with a protected confirmation."
          : "Risco baixo detectado. O usuário pode seguir com uma confirmação protegida.";
      enterEmulatorDecision();
      return;
    }

    setEmulatorCardState({ frozen: false, alert: true });
    emulatorStatusPill.textContent =
      friction === "red"
        ? APP_LANG === "en"
          ? "Critical alert"
          : "Alerta crítico"
        : APP_LANG === "en"
          ? "Friction activated"
          : "Fricção ativada";
    emulatorStatusPill.style.borderColor =
      friction === "red" ? "rgba(255, 98, 98, 0.35)" : "rgba(255, 177, 61, 0.35)";
    emulatorStatusPill.style.background =
      friction === "red" ? "rgba(255, 98, 98, 0.14)" : "rgba(255, 177, 61, 0.12)";
    emulatorStatusPill.style.color = friction === "red" ? "#ffd1d1" : "#ffe4b5";
    emulatorAlertLine.className = "emulator-alert-line is-danger";
    emulatorAlertLine.textContent = translateRecommendation(explainability.recommendation);

    scheduleEmulator(() => {
      enterEmulatorEscrow(explainability.cooldownSeconds || 15);
    }, 1200);
  }, 1300);
}

function getIntentConfirmationSelection() {
  return document.querySelector('input[name="confirm-intent"]:checked')?.value || "no";
}

function updateConfirmationStatus() {
  const selection = getIntentConfirmationSelection();
  const reason = confirmIntentReason.value.trim();

  if (selection !== "yes") {
    confirmationStatus.textContent =
      APP_LANG === "en"
        ? "Execution will remain blocked until the user consciously confirms the action."
        : "A execução ficará bloqueada até o usuário confirmar conscientemente a ação.";
    confirmationStatus.style.borderColor = "rgba(255, 177, 61, 0.28)";
    confirmationStatus.style.background = "rgba(255, 177, 61, 0.08)";
    confirmationStatus.style.color = "#ffe6b7";
    return false;
  }

  if (reason.length < 12) {
    confirmationStatus.textContent =
      APP_LANG === "en"
        ? "Confirmation is selected, but the user still needs to explain why this action makes sense now."
        : "Confirmação marcada, mas ainda falta explicar por que esta ação faz sentido agora.";
    confirmationStatus.style.borderColor = "rgba(255, 177, 61, 0.28)";
    confirmationStatus.style.background = "rgba(255, 177, 61, 0.08)";
    confirmationStatus.style.color = "#ffe6b7";
    return false;
  }

  confirmationStatus.textContent =
    APP_LANG === "en"
      ? "Conscious confirmation complete. The intent can now proceed to execution, if the policy allows it."
      : "Confirmação consciente concluída. A intent já pode seguir para execução, se a policy permitir.";
  confirmationStatus.style.borderColor = "rgba(198, 255, 99, 0.24)";
  confirmationStatus.style.background = "rgba(198, 255, 99, 0.08)";
  confirmationStatus.style.color = "#eaffbd";
  return true;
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
      body:
        APP_LANG === "en"
          ? "The wallet configures guardian, limits, and whitelist rules in a deterministic policy account."
          : "A wallet configura guardian, limites e whitelist em uma conta determinística da policy."
    },
    {
      title: "2. create_intent",
      body:
        APP_LANG === "en"
          ? "Each sensitive transaction becomes an intent session separate from final execution."
          : "Cada transação sensível vira uma intent session separada da execução final."
    },
    {
      title: "3. approve_or_wait",
      body: session?.requiresGuardian
        ? APP_LANG === "en"
          ? "The session requires guardian approval and may respect a cooldown before execution."
          : "A sessão exige aprovação do guardian e pode respeitar um cooldown antes da execução."
        : APP_LANG === "en"
          ? "The policy does not require a guardian for this session, so it can progress toward readiness."
          : "A policy não exige guardian para esta sessão, então ela pode seguir para readiness."
    },
    {
      title: "4. confirm_intent",
      body:
        APP_LANG === "en"
          ? "Before final execution, the user consciously reconfirms whether they really want to proceed."
          : "Antes da execução final, o usuário reconfirma conscientemente se quer mesmo seguir com a ação."
    },
    {
      title: "5. execute_intent",
      body:
        session?.status === "executed"
          ? APP_LANG === "en"
            ? "The intent was executed after meeting the policy conditions."
            : "A intent foi executada depois de cumprir as condições da policy."
          : APP_LANG === "en"
            ? "Execution would only be released once the session met the policy conditions."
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

  if (window.backpack?.isBackpack && typeof window.backpack.connect === "function") {
    activeProviderLabel = "Backpack";
    return window.backpack;
  }

  if (window.solana?.isBackpack) {
    activeProviderLabel = "Backpack";
    return window.solana;
  }

  if (window.solflare?.isSolflare && typeof window.solflare.connect === "function") {
    activeProviderLabel = "Solflare";
    return window.solflare;
  }

  if (window.solana?.isPhantom) {
    activeProviderLabel = "Phantom";
    return window.solana;
  }

  activeProviderLabel = t("providerNotDetected");
  return null;
}

function refreshProviderState() {
  const provider = detectProvider();

  if (!provider) {
    activeProvider = null;
    providerListenersBound = false;
    syncWalletUi(null);
    return null;
  }

  activeProvider = provider;
  syncWalletUi(provider);
  bindProviderListeners(provider);
  return provider;
}

function bindProviderListeners(provider) {
  if (!provider || providerListenersBound || typeof provider.on !== "function") {
    return;
  }

  provider.on("connect", () => {
    refreshProviderState();
    logWallet(t("walletDetectedConnected", { provider: activeProviderLabel }));
  });

  provider.on("disconnect", () => {
    activeProvider = null;
    providerListenersBound = false;
    syncWalletUi(null);
    logWallet(t("walletDisconnectedLog"));
  });

  provider.on("accountChanged", (publicKey) => {
    refreshProviderState();
    if (publicKey) {
      logWallet(t("accountUpdated", { publicKey: publicKey.toString() }));
    }
  });

  providerListenersBound = true;
}

async function attemptTrustedReconnect() {
  const provider = refreshProviderState();
  if (!provider || typeof provider.connect !== "function") {
    return;
  }

  try {
    const response = await provider.connect({ onlyIfTrusted: true });
    if (response?.publicKey || provider.publicKey) {
      refreshProviderState();
    }
  } catch (error) {
    // Silent by design. This only restores previously approved sessions.
  }
}

function syncWalletUi(provider) {
  if (!provider?.publicKey) {
    setWalletStatus(false);
    providerName.textContent = activeProviderLabel;
    walletAddress.textContent = t("providerWaiting");
    emulatorWalletName.textContent = "Sarah.sol";
    document.getElementById("wallet").setAttribute("aria-invalid", "false");
    return;
  }

  const publicKey = provider.publicKey.toString();
  setWalletStatus(true);
  providerName.textContent = activeProviderLabel;
  walletAddress.textContent = shortAddress(publicKey);
  emulatorWalletName.textContent = shortAddress(publicKey);
  document.getElementById("wallet").value = publicKey;
  document.getElementById("wallet").setAttribute("aria-invalid", "false");
}

async function connectWallet() {
  activeProvider = refreshProviderState();

  if (!activeProvider) {
    await new Promise((resolve) => window.setTimeout(resolve, 600));
    activeProvider = refreshProviderState();
  }

  if (!activeProvider) {
    logWallet(t("walletNotDetected"));
    return;
  }

  try {
    const response = await activeProvider.connect();
    refreshProviderState();
    logWallet(
      t("walletConnectedSuccess", {
        provider: activeProviderLabel,
        publicKey: (response.publicKey || activeProvider.publicKey).toString()
      })
    );
  } catch (error) {
    logWallet(t("walletConnectFailed", { message: error.message }));
  }
}

async function disconnectWallet() {
  if (!activeProvider) {
    activeProvider = refreshProviderState();
  }

  try {
    if (activeProvider?.disconnect) {
      await activeProvider.disconnect();
    }
  } catch (error) {
    logWallet(t("walletDisconnectRejected", { message: error.message }));
  }

  activeProvider = null;
  syncWalletUi(null);
  logWallet(t("walletDisconnectedLog"));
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
    .map((scenario) => `<option value="${scenario.id}">${translateScenarioLabel(scenario)}</option>`)
    .join("");

  const initial = scenarios[0];
  if (initial) {
    populateForm(initial);
    resetEmulatorFlow();
    await analyzeCurrentForm();
  }
}

function renderIntentTimeline(sessions) {
  intentTimeline.innerHTML = "";

  if (!sessions.length) {
    intentTimeline.innerHTML = `<p class="assistive-copy">${t("noSessionYet")}</p>`;
    return;
  }

  sessions.forEach((session) => {
    const reasons = translateEnforcementReasons(session.enforcementReasons || []);
    const item = document.createElement("article");
    item.className = "intent-item";
    item.innerHTML = `
      <span class="status-chip status-${session.status}">${session.status}</span>
      <strong>${session.protocol} · ${session.transactionType} · ${session.amountSol} SOL</strong>
      <div class="intent-meta">
        ${APP_LANG === "en" ? "Wallet" : "Wallet"}: ${session.wallet}<br />
        ${APP_LANG === "en" ? "Session" : "Session"}: ${session.address}<br />
        ${APP_LANG === "en" ? "Guardian" : "Guardian"}: ${session.requiresGuardian ? (session.guardianApproved ? (APP_LANG === "en" ? "approved" : "aprovado") : APP_LANG === "en" ? "pending" : "pendente") : APP_LANG === "en" ? "not required" : "não exigido"}<br />
        ${APP_LANG === "en" ? "Cooldown" : "Cooldown"}: ${session.cooldownEndsAt || (APP_LANG === "en" ? "not applicable" : "não aplicável")}<br />
        ${APP_LANG === "en" ? "Reasons" : "Motivos"}: ${reasons.join(" | ") || (APP_LANG === "en" ? "execution allowed" : "execução liberada")}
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
  intentNarrative.textContent =
    APP_LANG === "en"
      ? "Volition Protocol adds a behavioral-intelligence layer that protects capital on Solana through per-wallet policy, cooldown, guardian approval, explainable neuroeducation, and conditional execution before final settlement."
      : `${data.narrative} A plataforma adiciona neuroeducação explicável e reconfirmação consciente antes da operação final.`;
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
  submitButton.textContent = t("savePolicyBusy");

  try {
    const response = await fetch("/api/intent/policy", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildPolicyPayload())
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || t("savePolicyError"));
    }

    document.querySelector("#intent-wallet").value = data.policy.wallet;
    logIntent(JSON.stringify(data.policy, null, 2));
    await loadIntentState();
  } catch (error) {
    logIntent(t("savePolicyLogError", { message: error.message }));
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = t("savePolicyButton");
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
  submitButton.textContent = t("creatingIntent");

  try {
    const response = await fetch("/api/intent/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildIntentPayload())
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || t("createIntentError"));
    }

    latestIntentSession = data.session;
    logIntent(JSON.stringify(data.session, null, 2));
    await loadIntentState();
  } catch (error) {
    logIntent(t("createIntentLogError", { message: error.message }));
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = t("createIntentButton");
  }
}

async function runIntentAction(action) {
  if (!latestIntentSession?.address) {
    logIntent(t("loadIntentFirst"));
    return;
  }

  if (action === "execute" && !updateConfirmationStatus()) {
    logIntent(t("consciousExecutionBlocked"));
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
      throw new Error(data.error || t("updateIntentError"));
    }

    latestIntentSession = data.session;
    logIntent(JSON.stringify(data.session, null, 2));
    await loadIntentState();
  } catch (error) {
    logIntent(t("processIntentError", { action, message: error.message }));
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
  submitButton.textContent = isBusy ? t("analyzeBusy") : t("analyzeButton");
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
    nextStep.textContent = `${translateRecommendation(data.analysis.explainability.recommendation)} ${
      APP_LANG === "en" ? "Dominant pattern" : "Padrão dominante"
    }: ${translatePattern(data.analysis.explainability.dominantPattern)}.`;
    renderReasons(data.analysis.reasons);
    syncEmulatorVisuals(data);
    return data;
  } finally {
    setFormBusy(false);
  }
}

async function loadRpcStatus() {
  rpcHealth.textContent = t("rpcConsulting");
  refreshRpcStatusButton.disabled = true;
  try {
    const response = await fetch("/api/solana/rpc/status");
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || t("rpcStatusError"));
    }

    rpcEndpoint.textContent = data.endpoint;
    rpcHealth.textContent = data.health === "ok" ? "ok" : data.health?.error || t("unavailable");
    rpcVersion.textContent = data.version["solana-core"] || "--";
    rpcSlot.textContent = String(data.latestBlockhash.context?.slot ?? "--");
    rpcBlockhash.textContent = shortAddress(data.latestBlockhash.value?.blockhash || "--");
    rpcUpdatedAt.textContent = new Date(data.checkedAt).toLocaleTimeString(APP_LOCALE);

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
  submitButton.textContent = t("rpcButtonBusy");

  let parsedParams;
  try {
    parsedParams = JSON.parse(rpcParams.value || "[]");
  } catch (error) {
    logRpcOutput(t("invalidJsonParams", { message: error.message }));
    rpcParams.setAttribute("aria-invalid", "true");
    submitButton.disabled = false;
    submitButton.textContent = t("rpcButton");
    return;
  }

  if (!Array.isArray(parsedParams)) {
    logRpcOutput(t("paramsMustBeArray"));
    rpcParams.setAttribute("aria-invalid", "true");
    submitButton.disabled = false;
    submitButton.textContent = t("rpcButton");
    return;
  }

  rpcParams.setAttribute("aria-invalid", "false");
  logRpcOutput(t("rpcRunning"));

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
      throw new Error(data.error || t("rpcRunError"));
    }

    logRpcOutput(JSON.stringify(data, null, 2));
  } catch (error) {
    logRpcOutput(t("rpcPlaygroundError", { message: error.message }));
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = t("rpcButton");
  }
}

async function buildDemoTransaction(publicKeyString) {
  const publicKey = new PublicKey(publicKeyString);
  const latestBlockhash = await connection.getLatestBlockhash("finalized");
  const memoInstruction = new TransactionInstruction({
    keys: [],
    programId: new PublicKey("MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr"),
    data: encoder.encode("Volition Protocol demo: protected signing flow")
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
    logWallet(t("walletSignFirst"));
    return;
  }

  const analysis = latestAnalysis || (await analyzeCurrentForm());
  const { frictionLevel, explainability, score } = analysis.analysis;

  if (frictionLevel === "red") {
    startCooldown(explainability.cooldownSeconds || 90);
    logWallet(
      APP_LANG === "en"
        ? `Signature blocked by Volition Protocol.\nRisk score: ${score}\nReason: ${translatePattern(
            explainability.dominantPattern
          )}\nAction: ${translateRecommendation(explainability.recommendation)}`
        : `Assinatura bloqueada pelo Volition Protocol.\nRisk score: ${score}\nMotivo: ${explainability.dominantPattern}\nAção: ${explainability.recommendation}`
    );
    return;
  }

  if (frictionLevel === "amber" && explainability.cooldownSeconds > 0) {
    startCooldown(explainability.cooldownSeconds);
    logWallet(
      APP_LANG === "en"
        ? `Adaptive friction activated.\nRisk score: ${score}\nWaiting ${explainability.cooldownSeconds}s before releasing signing.`
        : `Fricção adaptativa ativada.\nRisk score: ${score}\nAguardando ${explainability.cooldownSeconds}s antes de liberar a assinatura.`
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
      : APP_LANG === "en"
        ? "signature received"
        : "assinatura recebida";

    logWallet(
      APP_LANG === "en"
        ? `Demo transaction signed on devnet.\nFinal risk score: ${score}\nPattern: ${translatePattern(
            explainability.dominantPattern
          )}\nSignature preview: ${signaturePreview}`
        : `Transação demo assinada em devnet.\nRisk score final: ${score}\nPadrão: ${explainability.dominantPattern}\nPreview da assinatura: ${signaturePreview}`
    );
  } catch (error) {
    logWallet(
      APP_LANG === "en"
        ? `Signing did not complete.\n${error.message}`
        : `A assinatura não foi concluída.\n${error.message}`
    );
  }
}

scenarioSelect.addEventListener("change", async (event) => {
  const selected = scenarios.find((scenario) => scenario.id === event.target.value);
  if (!selected) {
    return;
  }

  populateForm(selected);
  resetEmulatorFlow();
  await analyzeCurrentForm();
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  resetEmulatorFlow();
  await analyzeCurrentForm();
});

emulatorTokenSelect.addEventListener("change", () => {
  emulatorToAmount.textContent = getTokenProjection(emulatorTokenSelect.value);
  if (latestAnalysis) {
    syncEmulatorVisuals(latestAnalysis);
  }
});

emulatorActionArea.addEventListener("click", async (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) {
    return;
  }

  if (target.id === "emulator-start") {
    await startEmulatorFlow();
    return;
  }

  if (target.id === "emulator-confirm") {
    completeEmulatorFlow("confirm");
    return;
  }

  if (target.id === "emulator-cancel") {
    completeEmulatorFlow("cancel");
    return;
  }

  if (target.id === "emulator-reset") {
    resetEmulatorFlow();
    if (latestAnalysis) {
      syncEmulatorVisuals(latestAnalysis);
    }
  }
});

emulatorOverlay.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) {
    return;
  }

  if (target.dataset.color) {
    handleEmulatorZenClick(target.dataset.color);
  }
});

connectWalletButton.addEventListener("click", connectWallet);
disconnectWalletButton.addEventListener("click", disconnectWallet);
protectedSignButton.addEventListener("click", runProtectedSigning);
refreshRpcStatusButton.addEventListener("click", () => {
  loadRpcStatus().catch((error) => {
    rpcHealth.textContent = "erro";
    logRpcOutput(t("loadRpcError", { message: error.message }));
  });
});
rpcMethod.addEventListener("change", syncRpcPreset);
rpcForm.addEventListener("submit", runRpcMethod);
policyForm.addEventListener("submit", saveIntentPolicy);
intentForm.addEventListener("submit", createIntentSession);
approveIntentButton.addEventListener("click", () => runIntentAction("approve"));
executeIntentButton.addEventListener("click", () => runIntentAction("execute"));
cancelIntentButton.addEventListener("click", () => runIntentAction("cancel"));
document.querySelectorAll('input[name="confirm-intent"]').forEach((input) => {
  input.addEventListener("change", updateConfirmationStatus);
});
confirmIntentReason.addEventListener("input", updateConfirmationStatus);

window.addEventListener("load", () => {
  refreshProviderState();
  attemptTrustedReconnect().catch(() => {});
});
window.addEventListener("focus", () => {
  refreshProviderState();
});
window.addEventListener("solana#initialized", () => {
  refreshProviderState();
  attemptTrustedReconnect().catch(() => {});
});

activeProvider = refreshProviderState();
providerName.textContent = activeProviderLabel;
walletCluster.textContent = "devnet";
syncWalletUi(activeProvider);
syncRpcPreset();
updateConfirmationStatus();
resetEmulatorFlow();

window.setTimeout(() => {
  refreshProviderState();
  attemptTrustedReconnect().catch(() => {});
}, 1200);

loadMetrics().catch(console.error);
loadScenarios().catch(console.error);
loadIntentState().catch((error) => {
  logIntent(t("loadIntentFirewallError", { message: error.message }));
});
loadRpcStatus().catch((error) => {
  rpcHealth.textContent = "erro";
  logRpcOutput(t("loadRpcError", { message: error.message }));
});


