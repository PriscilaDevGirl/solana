const url = new URL(window.location.href);
const queryLang = url.searchParams.get("lang");
const storedLang = window.localStorage.getItem("volition-language");
const browserLang = navigator.language?.toLowerCase().startsWith("en") ? "en" : "pt-BR";
const language = queryLang || storedLang || browserLang;

const enText = {
  title: "Volition Protocol | Behavioral security for Solana",
  skipLink: "Skip to main content",
  logoAlt: "Volition Protocol logo",
  topbarAria: "Language switcher",
  topbarCta: "Connect wallet",
  brandSubtitle: "The behavioral intelligence layer that protects and amplifies human capital on Solana.",
  heroEyebrow: "The immune system for Web3",
  heroTitle: "Cognitive middleware to preserve capital on Solana.",
  heroText:
    "Volition Protocol creates a programmable layer between intent and execution. The platform intercepts impulsive transactions, educates the user before confirmation, and applies cooldowns, guardian approval, or blocking without destroying Solana UX.",
  heroPrimary: "View platform",
  heroSecondary: "View model",
  heroCardTitle: "Cognitive security infrastructure for DEXs, lending, and GameFi.",
  heroMetricCaption: "average emotional risk score detected across monitored wallets",
  heroMetricProtected: "protected sessions",
  heroMetricInterventions: "protective interventions",
  heroNote:
    "The protocol is designed to reduce churn, preserve capital, and increase user LTV in Solana-native applications.",
  problemTag: "Problem",
  problemTitle: "Why this pain exists and why it is especially severe on Solana.",
  problemIntro:
    "Volition Protocol is born at the intersection of extreme speed, reactive interfaces, and financial decisions made under stress. The blocks below explain the four main causes of the problem.",
  problem1Tag: "Problem 01",
  problem1Title: "Trading impulsivity destroys capital in seconds.",
  problem1Body:
    "Retail traders often operate in reactive mode. When a user enters FOMO, FUD, or tilt, they stop executing a plan and start responding to market stimuli. On Solana, that impulsivity becomes concrete loss almost instantly.",
  problem2Tag: "Problem 02",
  problem2Title: "Low retention begins with post-transaction regret.",
  problem2Body:
    "When users lose too fast, they do not leave an app only because performance was poor. They leave because they associate the experience with regret, anxiety, and loss of control. That hurts retention and lowers LTV for partner protocols.",
  problem3Tag: "Problem 03",
  problem3Title: "Solana's fatal speed amplifies human error.",
  problem3Body:
    "Solana's low latency is a superpower, but it also reduces the time available for conscious review. Volition exists to reinsert judgment between click and settlement without turning the experience into something slow or frustrating.",
  problem4Tag: "Problem 04",
  problem4Title: "The market measures collateral but ignores the human factor.",
  problem4Body:
    "The industry already measures technical risk, liquidity risk, and collateral risk. What remains untreated is the behavioral risk of the agent about to sign. That is the gap where Volition Protocol builds its advantage.",
  marketTag: "Market",
  marketTitle: "Who buys, who uses it, and why the value proposition is different.",
  marketIntro:
    "Volition uses a B2B-first model: we integrate with protocols that want to improve retention and safety, while the end user receives behavioral protection at the most critical point, the decision.",
  clientsTag: "Customers",
  clientsTitle: "B2B first, with the end user as the direct beneficiary.",
  clientsBody:
    "The primary paying customer is made up of DEXs, lending protocols, and GameFi products that need to protect users from destructive decisions. The expected economic outcome is lower churn, higher trust, and longer lifetime value across the active base.",
  adoptersTitle: "Trading desks, whales, and communities focused on risk management.",
  adoptersBody:
    "The earliest natural adopters are communities with greater risk maturity: trading desks, whales, treasuries, and professional operators. They already understand that protecting decision-making is as important as protecting smart contracts.",
  uniqueTag: "Unique Value",
  uniqueTitle: "The immune system of Web3 against emotional error.",
  uniqueBody:
    "NeuroShield acts as cognitive middleware. It intercepts impulsivity, delivers explainability before confirmation, activates neuroeducation, and creates a Volition Seal that differentiates more responsible protocols within the ecosystem.",
  walletTag: "Live wallet",
  walletTitle: "Connect Phantom, Solflare, or Backpack and let Volition Protocol intervene before signing.",
  walletGateway: "Wallet gateway",
  walletCopy:
    "This area shows how the product behaves with a real wallet. The system detects the wallet, reads session context, calculates behavioral risk, and only then decides whether the operation should proceed, wait, or be blocked.",
  walletConnect: "Connect wallet",
  walletDisconnect: "Disconnect",
  walletProviderLabel: "Provider",
  walletKeyLabel: "Public key",
  walletWaiting: "Waiting for connection",
  protectedTitle: "Guided execution by Volition Protocol",
  protectedCopy:
    "This demo shows the core product logic: explain risk before signing and apply proportional intervention, instead of letting execution proceed blindly.",
  protectedButton: "Analyze and sign demo transaction",
  cooldownLabel: "Adaptive cooldown",
  walletLogWaiting: "Waiting for wallet connection.",
  intentTitle: "Intent Policies and Intent Sessions forming cognitive middleware for Solana.",
  intentIntro:
    "This is the core of the application. It explains how the protocol separates risk configuration, intermediate session state, and final settlement to convert behavioral analysis into enforcement.",
  primitiveTitle: "Policy + Session + Guardian + Explainable AI",
  primitiveCopy:
    "Instead of sending the transaction straight to signature, Volition creates an Intent Session. That session carries the operation context, consults the wallet's Intent Policy, and lets the protocol apply the most appropriate intervention before final execution.",
  activePolicies: "active policies",
  openIntents: "open intents",
  sealTitle: "Ethics and security certification for partner protocols",
  sealWaiting: "Loading intent-layer narrative.",
  policyCopy:
    "The Intent Policy represents the wallet's persistent governance layer. It stores the rules that define what can execute, when guardian approval is required, and when the operation must enter cooldown.",
  policyName: "Policy name",
  maxAmount: "Maximum SOL limit",
  cooldownSeconds: "Cooldown in seconds",
  dailyLimit: "Daily intent limit",
  allowedProtocols: "Allowed protocols",
  requireGuardian: "Require guardian approval before execution",
  savePolicy: "Save Intent Policy",
  sessionCopy:
    "The Intent Session is the intermediate state of the operation. It exists to prevent emotional decisions from turning into automatic settlement without contextual validation.",
  intentWallet: "Intent wallet",
  transactionType: "Type",
  amount: "Amount in SOL",
  intentStatement: "Declared intent",
  createSession: "Create Intent Session",
  currentState: "Current state",
  approveGuardian: "Approve guardian",
  executeIntent: "Execute intent",
  cancel: "Cancel",
  intentLogWaiting: "Waiting for policy/intents.",
  neuroeducation: "Explainable neuroeducation",
  confirmQuestion: "Do you really want to perform this action?",
  confirmCopy:
    "This step represents the educational side of the product. Instead of showing only a generic warning, the system forces the user to explain why they still want to continue. That reduces automatic decisions and improves the quality of final confirmation.",
  declaredReason: "Declared reason",
  declaredReasonPlaceholder: "Explain why this action still makes sense for you.",
  confirmationBlocked:
    "Execution will remain blocked until the user consciously confirms the action.",
  timelineTitle: "Intent Sessions",
  policyPdaTitle: "Deterministic policy account",
  policyPdaLoading: "Loading Policy PDA...",
  sessionPdaTitle: "Smart escrow before final execution",
  sessionPdaLoading: "Loading Intent Session PDA...",
  executionTraceTitle: "How this maps to a Solana program",
  flowTag: "Flowchart",
  flowTitle: "How Volition Protocol guides the user toward safe execution.",
  flowIntro:
    "The flowchart summarizes the operational mechanics of the protocol. The core idea is simple: create a stage between intent and settlement, apply risk policies, and only then allow signing.",
  flow1Title: "Action started",
  flow1Body: "The user enters the operation and the behavioral context.",
  flow2Title: "Intent Session created",
  flow2Body: "The attempt becomes a session separate from final execution.",
  flow3Title: "NeuroShield activated",
  flow3Body: "The protocol calculates risk and decides whether intervention is needed.",
  flow4Title: "Neuroeducation",
  flow4Body: "The system explains the risk before final confirmation.",
  flow5Title: "Guardian and wait",
  flow5Body: "If needed, the intent goes through guardian review and cooldown.",
  flow6Title: "Execution released",
  flow6Body: "Only then can the transaction move forward to signing and settlement.",
  whySolanaTitle: "Fast enough to intervene without destroying UX.",
  whySolanaBody:
    "Solana's low latency makes it possible to analyze behavior, apply cooldowns, and require guardian approval without turning security into unbearable friction.",
  channelsTitle: "Public SDK, native integrations, and the Solana ecosystem.",
  channelsBody:
    "The commercial path goes through partnerships with Jupiter, Raydium, and other protocols, plus a public SDK so wallets and dApps can integrate the protection layer.",
  moatTitle: "Pioneering cognitive security in atomic execution.",
  moatBody:
    "The competitive edge is the combination of neurobehavioral analysis, conditional execution, and explainable UX in a layer integrated with Solana transaction flow.",
  demoTag: "Interactive demo",
  demoTitle: "Watch the Volition Protocol emulator act before a transaction turns into loss.",
  demoIntro:
    "The block below reproduces the main Volition Protocol flow: an operation looks ordinary, the behavioral engine analyzes the emotional context, creates an Intent Session with programmable friction, and only releases the final decision after a conscious validation moment.",
  emulatorLabel: "Connected wallet",
  emulatorBalance: "Protected balance: 5,000 USDC",
  cognitiveScore: "Cognitive health score",
  cognitiveScoreCaption:
    "The higher the score, the greater the behavioral stability of the current session.",
  cnftAchievements: "cNFT achievements",
  achievementOne: "First protected trade",
  achievementTwo: "Conscious guardian",
  achievementThree: "Stability level 1",
  emulatorTitle: "Visual emulator",
  emulatorScenario: "Protected swap flow on Solana",
  emulatorState:
    "Choose a scenario in the simulator below and then click start flow to watch the behavioral layer intercept the operation.",
  emulatorReady: "Ready to analyze",
  from: "From",
  to: "To",
  targetToken: "Target token",
  emulatorAlert:
    "Volition Protocol is waiting for contextual analysis before releasing confirmation.",
  emulatorStart: "Start protected flow",
  interceptorBody: "Captures impulsivity, tilt, repetition, and recent-loss patterns in milliseconds.",
  escrowBody: "Moves the intent into an intermediate Intent Session before final settlement.",
  neuroeducationBody: "Explains the risk and demands a conscious decision, not just a quick click.",
  dominantPattern: "Dominant pattern",
  awaitingScenario: "Waiting for scenario",
  emulatorLogWaiting: "Select a scenario to feed the emulator.",
  analyzeHelper:
    "Fill in the fields or select a scenario to simulate a session. Numeric fields only accept valid values.",
  readyScenario: "Ready-made scenario",
  walletField: "Wallet",
  protocolField: "Protocol",
  txTypeField: "Transaction type",
  amountField: "Amount in SOL",
  tx15min: "Transactions in the last 15 min",
  pnlField: "Recent PnL in SOL",
  sessionDuration: "Session duration (min)",
  recentLiquidations: "Recent liquidations",
  nightScore: "Night activity score",
  ignoredCooldowns: "Ignored cooldowns",
  analyzeSession: "Analyze session",
  riskWaiting: "Waiting for analysis",
  riskNext: "Choose a scenario or fill in the fields to see the middleware response.",
  businessTag: "Business model",
  businessTitle: "How Volition generates revenue and which metrics prove partner value.",
  businessIntro:
    "The commercial layer was designed to show that the product is not only a technical thesis. It has a clear monetization model, success metrics, and a strong B2B integration story.",
  revenueTag: "Revenue",
  revenueTitle: "B2B SaaS, success fee, and API marketplace.",
  revenueBody:
    "Monetization combines three layers: SaaS subscriptions for protocols, a success fee on volume effectively preserved, and an API marketplace for projects that want behavioral data and signals without integrating the full stack.",
  kpiTitle: "Capital preserved, retention, and SDK adoption.",
  kpiBody:
    "The core indicators show whether the thesis is working. The focus is on measuring preserved capital, partner-platform retention, and SDK adoption as a sign that the protocol can become standard infrastructure in the ecosystem.",
  costsTag: "Costs",
  costsTitle: "Rust, Tier-1 audits, and Solana infrastructure.",
  costsBody:
    "The main cost centers are engineering, audits, and infrastructure. That reinforces that Volition is not a simple visual layer; it demands technical discipline comparable to any critical part of a protocol's security stack.",
  rpcTitle: "Test official documentation methods directly from the demo.",
  networkProbe: "Network probe",
  rpcCopy:
    "Check whether the local backend can access Solana devnet and whether the endpoint is healthy.",
  endpointLabel: "Endpoint",
  healthLabel: "Health",
  updatedAt: "Updated at",
  refreshRpc: "Refresh RPC status",
  rpcHelper: "Choose an official Solana method and adjust JSON parameters when needed.",
  method: "Method",
  jsonParams: "JSON parameters",
  runRpc: "Run RPC method",
  rpcWaiting: "Waiting for RPC test.",
  architectureTag: "Architecture",
  architectureTitle: "From cognitive middleware to a native security primitive.",
  architectureIntro:
    "This section translates the long-term vision. It shows how what is simulated today in the MVP can evolve into an on-chain primitive reusable by wallets, DEXs, lending products, and institutional flows.",
  quickReadTag: "Quick read for visitors",
  quickReadTitle: "What every visitor should understand in under one minute.",
  company: "Company",
  companyBody: "Volition Protocol develops behavioral security infrastructure for the Solana network.",
  product: "Product",
  productBody: "The platform's behavioral engine intercepts emotional risk before execution.",
  mechanics: "Mechanics",
  mechanicsBody: "Intent Policies, Intent Sessions, explainable neuroeducation, and conditional execution.",
  evolution: "Evolution",
  evolutionBody: "Public SDK, Volition Seal, B2B partnerships, and on-chain enforcement on Solana.",
  policyPdaCardBody:
    "Each wallet can have a deterministic policy with guardian, cooldown, protocol whitelist, and value limits persisted as a dedicated account.",
  sessionCardBody:
    "Every sensitive attempt becomes an intermediate session before final execution, passing through blocking, cooldown, guardian approval, or user reconfirmation.",
  composableTitle: "Composable execution",
  composableBody:
    "The next step is to convert this enforcement into a Solana program, connecting wallet, RPC, B2B integrations, and atomic settlement with partner protocols."
};

