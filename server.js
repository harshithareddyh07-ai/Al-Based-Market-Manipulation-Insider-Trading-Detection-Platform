import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'db.json');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ==========================================================================
// Database Seed Data
// ==========================================================================
const seedAlerts = [
  {
    id: "ALRT-8924",
    timestamp: "2026-05-25 10:14:22",
    ticker: "TSLA",
    type: "Wash Trading",
    severity: "CRITICAL",
    volume: "142,500 SHARES",
    value: "$28.4M",
    score: 96.8,
    status: "UNRESOLVED",
    suspect: "Alpha-Quantum HFT & Apex brokerage",
    reasoning: "High-frequency circular trades matching size, price, and seconds millisecond latency between accounts under shared beneficial ownership (Sub-Account 409 and 412). Zero net economic position change detected."
  },
  {
    id: "ALRT-8919",
    timestamp: "2026-05-25 09:41:05",
    ticker: "NVDA",
    type: "Insider Trading",
    severity: "CRITICAL",
    volume: "85,000 SHARES",
    value: "$76.5M",
    score: 94.2,
    status: "INVESTIGATING",
    suspect: "Cynthia Vance (VP Strategy) & Miller Trust",
    reasoning: "Large-scale short position executed via offshore brokerage 48 hours prior to unannounced product delay statement. Trade deviates 4.8 standard deviations from the suspect's 3-year historical transaction profile."
  },
  {
    id: "ALRT-8894",
    timestamp: "2026-05-25 08:32:00",
    ticker: "AAPL",
    type: "Spoofing Wall",
    severity: "HIGH",
    volume: "1,200,000 SHARES",
    value: "$222.0M",
    score: 89.5,
    status: "INVESTIGATING",
    suspect: "HFT Liquidities LLC",
    reasoning: "Repeated placement of massive sell orders (1.2M shares total) at $185.50 (just above bid-ask spread) followed by instantaneous cancellations within 12ms once price dropped, facilitating accumulation at lower price."
  },
  {
    id: "ALRT-8871",
    timestamp: "2026-05-24 15:45:10",
    ticker: "AMZN",
    type: "Pump & Dump",
    severity: "HIGH",
    volume: "350,000 SHARES",
    value: "$63.0M",
    score: 87.1,
    status: "RESOLVED",
    suspect: "Syndicate 12 (Social Channels + Retail Ring)",
    reasoning: "Coordinated social sentiment surge (+420% in 10 mins) paired with aggressive retail options sweep, followed by rapid liquidation of long positions by primary seed accounts."
  }
];

