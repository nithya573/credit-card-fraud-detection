// ==========================================
// SENTINELPAY — CREDIT CARD FRAUD DASHBOARD JS
// ==========================================

let donutChart = null;
let trendChart = null;
let amountBarChart = null;
let analyticsTrendChart = null;

const get = (id) => document.getElementById(id);

const VIEW_SUBTITLES = {
    dashboard: "Real-Time AI Risk Monitoring & Transaction Intelligence",
    agent: "Autonomous Agentic AI Fraud Investigator & Risk Co-Pilot",
    detection: "Live Single-Transaction & Batch CSV Fraud Scanner",
    transactions: "Filter, Sort & Inspect All Dataset Transactions",
    analytics: "Model Performance, Amount Tiers & Chronological Fraud Trends",
    dataset: "Live Dataset Statistics, Model Metadata & Feature Schema",
    about: "System Architecture, Preprocessing Pipeline & Live API Health"
};

const I18N = {
    en: {
        nav_dashboard: "Dashboard",
        nav_agent: "Agentic AI",
        nav_detection: "Live Detection",
        nav_transactions: "Transactions",
        nav_analytics: "Analytics",
        nav_dataset: "Dataset Info",
        nav_about: "About",
        btn_agent_copilot: "🤖 AI Copilot",
        btn_live_scan: "⚡ Live Scan",
        system_online: "System Online",
        kpi_total: "Total Transactions",
        kpi_normal: "Normal Transactions",
        kpi_fraud: "Fraudulent Cases",
        kpi_rate: "Fraud Rate",
        agent_title: "🤖 Autonomous Fraud Investigation Agent",
        agent_run: "🚀 Run Agent",
        agent_trace: "🧠 Agent Reasoning & Tool Trace",
        agent_decision: "⚡ Autonomous Decision & Explainability",
        agent_summary_history: "📜 Agent Given Summaries"
    },
    hi: {
        nav_dashboard: "डैशबोर्ड",
        nav_agent: "एजेंटिक AI",
        nav_detection: "लाइव जांच",
        nav_transactions: "लेनदेन",
        nav_analytics: "विश्लेषण",
        nav_dataset: "डेटासेट जानकारी",
        nav_about: "परिचय",
        btn_agent_copilot: "🤖 AI कोपायलट",
        btn_live_scan: "⚡ लाइव स्कैन",
        system_online: "सिस्टम ऑनलाइन",
        kpi_total: "कुल लेनदेन",
        kpi_normal: "सामान्य लेनदेन",
        kpi_fraud: "धोखाधड़ी मामले",
        kpi_rate: "धोखाधड़ी दर",
        agent_title: "🤖 स्वायत्त धोखाधड़ी जांच एजेंट",
        agent_run: "🚀 एजेंट चलाएं",
        agent_trace: "🧠 एजेंट तर्क और टूल ट्रेस",
        agent_decision: "⚡ स्वायत्त निर्णय और व्याख्या",
        agent_summary_history: "📜 एजेंट द्वारा दिए गए सारांश"
    },
    kn: {
        nav_dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
        nav_agent: "ಏಜೆಂಟಿಕ್ AI",
        nav_detection: "ಲೈವ್ ಪತ್ತೆ",
        nav_transactions: "ವಹಿವಾಟುಗಳು",
        nav_analytics: "ವಿಶ್ಲೇಷಣೆ",
        nav_dataset: "ಡೇಟಾಸೆಟ್ ಮಾಹಿತಿ",
        nav_about: "ಬಗ್ಗೆ",
        btn_agent_copilot: "🤖 AI ಕೋಪೈಲಟ್",
        btn_live_scan: "⚡ ಲೈವ್ ಸ್ಕ್ಯಾನ್",
        system_online: "ಸಿಸ್ಟಮ್ ಆನ್‌ಲೈನ್",
        kpi_total: "ಒಟ್ಟು ವಹಿವಾಟುಗಳು",
        kpi_normal: "ಸಾಮಾನ್ಯ ವಹಿವಾಟುಗಳು",
        kpi_fraud: "ವಂಚನೆ ಪ್ರಕರಣಗಳು",
        kpi_rate: "ವಂಚನೆ ದರ",
        agent_title: "🤖 ಸ್ವಾಯತ್ತ ವಂಚನೆ ತನಿಖಾ ಏಜೆಂಟ್",
        agent_run: "🚀 ಏಜೆಂಟ್ ರನ್ ಮಾಡಿ",
        agent_trace: "🧠 ಏಜೆಂಟ್ ತರ್ಕ ಮತ್ತು ಟೂಲ್ ಟ್ರೇಸ್",
        agent_decision: "⚡ ಸ್ವಾಯತ್ತ ನಿರ್ಧಾರ ಮತ್ತು ವಿವರಣೆ",
        agent_summary_history: "📜 ಏಜೆಂಟ್ ನೀಡಿದ ಸಾರಾಂಶಗಳು"
    },
    ta: {
        nav_dashboard: "டாஷ்போர்டு",
        nav_agent: "ஏஜென்டிக் AI",
        nav_detection: "நேரடி சோதனை",
        nav_transactions: "பரிவர்த்தனைகள்",
        nav_analytics: "பகுப்பாய்வு",
        nav_dataset: "தரவுத்தொகுப்பு",
        nav_about: "பற்றி",
        btn_agent_copilot: "🤖 AI உதவியாளர்",
        btn_live_scan: "⚡ நேரடி ஸ்கேன்",
        system_online: "கணினி ஆன்லைன்",
        kpi_total: "மொத்த பரிவர்த்தனைகள்",
        kpi_normal: "சாதாரண பரிவர்த்தனைகள்",
        kpi_fraud: "மோசடி வழக்குகள்",
        kpi_rate: "மோசடி விகிதம்",
        agent_title: "🤖 தன்னாட்சி மோசடி விசாரணை முகவர்",
        agent_run: "🚀 முகவரை இயக்கு",
        agent_trace: "🧠 முகவர் சிந்தனை மற்றும் கருவி பதிவு",
        agent_decision: "⚡ தன்னாட்சி முடிவு மற்றும் விளக்கம்",
        agent_summary_history: "📜 முகவர் வழங்கிய சுருக்கங்கள்"
    },
    es: {
        nav_dashboard: "Panel",
        nav_agent: "IA Agéntica",
        nav_detection: "Detección en Vivo",
        nav_transactions: "Transacciones",
        nav_analytics: "Analítica",
        nav_dataset: "Datos",
        nav_about: "Acerca de",
        btn_agent_copilot: "🤖 Copiloto IA",
        btn_live_scan: "⚡ Escaneo Vivo",
        system_online: "Sistema en Línea",
        kpi_total: "Transacciones Totales",
        kpi_normal: "Transacciones Normales",
        kpi_fraud: "Casos de Fraude",
        kpi_rate: "Tasa de Fraude",
        agent_title: "🤖 Agente Autónomo de Investigación de Fraude",
        agent_run: "🚀 Ejecutar Agente",
        agent_trace: "🧠 Razonamiento y Herramientas del Agente",
        agent_decision: "⚡ Decisión Autónoma y Explicabilidad",
        agent_summary_history: "📜 Resúmenes del Agente"
    },
    fr: {
        nav_dashboard: "Tableau de bord",
        nav_agent: "IA Agentique",
        nav_detection: "Détection Live",
        nav_transactions: "Transactions",
        nav_analytics: "Analytique",
        nav_dataset: "Jeu de données",
        nav_about: "À propos",
        btn_agent_copilot: "🤖 Copilote IA",
        btn_live_scan: "⚡ Scan Live",
        system_online: "Système En Ligne",
        kpi_total: "Transactions Totales",
        kpi_normal: "Transactions Normales",
        kpi_fraud: "Cas de Fraude",
        kpi_rate: "Taux de Fraude",
        agent_title: "🤖 Agent Autonome d'Enquête sur la Fraude",
        agent_run: "🚀 Lancer l'Agent",
        agent_trace: "🧠 Raisonnement & Outils de l'Agent",
        agent_decision: "⚡ Décision Autonome & Explicabilité",
        agent_summary_history: "📜 Résumés de l'Agent"
    },
    ja: {
        nav_dashboard: "ダッシュボード",
        nav_agent: "エージェンティックAI",
        nav_detection: "ライブ検知",
        nav_transactions: "取引一覧",
        nav_analytics: "分析",
        nav_dataset: "データセット情報",
        nav_about: "概要",
        btn_agent_copilot: "🤖 AIコパイロット",
        btn_live_scan: "⚡ ライブスキャン",
        system_online: "オンライン",
        kpi_total: "総取引数",
        kpi_normal: "正常取引",
        kpi_fraud: "不正取引",
        kpi_rate: "不正率",
        agent_title: "🤖 自律型不正調査エージェント",
        agent_run: "🚀 エージェント実行",
        agent_trace: "🧠 推論ステップ＆ツール実行履歴",
        agent_decision: "⚡ 自律判定＆要因説明",
        agent_summary_history: "📜 エージェント要約履歴"
    }
};