const staticUpdates = [
  ["text", "title", "title"],
  ["text", ".skip-link", "skipLink"],
  ["attr", ".brand-logo", "alt", "logoAlt"],
  ["attr", ".language-switch", "aria-label", "topbarAria"],
  ["text", ".topbar-actions .ghost-button", "topbarCta"],
  ["text", ".brand-subtitle", "brandSubtitle"],
  ["text", ".hero-copy .eyebrow", "heroEyebrow"],
  ["text", ".hero-copy h2", "heroTitle"],
  ["text", ".hero-text", "heroText"],
  ["text", ".cta-row .primary-button", "heroPrimary"],
  ["text", ".cta-row .secondary-button", "heroSecondary"],
  ["text", ".hero-card h3", "heroCardTitle"],
  ["text", ".metric-caption", "heroMetricCaption"],
  ["text", ".hero-card .mini-stats div:nth-child(1) .mini-label", "heroMetricProtected"],
  ["text", ".hero-card .mini-stats div:nth-child(2) .mini-label", "heroMetricInterventions"],
  ["text", ".hero-card-note", "heroNote"],
  ["text", "#problem-intro .section-tag", "problemTag"],
  ["text", "#problem-intro h3", "problemTitle"],
  ["text", "#problem-intro .section-copy", "problemIntro"],
  ["text", "#problem .story-card:nth-child(1) .section-tag", "problem1Tag"],
  ["text", "#problem .story-card:nth-child(1) h3", "problem1Title"],
  ["text", "#problem .story-card:nth-child(1) p:last-child", "problem1Body"],
  ["text", "#problem .story-card:nth-child(2) .section-tag", "problem2Tag"],
  ["text", "#problem .story-card:nth-child(2) h3", "problem2Title"],
  ["text", "#problem .story-card:nth-child(2) p:last-child", "problem2Body"],
  ["text", "#problem .story-card:nth-child(3) .section-tag", "problem3Tag"],
  ["text", "#problem .story-card:nth-child(3) h3", "problem3Title"],
  ["text", "#problem .story-card:nth-child(3) p:last-child", "problem3Body"],
  ["text", "#problem .story-card:nth-child(4) .section-tag", "problem4Tag"],
  ["text", "#problem .story-card:nth-child(4) h3", "problem4Title"],
  ["text", "#problem .story-card:nth-child(4) p:last-child", "problem4Body"],
  ["text", "#customer-segments-intro .section-tag", "marketTag"],
  ["text", "#customer-segments-intro h3", "marketTitle"],
  ["text", "#customer-segments-intro .section-copy", "marketIntro"],
  ["text", "#customer-segments .story-card:nth-child(1) .section-tag", "clientsTag"],
  ["text", "#customer-segments .story-card:nth-child(1) h3", "clientsTitle"],
  ["text", "#customer-segments .story-card:nth-child(1) p:last-child", "clientsBody"],
  ["text", "#customer-segments .story-card:nth-child(2) h3", "adoptersTitle"],
  ["text", "#customer-segments .story-card:nth-child(2) p:last-child", "adoptersBody"],
  ["text", "#customer-segments .story-card:nth-child(3) .section-tag", "uniqueTag"],
  ["text", "#customer-segments .story-card:nth-child(3) h3", "uniqueTitle"],
  ["text", "#customer-segments .story-card:nth-child(3) p:last-child", "uniqueBody"],
  ["text", "#wallet-flow .section-tag", "walletTag"],
  ["text", "#wallet-flow .section-heading h3", "walletTitle"],
  ["text", "#wallet-flow .wallet-card:first-child h4", "walletGateway"],
  ["text", "#wallet-flow .wallet-card:first-child .wallet-copy", "walletCopy"],
  ["text", "#connect-wallet", "walletConnect"],
  ["text", "#disconnect-wallet", "walletDisconnect"],
  ["text", "#wallet-flow .wallet-card:first-child .wallet-meta div:nth-child(1) .meta-label", "walletProviderLabel"],
  ["text", "#wallet-flow .wallet-card:first-child .wallet-meta div:nth-child(2) .meta-label", "walletKeyLabel"],
  ["text", "#wallet-address", "walletWaiting"],
  ["text", "#wallet-flow .wallet-card:nth-child(2) h4", "protectedTitle"],
  ["text", "#wallet-flow .wallet-card:nth-child(2) .assistive-copy", "protectedCopy"],
  ["text", "#protected-sign", "protectedButton"],
  ["text", "#cooldown-box .meta-label", "cooldownLabel"],
  ["text", "#wallet-log", "walletLogWaiting"],
  ["text", "#intent-firewall .section-heading h3", "intentTitle"],
  ["text", "#intent-firewall .section-heading .section-copy", "intentIntro"],
  ["text", "#intent-firewall .intent-overview-card:first-child h4", "primitiveTitle"],
  ["text", "#intent-firewall .intent-overview-card:first-child .assistive-copy", "primitiveCopy"],
  ["text", "#intent-firewall .intent-overview-card:first-child .mini-stats div:nth-child(1) .mini-label", "activePolicies"],
  ["text", "#intent-firewall .intent-overview-card:first-child .mini-stats div:nth-child(2) .mini-label", "openIntents"],
  ["text", "#intent-firewall .intent-overview-card:nth-child(2) h4", "sealTitle"],
  ["text", "#intent-narrative", "sealWaiting"],
  ["text", "#policy-form .assistive-copy", "policyCopy"],
  ["text", "label[for='policy-name']", "policyName"],
  ["text", "label[for='policy-max-amount']", "maxAmount"],
  ["text", "label[for='policy-cooldown']", "cooldownSeconds"],
  ["text", "label[for='policy-daily-limit']", "dailyLimit"],
  ["text", "label[for='policy-allowed-protocols']", "allowedProtocols"],
  ["text", "label[for='policy-requires-guardian']", "requireGuardian"],
  ["text", "#policy-form button[type='submit']", "savePolicy"],
  ["text", "#intent-form .assistive-copy", "sessionCopy"],
  ["text", "label[for='intent-wallet']", "intentWallet"],
  ["text", "label[for='intent-transaction-type']", "transactionType"],
  ["text", "label[for='intent-amount']", "amount"],
  ["text", "label[for='intent-text']", "intentStatement"],
  ["text", "#intent-form button[type='submit']", "createSession"],
  ["text", ".intent-stack .intent-form:nth-child(2) .card-label", "currentState"],
  ["text", "#approve-intent", "approveGuardian"],
  ["text", "#execute-intent", "executeIntent"],
  ["text", "#cancel-intent", "cancel"],
  ["text", "#intent-log", "intentLogWaiting"],
  ["text", ".confirmation-card .card-label", "neuroeducation"],
  ["text", ".confirmation-card h4", "confirmQuestion"],
  ["text", ".confirmation-card .assistive-copy", "confirmCopy"],
  ["text", "label[for='confirm-intent-reason']", "declaredReason"],
  ["attr", "#confirm-intent-reason", "placeholder", "declaredReasonPlaceholder"],
  ["text", "#confirmation-status", "confirmationBlocked"],
  ["text", ".intent-timeline-card .card-label", "timelineTitle"],
  ["text", ".intent-chain-layout .chain-card:first-child h4", "policyPdaTitle"],
  ["text", "#policy-pda-log", "policyPdaLoading"],
  ["text", ".intent-chain-layout .chain-card:nth-child(2) h4", "sessionPdaTitle"],
  ["text", "#session-pda-log", "sessionPdaLoading"],
  ["text", ".chain-card:last-child h4", "executionTraceTitle"],
  ["text", "#flowchart .section-tag", "flowTag"],
  ["text", "#flowchart .section-heading h3", "flowTitle"],
  ["text", "#flowchart .section-copy", "flowIntro"],
  ["text", "#flowchart .flowchart-card:nth-child(1) h4", "flow1Title"],
  ["text", "#flowchart .flowchart-card:nth-child(1) p", "flow1Body"],
  ["text", "#flowchart .flowchart-card:nth-child(2) h4", "flow2Title"],
  ["text", "#flowchart .flowchart-card:nth-child(2) p", "flow2Body"],
  ["text", "#flowchart .flowchart-card:nth-child(3) h4", "flow3Title"],
  ["text", "#flowchart .flowchart-card:nth-child(3) p", "flow3Body"],
  ["text", "#flowchart .flowchart-card:nth-child(4) h4", "flow4Title"],
  ["text", "#flowchart .flowchart-card:nth-child(4) p", "flow4Body"],
  ["text", "#flowchart .flowchart-card:nth-child(5) h4", "flow5Title"],
  ["text", "#flowchart .flowchart-card:nth-child(5) p", "flow5Body"],
  ["text", "#flowchart .flowchart-card:nth-child(6) h4", "flow6Title"],
  ["text", "#flowchart .flowchart-card:nth-child(6) p", "flow6Body"],
  ["text", "#why-solana .story-card:nth-child(1) h3", "whySolanaTitle"],
  ["text", "#why-solana .story-card:nth-child(1) p:last-child", "whySolanaBody"],
  ["text", "#why-solana .story-card:nth-child(2) h3", "channelsTitle"],
  ["text", "#why-solana .story-card:nth-child(2) p:last-child", "channelsBody"],
  ["text", "#why-solana .story-card:nth-child(3) h3", "moatTitle"],
  ["text", "#why-solana .story-card:nth-child(3) p:last-child", "moatBody"],
  ["text", "#simulator .section-tag", "demoTag"],
  ["text", "#simulator .section-heading h3", "demoTitle"],
  ["text", "#simulator .section-copy", "demoIntro"],
  ["text", ".emulator-user-card .meta-label", "emulatorLabel"],
  ["text", "#emulator-wallet-balance", "emulatorBalance"],
  ["text", ".emulator-score-card .meta-label", "cognitiveScore"],
  ["text", "#emulator-score-caption", "cognitiveScoreCaption"],
  ["text", ".emulator-achievements .meta-label", "cnftAchievements"],
  ["text", ".emulator-achievement:nth-child(2)", "achievementOne"],
  ["text", ".emulator-achievement:nth-child(3)", "achievementTwo"],
  ["text", "#emulator-achievement-live", "achievementThree"],
  ["text", ".emulator-stage-copy .section-tag", "emulatorTitle"],
  ["text", "#emulator-scenario-name", "emulatorScenario"],
  ["text", "#emulator-state-copy", "emulatorState"],
  ["text", "#emulator-status-pill", "emulatorReady"],
  ["text", ".emulator-token-card:first-child span", "from"],
  ["text", ".emulator-token-card:last-child span", "to"],
  ["attr", "label[for='emulator-token-select']", "textContent", "targetToken"],
  ["text", "#emulator-alert-line", "emulatorAlert"],
  ["text", "#emulator-start", "emulatorStart"],
  ["text", ".emulator-explain-card:nth-child(1) p", "interceptorBody"],
  ["text", ".emulator-explain-card:nth-child(2) p", "escrowBody"],
  ["text", ".emulator-explain-card:nth-child(3) p", "neuroeducationBody"],
  ["text", ".emulator-log-card .meta-label", "dominantPattern"],
  ["text", "#emulator-pattern", "awaitingScenario"],
  ["text", "#emulator-log", "emulatorLogWaiting"],
  ["text", "#analyze-helper", "analyzeHelper"],
  ["text", "label[for='scenario-select']", "readyScenario"],
  ["text", "label[for='wallet']", "walletField"],
  ["text", "label[for='protocol']", "protocolField"],
  ["text", "label[for='transactionType']", "txTypeField"],
  ["text", "label[for='amountSol']", "amountField"],
  ["text", "label[for='repeatedTxLast15Min']", "tx15min"],
  ["text", "label[for='profitAndLossSol']", "pnlField"],
  ["text", "label[for='sessionDurationMin']", "sessionDuration"],
  ["text", "label[for='recentLiquidations']", "recentLiquidations"],
  ["text", "label[for='nightActivityScore']", "nightScore"],
  ["text", "label[for='cooldownIgnoredCount']", "ignoredCooldowns"],
  ["text", "#analyze-form button[type='submit']", "analyzeSession"],
  ["text", "#risk-label", "riskWaiting"],
  ["text", "#next-step", "riskNext"],
  ["text", "#business-model-intro .section-tag", "businessTag"],
  ["text", "#business-model-intro h3", "businessTitle"],
  ["text", "#business-model-intro .section-copy", "businessIntro"],
  ["text", "#business-model .story-card:nth-child(1) .section-tag", "revenueTag"],
  ["text", "#business-model .story-card:nth-child(1) h3", "revenueTitle"],
  ["text", "#business-model .story-card:nth-child(1) p:last-child", "revenueBody"],
  ["text", "#business-model .story-card:nth-child(2) h3", "kpiTitle"],
  ["text", "#business-model .story-card:nth-child(2) p:last-child", "kpiBody"],
  ["text", "#business-model .story-card:nth-child(3) .section-tag", "costsTag"],
  ["text", "#business-model .story-card:nth-child(3) h3", "costsTitle"],
  ["text", "#business-model .story-card:nth-child(3) p:last-child", "costsBody"],
  ["text", "#rpc-playground .section-heading h3", "rpcTitle"],
  ["text", ".rpc-card:first-child .card-label", "networkProbe"],
  ["text", ".rpc-card:first-child .assistive-copy", "rpcCopy"],
  ["text", ".rpc-card:first-child .rpc-status-row:first-of-type div:nth-child(1) .meta-label", "endpointLabel"],
  ["text", ".rpc-card:first-child .rpc-status-row:first-of-type div:nth-child(2) .meta-label", "healthLabel"],
  ["text", ".rpc-card:first-child .rpc-status-row:last-of-type div:nth-child(3) .meta-label", "updatedAt"],
  ["text", "#refresh-rpc-status", "refreshRpc"],
  ["text", "#rpc-helper", "rpcHelper"],
  ["text", "label[for='rpc-method']", "method"],
  ["text", "label[for='rpc-params']", "jsonParams"],
  ["text", "#rpc-form button[type='submit']", "runRpc"],
  ["text", "#rpc-output", "rpcWaiting"],
  ["text", "#architecture .section-tag", "architectureTag"],
  ["text", "#architecture .section-heading h3", "architectureTitle"],
  ["text", "#architecture .section-copy", "architectureIntro"],
  ["text", ".architecture-summary .card-label", "quickReadTag"],
  ["text", ".architecture-summary h4", "quickReadTitle"],
  ["text", ".architecture-summary-grid div:nth-child(1) strong", "company"],
  ["text", ".architecture-summary-grid div:nth-child(1) p", "companyBody"],
  ["text", ".architecture-summary-grid div:nth-child(2) strong", "product"],
  ["text", ".architecture-summary-grid div:nth-child(2) p", "productBody"],
  ["text", ".architecture-summary-grid div:nth-child(3) strong", "mechanics"],
  ["text", ".architecture-summary-grid div:nth-child(3) p", "mechanicsBody"],
  ["text", ".architecture-summary-grid div:nth-child(4) strong", "evolution"],
  ["text", ".architecture-summary-grid div:nth-child(4) p", "evolutionBody"],
  ["text", ".architecture-grid .architecture-card:nth-child(1) p", "policyPdaCardBody"],
  ["text", ".architecture-grid .architecture-card:nth-child(2) p", "sessionCardBody"],
  ["text", ".architecture-grid .architecture-card:nth-child(3) h4", "composableTitle"],
  ["text", ".architecture-grid .architecture-card:nth-child(3) p", "composableBody"]
];