const seedStocks = {
  TSLA: [
    { time: "09:30", price: 195.20, volume: 45, anomaly: null },
    { time: "10:00", price: 195.80, volume: 55, anomaly: null },
    { time: "10:30", price: 198.40, volume: 380, anomaly: { type: "Wash Trading Detected", desc: "Circular wash loop: 142k shares traded within 8ms with 0% net ownership change. AI Score: 96.8%" } },
    { time: "11:00", price: 197.90, volume: 90, anomaly: null },
    { time: "11:30", price: 196.50, volume: 75, anomaly: null },
    { time: "12:00", price: 196.10, volume: 60, anomaly: null },
    { time: "12:30", price: 195.80, volume: 45, anomaly: null },
    { time: "13:00", price: 196.30, volume: 50, anomaly: null },
    { time: "13:30", price: 197.00, volume: 65, anomaly: null },
    { time: "14:00", price: 197.20, volume: 70, anomaly: null },
    { time: "14:30", price: 196.80, volume: 55, anomaly: null },
    { time: "15:00", price: 196.40, volume: 60, anomaly: null },
    { time: "15:30", price: 196.90, volume: 110, anomaly: null },
    { time: "16:00", price: 197.50, volume: 140, anomaly: null }
  ],
  NVDA: [
    { time: "09:30", price: 902.50, volume: 75, anomaly: null },
    { time: "10:00", price: 903.20, volume: 80, anomaly: null },
    { time: "10:30", price: 904.00, volume: 95, anomaly: null },
    { time: "11:00", price: 906.50, volume: 110, anomaly: null },
    { time: "11:30", price: 905.80, volume: 85, anomaly: null },
    { time: "12:00", price: 902.10, volume: 600, anomaly: { type: "Insider Accumulation", desc: " Miller Trust massive pre-announcement short execution (85k shares). AI Score: 94.2%" } },
    { time: "12:30", price: 885.00, volume: 950, anomaly: { type: "Market Crash / Announcement", desc: "Official product delay announced to public. Stock plummeted 2.5%." } },
    { time: "13:00", price: 882.20, volume: 410, anomaly: null },
    { time: "13:30", price: 883.90, volume: 180, anomaly: null },
    { time: "14:00", price: 885.50, volume: 150, anomaly: null },
    { time: "14:30", price: 887.10, volume: 130, anomaly: null },
    { time: "15:00", price: 886.80, volume: 115, anomaly: null },
    { time: "15:30", price: 888.20, volume: 190, anomaly: null },
    { time: "16:00", price: 889.50, volume: 220, anomaly: null }
  ],
  AAPL: [
    { time: "09:30", price: 184.20, volume: 90, anomaly: null },
    { time: "10:00", price: 183.90, volume: 950, anomaly: { type: "Spoofing Wall", desc: "1.2M phantom sell-orders placed/cancelled within 12ms to suppress price. AI Score: 89.5%" } },
    { time: "10:30", price: 182.10, volume: 820, anomaly: null },
    { time: "11:00", price: 182.80, volume: 210, anomaly: null },
    { time: "11:30", price: 183.40, volume: 130, anomaly: null },
    { time: "12:00", price: 183.90, volume: 90, anomaly: null },
    { time: "12:30", price: 184.10, volume: 85, anomaly: null },
    { time: "13:00", price: 184.50, volume: 95, anomaly: null },
    { time: "13:30", price: 184.80, volume: 110, anomaly: null },
    { time: "14:00", price: 185.20, volume: 125, anomaly: null },
    { time: "14:30", price: 185.00, volume: 105, anomaly: null },
    { time: "15:00", price: 185.30, volume: 140, anomaly: null },
    { time: "15:30", price: 185.70, volume: 210, anomaly: null },
    { time: "16:00", price: 186.10, volume: 280, anomaly: null }
  ]
};

const seedNetwork = {
  nodes: [
    { id: "Aegis", label: "Aegis Core Engine", type: "system", x: 400, y: 250, details: "Central Monitoring System" },
    { id: "Cynthia", label: "Cynthia Vance", type: "executive", role: "VP Strategy (NVDA)", x: 250, y: 150, details: "Access to confidential delay schedule. Executed trades via broker." },
    { id: "MillerTrust", label: "Miller Trust", type: "shell", role: "Offshore Fund (Cayman)", x: 180, y: 300, details: "Entities linked to Vance family trust. Received $4.2M wire." },
    { id: "DavidBroker", label: "David Miller", type: "broker", role: "Lead Trader (Apex)", x: 380, y: 110, details: "Executed rapid derivative short orders for Cynthia Vance." },
    { id: "HFT_Liquid", label: "HFT Liquidities LLC", type: "hft", role: "High-Frequency Firm", x: 550, y: 150, details: "Identified orchestrator of AAPL spoofing patterns." },
    { id: "RetailCore", label: "Sub-Account 409", type: "account", role: "Wash Trading Leg A", x: 620, y: 280, details: "Direct counterparty to circular stock sweeps in TSLA." },
    { id: "RetailCounter", label: "Sub-Account 412", type: "account", role: "Wash Trading Leg B", x: 500, y: 380, details: "Originating entity under Alpha-Quantum control." }
  ],
  links: [
    { source: "Cynthia", target: "DavidBroker", type: "Encrypted Calls", weight: 9.2, color: "#EF4444" },
    { source: "Cynthia", target: "MillerTrust", type: "Beneficial Owner", weight: 9.8, color: "#EF4444" },
    { source: "DavidBroker", target: "MillerTrust", type: "Trade Execution", weight: 8.5, color: "#F59E0B" },
    { source: "HFT_Liquid", target: "Aegis", type: "Spoofing Vector", weight: 7.9, color: "#F59E0B" },
    { source: "RetailCore", target: "RetailCounter", type: "Wash Trade Loop", weight: 9.9, color: "#EF4444" },
    { source: "RetailCore", target: "Aegis", type: "Anomalous Traffic", weight: 6.5, color: "#3B82F6" },
    { source: "RetailCounter", target: "Aegis", type: "Anomalous Traffic", weight: 6.5, color: "#3B82F6" }
  ]
};