let currentLang = localStorage.getItem("sentinelpay_lang") || "en";
if (!I18N[currentLang]) currentLang = "en";

function applyLanguage(lang) {
    currentLang = I18N[lang] ? lang : "en";
    localStorage.setItem("sentinelpay_lang", currentLang);
    const dict = I18N[currentLang];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.dataset.i18n;
        if (dict[key]) el.textContent = dict[key];
    });

    const select = get("langSelect");
    if (select && select.value !== currentLang) {
        select.value = currentLang;
    }
}

function formatAmount(value) {
    return "₹" + Number(value || 0).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function showToast(message) {
    const toast = get("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3200);
}

// ------------------------------------------
// VIEW / SIDEBAR NAVIGATION
// ------------------------------------------
function switchView(viewName) {
    const target = VIEW_SUBTITLES[viewName] ? viewName : "dashboard";

    document.querySelectorAll(".view").forEach((el) => {
        el.classList.toggle("active", el.id === `view-${target}`);
    });

    document.querySelectorAll("#sidebarNav .nav-link").forEach((link) => {
        link.classList.toggle("active", link.dataset.view === target);
    });

    const subtitle = get("viewSubtitle");
    if (subtitle) {
        subtitle.textContent = VIEW_SUBTITLES[target];
    }

    if (window.location.hash !== `#${target}`) {
        history.replaceState(null, "", `#${target}`);
    }

    if (target === "about") {
        loadHealth();
    } else if (target === "transactions") {
        loadTransactionsExplorer();
    }
}

function initNavigation() {
    document.querySelectorAll("#sidebarNav .nav-link").forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            switchView(link.dataset.view);
        });
    });

    const quickBtn = get("quickDetectBtn");
    if (quickBtn) {
        quickBtn.addEventListener("click", () => switchView("detection"));
    }

    const quickAgentBtn = get("quickAgentBtn");
    if (quickAgentBtn) {
        quickAgentBtn.addEventListener("click", () => switchView("agent"));
    }

    document.querySelectorAll("[data-jump]").forEach((btn) => {
        btn.addEventListener("click", () => switchView(btn.dataset.jump));
    });

    const initialHash = window.location.hash.replace("#", "");
    const hashMap = {
        dashboard: "dashboard",
        agent: "agent",
        detection: "detection",
        transactions: "transactions",
        analytics: "analytics",
        dataset: "dataset",
        about: "about"
    };
    if (hashMap[initialHash]) {
        switchView(hashMap[initialHash]);
    }
}