function setText(selector, value) {
  const element = selector === "title" ? document.querySelector("title") : document.querySelector(selector);
  if (element) {
    if (
      element.tagName === "LABEL" &&
      (element.querySelector("input") || element.querySelector("textarea") || element.querySelector("select"))
    ) {
      const labelTextNode =
        Array.from(element.childNodes).find((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim()) ||
        Array.from(element.childNodes)
          .reverse()
          .find((node) => node.nodeType === Node.TEXT_NODE);
      if (labelTextNode) {
        labelTextNode.textContent = `${value}\n                `;
        return;
      }
    }

    element.textContent = value;
  }
}

function setHtml(selector, value) {
  const element = document.querySelector(selector);
  if (element) {
    element.innerHTML = value;
  }
}

function setAttr(selector, attribute, value) {
  const element = document.querySelector(selector);
  if (!element) {
    return;
  }

  if (attribute === "textContent") {
    element.textContent = value;
    return;
  }

  element.setAttribute(attribute, value);
}

function applyEnglish() {
  document.documentElement.lang = "en";
  staticUpdates.forEach(([kind, selector, third, fourth]) => {
    if (kind === "text") {
      setText(selector, enText[third]);
    }

    if (kind === "html") {
      setHtml(selector, third);
    }

    if (kind === "attr") {
      setAttr(selector, third, enText[fourth] || fourth);
    }
  });

  setHtml(
    "label[for='confirm-intent-yes'] span",
    "<strong>Yes, I want to continue</strong><small>I understand the intent and want to proceed.</small>"
  );
  setHtml(
    "label[for='confirm-intent-no'] span",
    "<strong>No, I want to review it</strong><small>I prefer to review the operation before executing.</small>"
  );
}

function syncLanguageSwitch() {
  document.querySelectorAll("[data-lang-link]").forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("data-lang-link") === language);
  });
}

window.__volitionI18n = {
  lang: language === "en" ? "en" : "pt-BR",
  isEnglish: language === "en"
};

if (language === "en") {
  applyEnglish();
}

window.localStorage.setItem("volition-language", window.__volitionI18n.lang);
syncLanguageSwitch();