const chatbotResponses = {
  tsla: `### 🚨 Audit Report: TSLA Anomaly on 2026-05-25

**Overview**: An extreme high-frequency **Wash Trading** loop was captured in TSLA between **10:14:02** and **10:14:08** EST.

#### Key Evidentiary Findings:
1. **Zero Net Economic Change**: Account \`Sub-Account 409\` and \`Sub-Account 412\` transacted **142,500 shares** between each other. The net shift in beneficial ownership at the end of the 6-second window was **exactly 0 shares**.
2. **Timing & Latency**: The average delay between orders was **4.2 milliseconds**, far exceeding human execution speeds. This matches high-frequency algorithmic trade-matching profiles.
3. **Execution Price Correlation**: All trades were executed at exactly **$198.40**, maintaining artificial volume without exposing the HFT firm to market execution risk.

**Conclusion**: High probability of violation under **Exchange Act Section 9(a)(1)** (Wash Sales).
**Recommended Action**: File FINRA SAR immediately. Suspended matching privileges for Apex brokerage.`,

  nvda: `### 🔍 Insider Threat Profile: Cynthia Vance (VP Strategy, NVDA)

**Incident Date**: 2026-05-25 (Trades executed May 23-24)
**Potential Violation**: SEC Rule 10b-5 (Insider Trading)

#### Transaction Timeline:
* **May 23, 14:00**: Board drafts confidential memo detailing a **3-month delay** on the next-gen AI chip architecture.
* **May 23, 16:15**: Cynthia Vance initiates encrypted communication with broker **David Miller** (Apex Trades).
* **May 24, 09:45**: **Miller Trust** (registered in Cayman Islands, beneficial owner: Vance) opens a major short position of **85,000 shares** of NVDA (value: $76.5M).
* **May 25, 12:30**: NVDA public announcement regarding delays. Stock drops **2.5%** within minutes.
* **May 25, 13:00**: Miller Trust closes position, locking in a net profit of **$1,912,500**.

**Divergence Score**: **94.2%** (Historical variance analysis indicates this is 4.8 standard deviations from the executive's average trade size).
**Status**: Case file forwarded to legal division for regulatory referral.`,

  wash: `### 💡 Understanding Wash Trading Patterns

**Definition**: Wash trading is a form of market manipulation in which an investor simultaneously buys and sells the same financial instruments to create misleading, artificial activity in the marketplace.

#### Detection Criteria in AegisMarket AI:
* **Counterparty Linkage**: Mapping beneficial ownership behind accounts. If Account A and Account B are owned by the same holding entity or HFT group, they are flagged.
* **Volume vs Position Divergence**: A high volume of trades paired with static exposure.
* **Micro-second Order Clashing**: Immediate order execution matching outstanding bids from sister accounts within a sub-millisecond threshold.

#### Regulatory Impact:
Wash trading violates **SEC** and **CFTC** regulations as it creates false liquidity, attracting retail investors under false pretenses and leading to artificial pricing.`,

  report: `### 📄 SEC Form 4 Regulatory Draft Preview

Below is the automated intelligence report generated for the **NVDA Insider Trading Case**:

| Field | Detail |
|---|---|
| **Reporting Person** | Vance, Cynthia |
| **Issuer Name** | NVIDIA Corporation (NVDA) |
| **Relationship to Issuer** | Vice President of Strategy |
| **Transaction Date** | May 24, 2026 |
| **Ownership Form** | Indirect (Via Miller Trust, Cayman Islands) |
| **Security Traded** | Common Stock (Short derivative hedge) |
| **Transaction Code** | **S** (Sale / Short Execution) |
| **Quantity Traded** | 85,000 Shares |
| **Price per Share** | $902.10 |
| **SEC Violation Category** | Section 16(b) Short-Swing / Rule 10b-5 Insider Trading |

> **Compliance Note**: This draft has been populated automatically using matching transaction receipts from Apex Brokerage blockchain ledgers. Go to the **Compliance Center** tab to print the fully finalized regulatory envelope.`
};