// ------------------------------------------
// DASHBOARD & ANALYTICS DATA
// ------------------------------------------
async function loadDashboard() {
    try {
        const response = await fetch("/api/dashboard");
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Unable to load dashboard");
        }

        get("date").textContent = new Date().toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });

        // Dashboard KPIs
        get("total").textContent = Number(data.total || 0).toLocaleString("en-IN");
        get("normal").textContent = Number(data.normal || 0).toLocaleString("en-IN");
        get("fraud").textContent = Number(data.fraud || 0).toLocaleString("en-IN");
        get("rate").textContent = Number(data.fraud_rate || 0).toFixed(2) + "%";
        get("normalCount").textContent = Number(data.normal || 0).toLocaleString("en-IN");
        get("fraudCount").textContent = Number(data.fraud || 0).toLocaleString("en-IN");

        // Sidebar model pill
        const accText = data.accuracy != null ? `${Number(data.accuracy).toFixed(2)}%` : "--%";
        if (get("sidebarModelType")) get("sidebarModelType").textContent = data.model_type || "Pipeline";
        if (get("sidebarAccuracy")) get("sidebarAccuracy").textContent = `Accuracy: ${accText}`;

        // Analytics KPIs
        if (get("analyticsAccuracy")) get("analyticsAccuracy").textContent = accText;
        if (get("analyticsSafeAvg")) get("analyticsSafeAvg").textContent = formatAmount(data.safe_avg_amount);
        if (get("analyticsFraudAvg")) get("analyticsFraudAvg").textContent = formatAmount(data.fraud_avg_amount);
        if (get("analyticsMaxAmount")) get("analyticsMaxAmount").textContent = formatAmount(data.max_amount);

        // Dataset Info view
        if (get("dsTotal")) get("dsTotal").textContent = Number(data.total || 0).toLocaleString("en-IN");
        if (get("dsModelType")) get("dsModelType").textContent = data.model_type || "Pipeline";
        if (get("dsAccuracy")) get("dsAccuracy").textContent = accText;
        if (get("dsFeatureCount")) get("dsFeatureCount").textContent = data.feature_count || 30;
        renderFeatureTags(data.features || []);

        // Tables & Charts
        displayTransactions(data.recent || []);
        overviewState.normal = data.normal || 0;
        overviewState.fraud = data.fraud || 0;
        overviewState.source = "Dataset";
        renderOverviewDonut();
        createTrendChart("trendChart", data.trend || [], (c) => { trendChart = c; }, trendChart);
        createTrendChart("analyticsTrendChart", data.trend || [], (c) => { analyticsTrendChart = c; }, analyticsTrendChart);
        createAmountBarChart(data.amount_buckets || { labels: [], safe: [], fraud: [] });

    } catch (error) {
        console.error("Dashboard error:", error);
        showToast("Could not load dashboard data.");
    }
}

function renderFeatureTags(features) {
    const container = get("featureTags");
    if (!container) return;
    container.innerHTML = features
        .map((f) => `<span class="feature-tag">${f}</span>`)
        .join("");
}

function displayTransactions(transactions) {
    const table = get("transactions");
    if (!table) return;

    if (transactions.length === 0) {
        table.innerHTML = `<tr><td colspan="4">No transaction records available</td></tr>`;
        return;
    }

    table.innerHTML = transactions.map((item) => {
        const isFraud = item.status === "Fraud";
        return `
            <tr>
                <td>#${item.id}</td>
                <td>${Number(item.time || 0).toFixed(2)}</td>
                <td>${formatAmount(item.amount)}</td>
                <td>
                    <span class="status ${isFraud ? "fraud" : "safe"}">
                        ${isFraud ? "Fraud" : "Safe"}
                    </span>
                </td>
            </tr>
        `;
    }).join("");
}

// ------------------------------------------
// CHARTS
// ------------------------------------------
const overviewState = {
    normal: 0,
    fraud: 0,
    source: "Dataset",
    logScale: true
};

function renderOverviewDonut() {
    const { normal, fraud, source, logScale } = overviewState;
    const total = normal + fraud;
    const fraudPct = total > 0 ? (fraud / total) * 100 : 0;
    const safePct = total > 0 ? (normal / total) * 100 : 0;

    if (get("overviewSourceChip")) get("overviewSourceChip").textContent = source;
    if (get("toggleDonutScaleBtn")) {
        get("toggleDonutScaleBtn").textContent = logScale ? "Log Scale" : "Exact Scale";
    }
    if (get("donutCenterValue")) get("donutCenterValue").textContent = `${fraudPct.toFixed(2)}%`;
    if (get("donutCenterLabel")) get("donutCenterLabel").textContent = `${total.toLocaleString("en-IN")} Total`;
    if (get("normalCount")) get("normalCount").textContent = `${normal.toLocaleString("en-IN")} (${safePct.toFixed(2)}%)`;
    if (get("fraudCount")) get("fraudCount").textContent = `${fraud.toLocaleString("en-IN")} (${fraudPct.toFixed(2)}%)`;

    createDonutChart(normal, fraud, logScale);
}