// ==========================================================================
// Database Initializer (db.json Helper)
// ==========================================================================
const initDatabase = () => {
  if (!fs.existsSync(DB_PATH)) {
    const initialData = {
      alerts: seedAlerts,
      stocks: seedStocks,
      network: seedNetwork
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(initialData, null, 2));
    console.log('[DATABASE] Created active db.json database from seed patterns.');
  }
};

const getDBData = () => {
  initDatabase();
  const fileContent = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(fileContent);
};

const saveDBData = (data) => {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
};

// ==========================================================================
// API Routing System
// ==========================================================================

// GET ALL ALERTS
app.get('/api/alerts', (req, res) => {
  try {
    const data = getDBData();
    res.json(data.alerts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve logs.' });
  }
});

// POST A NEW SIMULATED ALERT
app.post('/api/alerts', (req, res) => {
  try {
    const data = getDBData();
    const newAlert = req.body;
    
    // Add unique parameters if missing
    if (!newAlert.id) {
      newAlert.id = `ALRT-${Math.floor(1000 + Math.random() * 9000)}`;
    }
    if (!newAlert.timestamp) {
      newAlert.timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
    }

    // Prepend to look real-time in alert view
    data.alerts.unshift(newAlert);
    saveDBData(data);
    
    console.log(`[ALERT] Injected new manipulation event: ${newAlert.id} for ${newAlert.ticker}`);
    res.status(201).json(newAlert);
  } catch (error) {
    res.status(500).json({ error: 'Failed to record simulated transaction.' });
  }
});

// GET STOCK DATA
app.get('/api/stocks', (req, res) => {
  try {
    const data = getDBData();
    res.json(data.stocks);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve market points.' });
  }
});

// GET NETWORK DATA
app.get('/api/network', (req, res) => {
  try {
    const data = getDBData();
    res.json(data.network);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch associations map.' });
  }
});

// POST FOR AI CHAT TERMINAL REASONING
app.post('/api/chat', (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'A query command is required.' });
    }

    const cleanQuery = message.toLowerCase().trim();
    let responseText = `### 🤖 Query: "${message}"
I analyzed your search parameters against our L2 tick audit history. No direct transaction logs match this exact pattern in our historical database. 

Please search for pre-indexed audit files, such as:
- **"TSLA"** (Wash trade loop)
- **"NVDA"** (Corporate insider leaks)
- **"Wash Trading"** (Methodology review)
- **"Draft SEC Report"** (Autogen documentation)`;

    if (cleanQuery.includes('tsla') || cleanQuery.includes('tesla')) {
      responseText = chatbotResponses.tsla;
    } else if (cleanQuery.includes('nvda') || cleanQuery.includes('nvidia') || cleanQuery.includes('cynthia') || cleanQuery.includes('vance')) {
      responseText = chatbotResponses.nvda;
    } else if (cleanQuery.includes('wash')) {
      responseText = chatbotResponses.wash;
    } else if (cleanQuery.includes('sec') || cleanQuery.includes('draft') || cleanQuery.includes('report') || cleanQuery.includes('form 4')) {
      responseText = chatbotResponses.report;
    }

    res.json({ response: responseText });
  } catch (error) {
    res.status(500).json({ error: 'Copilot connection failure.' });
  }
});

// Start listening
app.listen(PORT, () => {
  console.log(`\n=============================================================`);
  console.log(`🤖 AEGISMARKET AI CO-PROCESSOR ACTIVE ON PORT: ${PORT}`);
  console.log(`👉 API Endpoint: http://localhost:${PORT}`);
  console.log(`=============================================================\n`);
});