function createDonutChart(normal, fraud, logScale = true) {
    const canvas = get("donutChart");
    if (!canvas || typeof Chart === "undefined") return;
    if (donutChart) donutChart.destroy();

    const realValues = [normal, fraud];
    const total = normal + fraud;
    const plotValues = logScale
        ? [normal > 0 ? Math.log10(normal + 1) : 0, fraud > 0 ? Math.log10(fraud + 1) : 0]
        : realValues;

    donutChart = new Chart(canvas, {
        type: "doughnut",
        data: {
            labels: ["Legitimate", "Fraudulent"],
            datasets: [{
                data: plotValues,
                backgroundColor: ["#1fe39b", "#ff4567"],
                borderColor: "#0d1636",
                borderWidth: 3,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "70%",
            plugins: {
                legend: {
                    position: "bottom",
                    labels: { color: "#c5c9d8", padding: 16 }
                },
                tooltip: {
                    callbacks: {
                        label: (ctx) => {
                            const count = realValues[ctx.dataIndex] || 0;
                            const pct = total > 0 ? ((count / total) * 100).toFixed(2) : "0.00";
                            return ` ${ctx.label}: ${count.toLocaleString("en-IN")} (${pct}%)`;
                        }
                    }
                }
            }
        }
    });
}

function createTrendChart(canvasId, values, setRef, existingChart) {
    const canvas = get(canvasId);
    if (!canvas || typeof Chart === "undefined") return;
    if (existingChart) existingChart.destroy();

    const chart = new Chart(canvas, {
        type: "line",
        data: {
            labels: values.map((_, idx) => `Period ${idx + 1}`),
            datasets: [{
                label: "Fraud Cases",
                data: values,
                borderColor: "#a76bff",
                backgroundColor: "rgba(167, 107, 255, 0.16)",
                fill: true,
                tension: 0.38,
                pointRadius: 4,
                pointBackgroundColor: "#a76bff"
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { labels: { color: "#c5c9d8" } }
            },
            scales: {
                x: {
                    ticks: { color: "#9ba2b8" },
                    grid: { color: "rgba(255,255,255,0.05)" }
                },
                y: {
                    beginAtZero: true,
                    ticks: { color: "#9ba2b8" },
                    grid: { color: "rgba(255,255,255,0.05)" }
                }
            }
        }
    });
    setRef(chart);
}

function createAmountBarChart(buckets) {
    const canvas = get("amountBarChart");
    if (!canvas || typeof Chart === "undefined") return;
    if (amountBarChart) amountBarChart.destroy();

    amountBarChart = new Chart(canvas, {
        type: "bar",
        data: {
            labels: buckets.labels || [],
            datasets: [
                {
                    label: "Safe (log scale)",
                    data: buckets.safe || [],
                    backgroundColor: "rgba(31, 227, 155, 0.75)",
                    borderRadius: 6
                },
                {
                    label: "Fraud (log scale)",
                    data: buckets.fraud || [],
                    backgroundColor: "rgba(255, 69, 103, 0.85)",
                    borderRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { labels: { color: "#c5c9d8" } }
            },
            scales: {
                x: {
                    ticks: { color: "#9ba2b8" },
                    grid: { color: "rgba(255,255,255,0.05)" }
                },
                y: {
                    type: "logarithmic",
                    ticks: { color: "#9ba2b8" },
                    grid: { color: "rgba(255,255,255,0.05)" }
                }
            }
        }
    });
}

// ------------------------------------------
// LIVE SINGLE TRANSACTION DETECTION
// ------------------------------------------
function buildPCAInputs() {
    const grid = get("pcaInputsGrid");
    if (!grid) return;

    let html = "";
    for (let i = 1; i <= 28; i++) {
        html += `
            <div class="pca-field">
                <label for="inputV${i}">V${i}</label>
                <input type="number" step="any" id="inputV${i}" value="0">
            </div>
        `;
    }
    grid.innerHTML = html;
}

async function loadSampleTransaction(type) {
    try {
        const res = await fetch(`/api/sample-transaction?type=${type}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to load sample");

        const tx = data.transaction;
        get("inputTime").value = tx.Time ?? 0;
        get("inputAmount").value = tx.Amount ?? 0;
        for (let i = 1; i <= 28; i++) {
            const el = get(`inputV${i}`);
            if (el) el.value = tx[`V${i}`] ?? 0;
        }
        showToast(`Loaded real ${type.toUpperCase()} sample from dataset.`);
    } catch (err) {
        showToast(err.message);
    }
}

function resetSingleForm() {
    get("inputTime").value = 0;
    get("inputAmount").value = 0;
    for (let i = 1; i <= 28; i++) {
        const el = get(`inputV${i}`);
        if (el) el.value = 0;
    }
    const ring = get("liveVerdictRing");
    ring.classList.remove("fraud", "safe");
    get("liveVerdictIcon").textContent = "🛡️";
    get("liveVerdictText").textContent = "READY TO SCAN";
    get("liveRiskScore").textContent = "--%";
    get("liveBadge").textContent = "Ready";
    get("liveMetaAmount").textContent = "--";
    get("liveMetaTime").textContent = "--";
}

async function submitSinglePrediction(e) {
    e.preventDefault();

    const payload = {
        Time: parseFloat(get("inputTime").value || 0),
        Amount: parseFloat(get("inputAmount").value || 0)
    };
    for (let i = 1; i <= 28; i++) {
        payload[`V${i}`] = parseFloat(get(`inputV${i}`).value || 0);
    }

    get("liveBadge").textContent = "Scanning...";

    try {
        const res = await fetch("/api/predict-single", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Prediction failed");

        const isFraud = data.status === "Fraud";
        const ring = get("liveVerdictRing");
        ring.classList.remove("fraud", "safe");
        ring.classList.add(isFraud ? "fraud" : "safe");

        get("liveVerdictIcon").textContent = isFraud ? "🚨" : "✅";
        get("liveVerdictText").textContent = isFraud ? "FRAUD DETECTED" : "TRANSACTION SAFE";
        get("liveRiskScore").textContent = `${Number(data.risk).toFixed(2)}%`;
        get("liveBadge").textContent = data.status;
        get("liveMetaAmount").textContent = formatAmount(data.amount);
        get("liveMetaTime").textContent = `${Number(data.time).toFixed(2)}s`;

        showToast(`Scan complete: ${data.status} (${Number(data.risk).toFixed(2)}% risk)`);
    } catch (err) {
        get("liveBadge").textContent = "Error";
        showToast(err.message);
    }
}

// ------------------------------------------
// BATCH CSV UPLOAD
// ------------------------------------------
async function uploadCSV() {
    const fileInput = get("csv");
    const file = fileInput.files[0];

    if (!file) {
        showToast("Please select a CSV file first.");
        return;
    }

    if (!file.name.toLowerCase().endsWith(".csv")) {
        showToast("Please upload a CSV file.");
        return;
    }

    const summary = get("uploadSummary");
    const resultBox = get("result");

    summary.textContent = "Analyzing...";
    resultBox.textContent = "Processing...";
    get("risk").textContent = "--";
    get("note").textContent = "Analyzing uploaded CSV transactions...";

    const formData = new FormData();
    formData.append("file", file);

    try {
        const response = await fetch("/api/predict", {
            method: "POST",
            body: formData
        });
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Prediction failed");
        }

        summary.textContent = `${data.total} rows · ${data.fraud} fraud · ${data.safe} safe`;
        resultBox.textContent = `${data.fraud} Fraudulent`;

        const fraudPercentage = data.total > 0 ? (data.fraud / data.total) * 100 : 0;
        get("risk").textContent = fraudPercentage.toFixed(2) + "%";
        get("dashVerdictIcon").textContent = data.fraud > 0 ? "⚠️" : "✅";
        get("note").textContent = data.fraud > 0
            ? "Potential fraud detected. Review flagged rows below."
            : "No fraudulent transactions detected in this upload.";

        displayPredictionResults(data.results || []);
        overviewState.normal = data.safe || 0;
        overviewState.fraud = data.fraud || 0;
        overviewState.source = "Last Batch";
        renderOverviewDonut();
        switchView("dashboard");
        showToast("CSV analysis completed successfully.");
    } catch (error) {
        console.error("Prediction error:", error);
        summary.textContent = "Failed";
        resultBox.textContent = "Prediction Error";
        get("note").textContent = error.message;
        showToast(error.message);
    } finally {
        fileInput.value = "";
    }
}

function displayPredictionResults(results) {
    const table = get("transactions");
    if (!table) return;

    if (results.length === 0) {
        table.innerHTML = `<tr><td colspan="4">No prediction results available</td></tr>`;
        return;
    }

    table.innerHTML = results.slice(0, 100).map((item) => {
        const isFraud = item.status === "Fraud";
        return `
            <tr>
                <td>#${item.row}</td>
                <td>${item.time !== undefined ? Number(item.time).toFixed(2) : "--"}</td>
                <td>${formatAmount(item.amount)}</td>
                <td>
                    <span class="status ${isFraud ? "fraud" : "safe"}">
                        ${isFraud ? "Fraud" : "Safe"}
                    </span>
                    <small style="color:#98a6d4;margin-left:6px;">${Number(item.risk || 0).toFixed(2)}%</small>
                </td>
            </tr>
        `;
    }).join("");
}

// ------------------------------------------
// TRANSACTIONS EXPLORER
// ------------------------------------------
const txState = {
    page: 1,
    totalPages: 1,
    status: "all"
};

async function loadTransactionsExplorer() {
    const tbody = get("txExplorerBody");
    if (!tbody) return;

    const params = new URLSearchParams({
        page: txState.page,
        per_page: 25,
        status: txState.status,
        sort: get("txSortSelect")?.value || "latest"
    });

    const minVal = get("txMinAmount")?.value;
    const maxVal = get("txMaxAmount")?.value;
    if (minVal !== "" && minVal !== undefined) params.set("min_amount", minVal);
    if (maxVal !== "" && maxVal !== undefined) params.set("max_amount", maxVal);

    try {
        const res = await fetch(`/api/transactions?${params.toString()}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to load transactions");

        txState.page = data.page;
        txState.totalPages = data.total_pages;

        get("txMatchingCount").textContent = `${Number(data.total_matching).toLocaleString("en-IN")} Matching`;
        get("txPageInfo").textContent = `Page ${data.page} of ${data.total_pages}`;
        get("txPrevBtn").disabled = data.page <= 1;
        get("txNextBtn").disabled = data.page >= data.total_pages;

        if (!data.items || data.items.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5">No transactions match the current filters.</td></tr>`;
            return;
        }

        tbody.innerHTML = data.items.map((item) => {
            const isFraud = item.status === "Fraud";
            return `
                <tr>
                    <td class="mono">#${item.id}</td>
                    <td class="mono">${Number(item.time || 0).toFixed(2)}</td>
                    <td class="mono">${formatAmount(item.amount)}</td>
                    <td>
                        <span class="status ${isFraud ? "fraud" : "safe"}">
                            ${item.status}
                        </span>
                    </td>
                    <td>
                        <button type="button" class="btn-ghost" onclick="inspectTransaction(${item.id})">🔍 Inspect</button>
                    </td>
                </tr>
            `;
        }).join("");
    } catch (err) {
        tbody.innerHTML = `<tr><td colspan="5">Error loading transactions.</td></tr>`;
        showToast(err.message);
    }
}

async function inspectTransaction(rowId) {
    try {
        const res = await fetch(`/api/sample-transaction?id=${rowId}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Could not load transaction");

        const tx = data.transaction;
        get("inputTime").value = tx.Time ?? 0;
        get("inputAmount").value = tx.Amount ?? 0;
        for (let i = 1; i <= 28; i++) {
            const el = get(`inputV${i}`);
            if (el) el.value = tx[`V${i}`] ?? 0;
        }
        switchView("detection");
        get("singlePredictForm").dispatchEvent(new Event("submit"));
    } catch (err) {
        showToast(err.message);
    }
}

// ------------------------------------------
// AGENTIC AI COPILOT & SUMMARY HISTORY
// ------------------------------------------
const AGENT_HISTORY_KEY = "sentinelpay_agent_summaries";
let latestAgentReport = null;

function escapeHtml(str) {
    return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function getAgentHistory() {
    try {
        const parsed = JSON.parse(localStorage.getItem(AGENT_HISTORY_KEY) || "[]");
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveAgentSummary(entry) {
    const history = getAgentHistory();
    history.unshift(entry);
    const trimmed = history.slice(0, 15);
    try {
        localStorage.setItem(AGENT_HISTORY_KEY, JSON.stringify(trimmed));
    } catch {
        // Ignore storage quota errors
    }
    renderAgentHistory();
}

function renderAgentHistory() {
    const listEl = get("agentHistoryList");
    const countEl = get("agentHistoryCount");
    if (!listEl) return;

    const history = getAgentHistory();
    if (countEl) countEl.textContent = `${history.length} Saved`;

    if (history.length === 0) {
        listEl.innerHTML = `<p class="muted-hint">Run the agent or use the voice assistant to record investigation summaries here.</p>`;
        return;
    }

    listEl.innerHTML = history.map((item, idx) => `
        <div class="agent-history-item">
            <div class="agent-history-head">
                <div class="btn-row" style="justify-content:flex-start;">
                    <span class="action-badge ${escapeHtml(item.action_code)}">${escapeHtml(item.action_code)}</span>
                    <span class="chip">${escapeHtml((item.mode || "audit").toUpperCase())}</span>
                    <span class="chip">${escapeHtml((item.lang || "en").toUpperCase())}</span>
                </div>
                <span class="mono">${escapeHtml(item.timestamp || "")}</span>
            </div>
            <div class="agent-history-prompt">Prompt: “${escapeHtml(item.prompt || "")}”</div>
            <div class="agent-history-summary">${escapeHtml(item.summary || "")}</div>
            <div class="agent-history-actions">
                <button type="button" class="btn-ghost" onclick="speakHistorySummary(${idx})">🔊 Speak</button>
                <button type="button" class="btn-secondary" onclick="copyHistorySummary(${idx})">📋 Copy</button>
                ${item.target_id ? `<button type="button" class="btn-secondary" onclick="inspectTransaction(${Number(item.target_id)})">🔍 #${Number(item.target_id)}</button>` : ""}
            </div>
        </div>
    `).join("");
}

function renderSummaryHighlights(data) {
    const box = get("agentSummaryHighlights");
    if (!box) return;

    const chips = [
        `Mode: ${(data.mode || "audit").toUpperCase()}`,
        `Lang: ${(data.language || currentLang).toUpperCase()}`,
        `Action: ${data.action_code || "DONE"}`
    ];
    if (data.target_transaction) {
        chips.push(`Tx: #${data.target_transaction.id}`);
        chips.push(`Risk: ${Number(data.target_transaction.risk || 0).toFixed(2)}%`);
        chips.push(`Amount: ${formatAmount(data.target_transaction.amount)}`);
    }
    if (data.anomalies && data.anomalies.length > 0) {
        chips.push(`Top Anomaly: ${data.anomalies[0].feature} (${data.anomalies[0].value})`);
    }
    box.innerHTML = chips.map((c) => `<span class="chip">${escapeHtml(c)}</span>`).join("");
}

function speakHistorySummary(idx) {
    const item = getAgentHistory()[idx];
    if (!item || !item.summary) return;
    if (typeof voiceSpeak === "function") {
        voiceSetReply(item.summary);
        voiceSpeak(item.summary);
    }
}

async function copyText(text) {
    if (!text) return;
    try {
        await navigator.clipboard.writeText(text);
        showToast("Summary copied to clipboard.");
    } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        showToast("Summary copied.");
    }
}

function copyHistorySummary(idx) {
    const item = getAgentHistory()[idx];
    if (item && item.summary) copyText(item.summary);
}

function downloadLatestReport() {
    if (!latestAgentReport) {
        showToast("Run the agent first to generate a report.");
        return;
    }
    const r = latestAgentReport;
    const lines = [
        "SENTINELPAY — AGENTIC AI INVESTIGATION REPORT",
        `Timestamp : ${r.timestamp}`,
        `Language  : ${(r.lang || "en").toUpperCase()}`,
        `Mode      : ${(r.mode || "audit").toUpperCase()}`,
        `Prompt    : ${r.prompt}`,
        `Action    : ${r.action_code} (${r.action_label || ""})`,
        "",
        "SUMMARY:",
        r.summary,
        "",
        "REASONING TRACE:",
        ...(r.steps || []).map((s, i) => `  ${i + 1}. [${s.phase}] ${s.tool || "planner"}: ${s.detail || s.observation || ""}`)
    ];
    if (r.anomalies && r.anomalies.length > 0) {
        lines.push("", "TOP ANOMALOUS FEATURES:");
        r.anomalies.forEach((a) => lines.push(`  - ${a.feature}: ${a.value}`));
    }
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `agent_summary_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Downloaded agent summary report.");
}

async function runAgent(promptText) {
    const prompt = (promptText || get("agentPromptInput")?.value || "").trim();
    if (!prompt) {
        showToast("Enter a prompt or select a mission.");
        return;
    }

    const stepsList = get("agentStepsList");
    const modeChip = get("agentModeChip");
    const actionBadge = get("agentActionBadge");
    const summaryEl = get("agentSummaryText");
    const anomaliesBox = get("agentAnomaliesBox");
    const targetActions = get("agentTargetActions");

    modeChip.textContent = "Running...";
    stepsList.innerHTML = `<p class="muted-hint">Agent planning and executing tools...</p>`;
    anomaliesBox.innerHTML = "";
    targetActions.innerHTML = "";

    try {
        const res = await fetch("/api/agent", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt, lang: currentLang })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Agent execution failed");

        modeChip.textContent = (data.mode || "audit").toUpperCase();
        actionBadge.textContent = data.action_code || "DONE";
        actionBadge.className = `action-badge ${data.action_code || ""}`;
        summaryEl.textContent = data.summary || "";
        renderSummaryHighlights(data);

        const timestamp = new Date().toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });
        latestAgentReport = {
            prompt,
            lang: data.language || currentLang,
            mode: data.mode || "audit",
            action_code: data.action_code || "DONE",
            action_label: data.action_label || "",
            summary: data.summary || "",
            steps: data.steps || [],
            anomalies: data.anomalies || [],
            target_id: data.target_transaction ? data.target_transaction.id : null,
            timestamp
        };
        if (data.summary) {
            saveAgentSummary(latestAgentReport);
        }

        stepsList.innerHTML = (data.steps || []).map((step, idx) => `
            <div class="agent-step-card phase-${step.phase}">
                <div class="agent-step-head">
                    <span>Step ${idx + 1} · ${step.phase}</span>
                    <span>${step.tool || "planner"}</span>
                </div>
                <div>${step.detail || step.observation || ""}</div>
            </div>
        `).join("");

        if (data.anomalies && data.anomalies.length > 0) {
            const maxMag = Math.max(...data.anomalies.map((a) => a.magnitude), 1);
            anomaliesBox.innerHTML = `<h4 style="font-size:13px;color:#a7b8ff;margin-bottom:4px;">Top Anomalous PCA Features</h4>` +
                data.anomalies.map((a) => {
                    const pct = Math.min(100, Math.round((a.magnitude / maxMag) * 100));
                    return `
                        <div class="anomaly-row">
                            <span class="mono">${a.feature}</span>
                            <div class="anomaly-bar-bg"><div class="anomaly-bar-fill" style="width:${pct}%"></div></div>
                            <span class="mono">${a.value}</span>
                        </div>
                    `;
                }).join("");
        }

        if (data.target_transaction && data.target_transaction.id) {
            targetActions.innerHTML = `
                <button type="button" class="btn-ghost" onclick="inspectTransaction(${data.target_transaction.id})">
                    🔍 Open #${data.target_transaction.id} in Live Scanner →
                </button>
            `;
        }

        if (data.summary && typeof voiceSpeak === "function") {
            voiceSetReply(data.summary);
            if (voiceState.triggeredByVoice) {
                voiceSpeak(data.summary);
                voiceState.triggeredByVoice = false;
            }
        }
    } catch (err) {
        modeChip.textContent = "Error";
        summaryEl.textContent = err.message;
        showToast(err.message);
        voiceState.triggeredByVoice = false;
    }
}

// ------------------------------------------
// ADVANCED MULTILINGUAL VOICE AGENT
// ------------------------------------------
const VOICE_LOCALES = {
    en: "en-IN",
    kn: "kn-IN",
    hi: "hi-IN",
    ta: "ta-IN",
    es: "es-ES",
    fr: "fr-FR",
    ja: "ja-JP"
};

const voiceState = {
    recognition: null,
    listening: false,
    muted: false,
    triggeredByVoice: false
};

function voiceSetStatus(text, mode = "idle") {
    const statusEl = get("voiceStatus");
    const panel = get("voicePanel");
    const fab = get("voiceFabBtn");
    const icon = get("voiceFabIcon");

    if (statusEl) statusEl.textContent = text;
    if (panel) {
        panel.classList.toggle("listening", mode === "listening");
        panel.classList.toggle("speaking", mode === "speaking");
    }
    if (fab) {
        fab.classList.toggle("listening", mode === "listening");
        fab.classList.toggle("speaking", mode === "speaking");
    }
    if (icon) {
        icon.textContent = mode === "listening" ? "🔴" : (mode === "speaking" ? "🔊" : "🎙️");
    }
}

function voiceSetTranscript(text) {
    const el = get("voiceTranscript");
    if (!el) return;
    el.textContent = text ? `“${text}”` : "";
    el.classList.toggle("show", Boolean(text));
}

function voiceSetReply(text) {
    const el = get("voiceReply");
    if (!el) return;
    el.textContent = text || "";
    el.classList.toggle("show", Boolean(text));
}

function voiceStopSpeaking() {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }
    if (!voiceState.listening) {
        voiceSetStatus("Click the mic and speak a command", "idle");
    }
}

function voiceSpeak(text) {
    if (voiceState.muted || !("speechSynthesis" in window) || !text) return;

    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const locale = VOICE_LOCALES[currentLang] || "en-IN";
    utter.lang = locale;
    utter.rate = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const matched = voices.find((v) => v.lang.toLowerCase().startsWith(currentLang))
        || voices.find((v) => v.lang.toLowerCase().startsWith(locale.toLowerCase()));
    if (matched) utter.voice = matched;

    utter.onstart = () => voiceSetStatus("Speaking response...", "speaking");
    utter.onend = () => {
        if (!voiceState.listening) voiceSetStatus("Click the mic and speak a command", "idle");
    };
    utter.onerror = () => {
        if (!voiceState.listening) voiceSetStatus("Click the mic and speak a command", "idle");
    };

    window.speechSynthesis.speak(utter);
}

function handleVoiceCommand(rawText) {
    const text = (rawText || "").trim();
    if (!text) return;
    const lower = text.toLowerCase();

    voiceSetTranscript(text);

    // Language switch voice commands
    const langCommands = [
        { code: "kn", words: ["kannada", "ಕನ್ನಡ"] },
        { code: "hi", words: ["hindi", "हिन्दी", "हिंदी"] },
        { code: "ta", words: ["tamil", "தமிழ்"] },
        { code: "es", words: ["spanish", "español"] },
        { code: "fr", words: ["french", "français"] },
        { code: "ja", words: ["japanese", "日本語"] },
        { code: "en", words: ["english"] }
    ];
    if (lower.includes("switch") || lower.includes("language") || lower.includes("change to")) {
        for (const entry of langCommands) {
            if (entry.words.some((w) => lower.includes(w))) {
                applyLanguage(entry.code);
                const msg = `Switched language to ${entry.code.toUpperCase()}.`;
                voiceSetReply(msg);
                voiceSpeak(msg);
                return;
            }
        }
    }

    // Navigation voice commands
    const navCommands = [
        { view: "dashboard", words: ["dashboard", "home", "overview"] },
        { view: "transactions", words: ["open transactions", "show transactions", "transactions"] },
        { view: "analytics", words: ["open analytics", "show analytics", "analytics"] },
        { view: "detection", words: ["live detection", "live scan", "scanner", "detection"] },
        { view: "dataset", words: ["dataset", "data info", "model info"] },
        { view: "about", words: ["about", "health", "system status"] },
        { view: "agent", words: ["open agent", "copilot", "ai agent"] }
    ];
    for (const cmd of navCommands) {
        if (cmd.words.some((w) => lower.includes(w)) && !lower.includes("audit") && !lower.includes("inspect") && !lower.includes("analyze") && !lower.includes("trend")) {
            switchView(cmd.view);
            const msg = `Opened ${cmd.view}.`;
            voiceSetReply(msg);
            voiceSpeak(msg);
            return;
        }
    }

    // Otherwise run autonomous Agentic AI investigation and speak result
    if (get("agentPromptInput")) get("agentPromptInput").value = text;
    switchView("agent");
    voiceState.triggeredByVoice = true;
    voiceSetStatus("Agent investigating...", "speaking");
    runAgent(text);
}

function toggleVoiceListening() {
    const panel = get("voicePanel");
    if (panel) panel.classList.add("open");

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
        voiceSetStatus("Voice input not supported in this browser. Try Chrome or Edge.", "idle");
        showToast("SpeechRecognition is not supported in this browser.");
        return;
    }

    if (voiceState.listening && voiceState.recognition) {
        voiceState.recognition.stop();
        return;
    }

    voiceStopSpeaking();

    const recognition = new SpeechRec();
    recognition.lang = VOICE_LOCALES[currentLang] || "en-IN";
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    voiceState.recognition = recognition;

    recognition.onstart = () => {
        voiceState.listening = true;
        voiceSetStatus(`Listening (${recognition.lang})...`, "listening");
    };

    recognition.onresult = (event) => {
        let transcript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
        }
        voiceSetTranscript(transcript);
        if (event.results[event.results.length - 1].isFinal) {
            handleVoiceCommand(transcript);
        }
    };

    recognition.onerror = (event) => {
        voiceState.listening = false;
        voiceSetStatus(`Mic error: ${event.error}`, "idle");
    };

    recognition.onend = () => {
        voiceState.listening = false;
        if (!window.speechSynthesis || !window.speechSynthesis.speaking) {
            voiceSetStatus("Click the mic and speak a command", "idle");
        }
    };

    recognition.start();
}

function initVoiceAgent() {
    const fab = get("voiceFabBtn");
    const panel = get("voicePanel");
    const closeBtn = get("voiceCloseBtn");
    const muteBtn = get("voiceMuteBtn");
    const stopBtn = get("voiceStopSpeakBtn");
    const agentVoiceBtn = get("agentVoiceBtn");

    if (fab) {
        fab.addEventListener("click", () => {
            if (panel && !panel.classList.contains("open")) {
                panel.classList.add("open");
            }
            toggleVoiceListening();
        });
    }

    if (agentVoiceBtn) {
        agentVoiceBtn.addEventListener("click", toggleVoiceListening);
    }

    if (closeBtn && panel) {
        closeBtn.addEventListener("click", () => panel.classList.remove("open"));
    }

    if (muteBtn) {
        muteBtn.addEventListener("click", () => {
            voiceState.muted = !voiceState.muted;
            muteBtn.textContent = voiceState.muted ? "🔇" : "🔊";
            if (voiceState.muted) voiceStopSpeaking();
            showToast(voiceState.muted ? "Voice reply muted." : "Voice reply enabled.");
        });
    }

    if (stopBtn) {
        stopBtn.addEventListener("click", voiceStopSpeaking);
    }

    document.querySelectorAll(".voice-tip").forEach((btn) => {
        btn.addEventListener("click", () => {
            handleVoiceCommand(btn.dataset.vcmd);
        });
    });
}

// ------------------------------------------
// ABOUT / HEALTH
// ------------------------------------------
async function loadHealth() {
    const container = get("healthDetails");
    if (!container) return;

    try {
        const res = await fetch("/api/health");
        const data = await res.json();
        container.innerHTML = `
            <div class="health-item"><small>Backend Status</small><strong>🟢 ${data.status}</strong></div>
            <div class="health-item"><small>Model Loaded</small><strong>${data.model_loaded ? "✅ Yes" : "❌ No"}</strong></div>
            <div class="health-item"><small>Dataset Present</small><strong>${data.dataset_exists ? "✅ Yes" : "❌ No"}</strong></div>
            <div class="health-item"><small>Model Artifact</small><strong>${data.model_exists ? "✅ Yes" : "❌ No"}</strong></div>
        `;
    } catch (err) {
        container.innerHTML = `<p style="color:#ff4567;">Unable to reach /api/health</p>`;
    }
}

// ------------------------------------------
// INIT
// ------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    buildPCAInputs();
    applyLanguage(currentLang);

    const langSelect = get("langSelect");
    if (langSelect) {
        langSelect.addEventListener("change", (e) => {
            applyLanguage(e.target.value);
            showToast(`Language switched to ${e.target.options[e.target.selectedIndex].text}`);
        });
    }

    const agentForm = get("agentForm");
    if (agentForm) {
        agentForm.addEventListener("submit", (e) => {
            e.preventDefault();
            runAgent();
        });
    }

    document.querySelectorAll(".agent-mission").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (get("agentPromptInput")) get("agentPromptInput").value = btn.dataset.prompt;
            runAgent(btn.dataset.prompt);
        });
    });

    const fileInput = get("csv");
    if (fileInput) fileInput.addEventListener("change", uploadCSV);

    const form = get("singlePredictForm");
    if (form) form.addEventListener("submit", submitSinglePrediction);

    const safeBtn = get("loadSafeSampleBtn");
    if (safeBtn) safeBtn.addEventListener("click", () => loadSampleTransaction("safe"));

    const fraudBtn = get("loadFraudSampleBtn");
    if (fraudBtn) fraudBtn.addEventListener("click", () => loadSampleTransaction("fraud"));

    const resetBtn = get("resetSingleBtn");
    if (resetBtn) resetBtn.addEventListener("click", resetSingleForm);

    const refreshHealthBtn = get("refreshHealthBtn");
    if (refreshHealthBtn) refreshHealthBtn.addEventListener("click", loadHealth);

    const toggleDonutScaleBtn = get("toggleDonutScaleBtn");
    if (toggleDonutScaleBtn) {
        toggleDonutScaleBtn.addEventListener("click", () => {
            overviewState.logScale = !overviewState.logScale;
            renderOverviewDonut();
        });
    }

    // Transactions Explorer controls
    document.querySelectorAll("#txStatusPills .tx-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
            document.querySelectorAll("#txStatusPills .tx-pill").forEach((p) => p.classList.remove("active"));
            pill.classList.add("active");
            txState.status = pill.dataset.status;
            txState.page = 1;
            loadTransactionsExplorer();
        });
    });

    if (get("txApplyBtn")) {
        get("txApplyBtn").addEventListener("click", () => {
            txState.page = 1;
            loadTransactionsExplorer();
        });
    }

    if (get("txSortSelect")) {
        get("txSortSelect").addEventListener("change", () => {
            txState.page = 1;
            loadTransactionsExplorer();
        });
    }

    if (get("txResetBtn")) {
        get("txResetBtn").addEventListener("click", () => {
            txState.status = "all";
            txState.page = 1;
            get("txMinAmount").value = "";
            get("txMaxAmount").value = "";
            get("txSortSelect").value = "latest";
            document.querySelectorAll("#txStatusPills .tx-pill").forEach((p) => {
                p.classList.toggle("active", p.dataset.status === "all");
            });
            loadTransactionsExplorer();
        });
    }

    if (get("txPrevBtn")) {
        get("txPrevBtn").addEventListener("click", () => {
            if (txState.page > 1) {
                txState.page -= 1;
                loadTransactionsExplorer();
            }
        });
    }

    if (get("txNextBtn")) {
        get("txNextBtn").addEventListener("click", () => {
            if (txState.page < txState.totalPages) {
                txState.page += 1;
                loadTransactionsExplorer();
            }
        });
    }

    loadDashboard();
    loadHealth();
    initVoiceAgent();
    renderAgentHistory();

    if (get("agentSpeakSummaryBtn")) {
        get("agentSpeakSummaryBtn").addEventListener("click", () => {
            const text = get("agentSummaryText")?.textContent || "";
            if (!text || text === "Waiting for investigation...") {
                showToast("Run the agent first to get a summary.");
                return;
            }
            if (typeof voiceSpeak === "function") {
                voiceSetReply(text);
                voiceSpeak(text);
            }
        });
    }

    if (get("agentCopySummaryBtn")) {
        get("agentCopySummaryBtn").addEventListener("click", () => {
            const text = latestAgentReport ? latestAgentReport.summary : "";
            if (!text) {
                showToast("Run the agent first to get a summary.");
                return;
            }
            copyText(text);
        });
    }

    if (get("agentDownloadSummaryBtn")) {
        get("agentDownloadSummaryBtn").addEventListener("click", downloadLatestReport);
    }

    if (get("agentClearHistoryBtn")) {
        get("agentClearHistoryBtn").addEventListener("click", () => {
            localStorage.removeItem(AGENT_HISTORY_KEY);
            renderAgentHistory();
            showToast("Agent summary history cleared.");
        });
    }
});
