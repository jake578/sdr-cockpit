// ─── Company Context ──────────────────────────────────────────
export const COMPANY = {
  name: "Financial Cents", industry: "Accounting Practice Management", type: "B2B SaaS",
  arr: 12400000, arrGrowth: 38, employees: 85, salesTeam: 14, csTeam: 6,
  avgDealSize: 18500, avgCycleLength: 42, targetMarket: "CPA firms, bookkeepers, accounting practices",
  hq: "Houston, TX", quarter: "Q2 2026", daysInQuarter: 91, daysElapsed: 27, daysRemaining: 64,
};

// ─── GAINS Scorecard (5 Pillars) ─────────────────────────────
export const GAINS = {
  G: {
    name: "Pipeline Velocity", letter: "G", score: 72, status: "warning",
    metrics: [
      { name: "Pipeline Coverage", value: "3.1x", threshold: "2.5x min", status: "healthy", detail: "$1.68M pipeline vs $540K remaining quota" },
      { name: "Pipeline Aging", value: "2 deals", threshold: "0 past SLA", status: "warning", detail: "2 deals 30+ days past stage avg in Discovery" },
      { name: "TOFU Entry Volume", value: "-8% WoW", threshold: "-20% alert", status: "healthy", detail: "14 new opps this week vs 15 last week" },
      { name: "Deal Velocity", value: "$2.8K/day", threshold: null, status: "healthy", detail: "Pipeline value generated per day" },
    ],
  },
  A: {
    name: "Sales Cycle", letter: "A", score: 68, status: "warning",
    metrics: [
      { name: "Avg Sales Cycle", value: "47 days", threshold: "42 day target", status: "warning", detail: "5 days over target — slowing at Proposal stage" },
      { name: "Discovery → Qual", value: "11 days", threshold: "14 day SLA", status: "healthy", detail: "Within SLA — reps qualifying efficiently" },
      { name: "Proposal → Close", value: "18 days", threshold: "14 day SLA", status: "warning", detail: "1 deal stuck 24 days at Proposal — Greenfield Tax Group" },
      { name: "Cycle Variance", value: "32%", threshold: "25% max", status: "warning", detail: "High variance flags forecast risk — deals closing 28–68 days" },
    ],
  },
  I: {
    name: "Win Rate", letter: "I", score: 65, status: "warning",
    metrics: [
      { name: "Overall Win Rate", value: "28%", threshold: "30% target", status: "warning", detail: "Dropped from 31% last quarter" },
      { name: "Stage 2→3 Conv.", value: "62%", threshold: "65% min", status: "warning", detail: "Down from 71% in Q1 — qualification gap" },
      { name: "Competitive Win Rate", value: "41%", threshold: "40% min", status: "healthy", detail: "Winning vs identified competitors (QuickBooks, Karbon)" },
      { name: "Top Loss Reason", value: "No Decision", threshold: "30% max", status: "critical", detail: "34% of losses — prospects going dark after demo" },
    ],
  },
  N: {
    name: "Net Retention", letter: "N", score: 82, status: "healthy",
    metrics: [
      { name: "NRR", value: "108%", threshold: "100% min", status: "healthy", detail: "$13.4M expected vs $12.4M base — expansion driven" },
      { name: "GRR", value: "92%", threshold: "85% min", status: "healthy", detail: "8% logo churn trailing 12 months" },
      { name: "Churn Risk Accounts", value: "3 accounts", threshold: "0 critical", status: "warning", detail: "3 accounts below 65 health score — $98K ARR at risk" },
      { name: "Expansion Pipeline", value: "$420K", threshold: null, status: "healthy", detail: "14 accounts with upsell opportunity identified" },
    ],
  },
  S: {
    name: "Rep Productivity", letter: "S", score: 71, status: "warning",
    metrics: [
      { name: "Activity Ratio", value: "12:1", threshold: "10:1 target", status: "warning", detail: "12 calls per meeting booked — was 10:1 last quarter" },
      { name: "Meetings/Rep/Week", value: "6.2", threshold: "8 target", status: "warning", detail: "Below target — 3 reps under 5 meetings/week" },
      { name: "Ramp Progress", value: "On Pace", threshold: null, status: "healthy", detail: "2 new reps tracking to 90-day cohort curve" },
      { name: "Team Attainment", value: "78%", threshold: "80% min", status: "warning", detail: "4 of 14 reps above 100% — long tail underperforming" },
    ],
  },
};

export const REVENUE_HEALTH_SCORE = 74;

// ─── Early Warning Alerts ────────────────────────────────────
export const ALERTS = [
  { id: "a1", severity: "critical", pillar: "I", title: "'No Decision' losses hit 34%", description: "Single loss reason exceeds 30% threshold. 34% of Q2 losses are 'No Decision' — prospects going dark after demo stage. This pattern typically indicates a qualification or urgency gap at Discovery.", action: "Review qualification criteria with the team this week. Implement a MEDDPICC checkpoint at Stage 2 entry. Audit the last 10 'No Decision' losses for common patterns.", role: "cro", timestamp: "2026-04-27" },
  { id: "a2", severity: "warning", pillar: "I", title: "Win rate dropped to 28% (target: 30%)", description: "Overall win rate fell below the 30% target. Stage 2→3 conversion declined from 71% to 62% — the sharpest drop is in mid-funnel progression.", action: "Schedule a win/loss review session with Enablement. Focus on the Stage 2→3 handoff — are demos landing? Is the value prop connecting to the right pain?", role: "cro", timestamp: "2026-04-26" },
  { id: "a3", severity: "warning", pillar: "A", title: "Proposal stage bottleneck — $42K deal stuck", description: "Greenfield Tax Group has been in Proposal for 24 days (SLA: 14 days). No activity logged in the last 12 days. $42K deal showing signs of going dark.", action: "AE should escalate champion engagement today. Get an executive sponsor involved or move deal to at-risk. If no response by Friday, downgrade forecast.", role: "cro", timestamp: "2026-04-25" },
  { id: "a4", severity: "warning", pillar: "S", title: "Rep activity ratio degrading — 12:1 vs 10:1 target", description: "Team average calls-per-meeting increased from 10:1 to 12:1. Reps are making more calls for the same output. This usually signals list quality issues or messaging fatigue.", action: "Review target account lists and outbound sequences. Consider refreshing talk tracks and testing new subject lines. Check if ICP has shifted.", role: "cro", timestamp: "2026-04-24" },
  { id: "a5", severity: "critical", pillar: "N", title: "Brightside Bookkeeping — churn imminent", description: "Health score dropped from 72 to 45 in 30 days. Login activity down 60%. QBR overdue by 3 weeks. Renewal in 34 days. $28K ARR at risk.", action: "CSM schedule emergency call this week. Prepare retention offer (free training, temporary discount). Escalate to VP CS. Do not wait for the renewal date.", role: "cs", timestamp: "2026-04-27" },
  { id: "a6", severity: "warning", pillar: "N", title: "3 accounts below health score threshold", description: "Brightside Bookkeeping (45), Metro CPA Group (58), and Summit Financial (61) are all below the 65-point health score threshold. Combined ARR at risk: $98K.", action: "Prioritize QBRs for all three this month. Review product usage data for each. Prepare account-specific engagement plans with success milestones.", role: "cs", timestamp: "2026-04-26" },
  { id: "a7", severity: "watch", pillar: "G", title: "3 Discovery deals aging past SLA", description: "Three deals in Discovery averaging 22 days (SLA: 14). May indicate qualification issues or rep follow-up gaps. Combined value: $67K.", action: "Managers should review these deals in 1:1s this week. Either advance to Qualification with clear next steps or disqualify to keep pipeline clean.", role: "cro", timestamp: "2026-04-25" },
  { id: "a8", severity: "watch", pillar: "S", title: "3 reps below 5 meetings/week", description: "Jordan Ellis (4.8), Kim Tran (3.9), and Marcus Webb (4.2) are consistently below the 8 meetings/week target for 3+ weeks.", action: "Manager should pull activity reports and schedule coaching sessions. Check if it's an effort issue or a targeting/messaging issue.", role: "manager", timestamp: "2026-04-24" },
];

// ─── Sales Cockpit (AE View) ─────────────────────────────────
export const REP = {
  name: "Jordan Ellis", initials: "JE", title: "Account Executive — Financial Cents",
  quota: 180000, closedToDate: 87000, avgDealSize: 18500,
  personalWinRate: 28, teamAvgWinRate: 26, topQuartileWinRate: 35,
  avgCycleLength: 42, meetingToOppRate: 40, connectRate: 8,
  meetingsThisWeek: 5, meetingsTarget: 8, callsThisWeek: 142, callsTarget: 200,
  pipelineGoal: 540000, activitiesLogged: 847,
};

export const PIPELINE = [
  { stage: "Discovery", stageNum: 1, deals: 8, value: 210000, winRate: 15, avgDaysInStage: 12, sla: 14 },
  { stage: "Qualification", stageNum: 2, deals: 5, value: 165000, winRate: 25, avgDaysInStage: 18, sla: 21 },
  { stage: "Proposal", stageNum: 3, deals: 3, value: 128000, winRate: 55, avgDaysInStage: 9, sla: 14 },
  { stage: "Negotiation", stageNum: 4, deals: 2, value: 74000, winRate: 75, avgDaysInStage: 6, sla: 10 },
];

export const DEALS = [
  { id: "d1", company: "Greenfield Tax Group", value: 42000, stage: "Proposal", daysInStage: 24, contacts: 1, risk: "high", nextStep: "Escalate — no response in 12 days", closeDate: "2026-05-15" },
  { id: "d2", company: "Apex Accounting Partners", value: 52000, stage: "Proposal", daysInStage: 8, contacts: 3, risk: "low", nextStep: "Awaiting SOW review", closeDate: "2026-05-22" },
  { id: "d3", company: "Summit Financial Advisors", value: 34000, stage: "Proposal", daysInStage: 5, contacts: 2, risk: "medium", nextStep: "Schedule decision-maker meeting", closeDate: "2026-05-30" },
  { id: "d4", company: "Clearview CPA", value: 47000, stage: "Negotiation", daysInStage: 6, contacts: 4, risk: "low", nextStep: "Final pricing review Friday", closeDate: "2026-05-08" },
  { id: "d5", company: "Harbor Tax Solutions", value: 27000, stage: "Negotiation", daysInStage: 4, contacts: 2, risk: "medium", nextStep: "Legal reviewing MSA", closeDate: "2026-05-12" },
  { id: "d6", company: "Baker & Cole LLP", value: 38000, stage: "Qualification", daysInStage: 22, contacts: 1, risk: "high", nextStep: "Qualify or disqualify — past SLA", closeDate: "2026-06-15" },
  { id: "d7", company: "NorthStar Bookkeeping", value: 22000, stage: "Qualification", daysInStage: 15, contacts: 2, risk: "medium", nextStep: "Technical demo scheduled May 2", closeDate: "2026-06-10" },
  { id: "d8", company: "Prairie Financial Group", value: 41000, stage: "Qualification", daysInStage: 12, contacts: 3, risk: "low", nextStep: "Champion identified — schedule exec meeting", closeDate: "2026-06-20" },
  { id: "d9", company: "Redstone Accounting", value: 35000, stage: "Qualification", daysInStage: 8, contacts: 2, risk: "low", nextStep: "Sending case studies", closeDate: "2026-06-18" },
  { id: "d10", company: "Meridian Tax Group", value: 29000, stage: "Qualification", daysInStage: 5, contacts: 1, risk: "medium", nextStep: "Discovery call follow-up", closeDate: "2026-06-25" },
];

export const SALES_ALERTS = [
  { severity: "critical", text: "You need to book 3 more discovery meetings this week to stay on pace for Q2 at your current 28% win rate." },
  { severity: "warning", text: "You have $577K in pipeline but only $202K is at Proposal or above. You need to advance your 5 Qualification deals — $165K depends on mid-funnel progression." },
  { severity: "warning", text: "Warning: Greenfield Tax Group ($42K) has been dark for 12 days at Proposal. Single-threaded with 1 contact. Multi-thread or flag as at-risk by Friday." },
  { severity: "watch", text: "Baker & Cole ($38K) is 22 days in Qualification (SLA: 21). Qualify with clear next steps this week or remove from forecast." },
  { severity: "watch", text: "Your call-to-meeting ratio is 12:1 (target: 10:1). Consider refreshing your talk track or narrowing your target list." },
];

// ─── CS & Retention ──────────────────────────────────────────
export const CS_METRICS = {
  nrr: 108, grr: 92, churnRate: 8, expansionRate: 16,
  totalAccounts: 340, healthyAccounts: 298, warningAccounts: 32, criticalAccounts: 10,
  qbrCompleted: 82, qbrTarget: 100, renewalsComing90d: 47, renewalCoverage: 89,
  avgHealthScore: 76, expansionPipeline: 420000, arrAtRisk: 98000,
};

export const CS_ACCOUNTS = [
  { id: "cs1", name: "Anderson & Associates CPA", arr: 42000, healthScore: 92, trend: "up", segment: "Mid-Market", renewalDate: "2026-07-15", qbrStatus: "completed", riskLevel: "low", csm: "Maya Chen", expansion: 12000, loginTrend: "+15%", lastContact: "2026-04-22", notes: "Expanding to 3 new offices. Upsell to Enterprise tier." },
  { id: "cs2", name: "Pacific Coast Tax Group", arr: 65000, healthScore: 88, trend: "stable", segment: "Enterprise", renewalDate: "2026-08-01", qbrStatus: "completed", riskLevel: "low", csm: "David Park", expansion: 18000, loginTrend: "+5%", lastContact: "2026-04-20", notes: "Stable account. Interested in API integration add-on." },
  { id: "cs3", name: "Brightside Bookkeeping", arr: 28000, healthScore: 45, trend: "down", segment: "SMB", renewalDate: "2026-06-01", qbrStatus: "overdue", riskLevel: "critical", csm: "Maya Chen", expansion: 0, loginTrend: "-60%", lastContact: "2026-03-15", notes: "Login activity plummeted. Key champion left the firm in March. No QBR in 3 months." },
  { id: "cs4", name: "Metro CPA Group", arr: 38000, healthScore: 58, trend: "down", segment: "Mid-Market", renewalDate: "2026-07-01", qbrStatus: "scheduled", riskLevel: "warning", csm: "David Park", expansion: 0, loginTrend: "-22%", lastContact: "2026-04-10", notes: "Reduced user count by 2. Evaluating Karbon as alternative. QBR next week — critical." },
  { id: "cs5", name: "Summit Financial Services", arr: 32000, healthScore: 61, trend: "down", segment: "Mid-Market", renewalDate: "2026-09-15", qbrStatus: "overdue", riskLevel: "warning", csm: "Maya Chen", expansion: 0, loginTrend: "-18%", lastContact: "2026-04-05", notes: "New office manager unfamiliar with platform. Training needed. Support tickets up 3x." },
  { id: "cs6", name: "Lakewood Accounting", arr: 51000, healthScore: 84, trend: "up", segment: "Enterprise", renewalDate: "2026-10-01", qbrStatus: "completed", riskLevel: "low", csm: "David Park", expansion: 22000, loginTrend: "+8%", lastContact: "2026-04-18", notes: "Love the platform. Referring other firms. Ready for multi-office upgrade." },
  { id: "cs7", name: "Pinnacle Tax Advisors", arr: 19000, healthScore: 74, trend: "stable", segment: "SMB", renewalDate: "2026-06-15", qbrStatus: "completed", riskLevel: "low", csm: "Maya Chen", expansion: 5000, loginTrend: "+2%", lastContact: "2026-04-15", notes: "Small but engaged. Interested in time-tracking add-on." },
  { id: "cs8", name: "Elm Street Bookkeepers", arr: 14000, healthScore: 68, trend: "stable", segment: "SMB", renewalDate: "2026-08-01", qbrStatus: "scheduled", riskLevel: "low", csm: "David Park", expansion: 0, loginTrend: "flat", lastContact: "2026-04-12", notes: "Steady usage. No expansion signals but no risk either." },
];

// ─── PE Portfolio ────────────────────────────────────────────
export const PORTFOLIO = [
  {
    id: "p1", name: "Financial Cents", industry: "Accounting Practice Mgmt", arrBand: "$10–20M",
    arr: 12400000, arrGrowth: 38, revenueHealthScore: 74,
    gains: { G: 72, A: 68, I: 65, N: 82, S: 71 },
    nrr: 108, grr: 92, pipelineCoverage: 3.1, winRate: 28, avgCycle: 47,
    status: "watch", exitReadiness: "18–24 months", exitMultiple: "8–10x",
    alerts: ["Win rate below target (28% vs 30%)", "'No Decision' losses at 34%", "3 churn-risk accounts ($98K ARR)"],
    exitImpact: "Improving win rate from 28% → 32% adds ~$1.2M ARR → $9.6–12M at exit multiple",
  },
  {
    id: "p2", name: "TaxFlow Pro", industry: "Tax Automation Software", arrBand: "$5–10M",
    arr: 8200000, arrGrowth: 22, revenueHealthScore: 61,
    gains: { G: 58, A: 72, I: 55, N: 68, S: 62 },
    nrr: 96, grr: 88, pipelineCoverage: 2.1, winRate: 22, avgCycle: 56,
    status: "warning", exitReadiness: "24–36 months", exitMultiple: "6–8x",
    alerts: ["Pipeline coverage below 2.5x (2.1x)", "NRR below 100% (96%)", "Win rate critical at 22%", "2 reps below ramp curve"],
    exitImpact: "Improving NRR from 96% → 105% adds ~$740K ARR → $4.4–5.9M at exit multiple",
  },
  {
    id: "p3", name: "LedgerPoint", industry: "Cloud Accounting Platform", arrBand: "$20–50M",
    arr: 28500000, arrGrowth: 45, revenueHealthScore: 86,
    gains: { G: 88, A: 82, I: 84, N: 90, S: 85 },
    nrr: 118, grr: 95, pipelineCoverage: 4.2, winRate: 34, avgCycle: 38,
    status: "healthy", exitReadiness: "12–18 months", exitMultiple: "12–15x",
    alerts: ["Sales cycle creeping up (38 → 41 days QoQ)", "2 enterprise accounts flagged for QBR"],
    exitImpact: "Current trajectory supports $340–430M exit valuation. Focus on maintaining NRR above 115%.",
  },
];

// ─── Chat Responses (per-view AI Coach) ──────────────────────
export const CHAT_RESPONSES = {
  revenue: "**Revenue Health — Financial Cents Q2 2026**\n\n**Revenue Health Score: 74/100** (Watch)\n\n**GAINS Breakdown:**\n• **G** Pipeline Velocity: 72 — Coverage at 3.1x (healthy) but 2 deals aging past SLA\n• **A** Sales Cycle: 68 — Avg 47 days vs 42 target. Proposal stage bottleneck.\n• **I** Win Rate: 65 — 28% overall, below 30% target. 'No Decision' at 34% is the red flag.\n• **N** Net Retention: 82 — NRR 108%, GRR 92%. 3 accounts at risk ($98K ARR).\n• **S** Rep Productivity: 71 — Activity ratio degrading. 3 reps below meeting targets.\n\n**Top 3 Actions:**\n1. Fix the 'No Decision' problem — audit last 10 losses, implement MEDDPICC at Stage 2\n2. Unstick Greenfield Tax Group ($42K, 24 days at Proposal) — escalate or downgrade\n3. Address 3 churn-risk accounts before renewal dates hit\n\nThe win rate decline is your biggest Q2 risk. Fix qualification and you fix the quarter.",
  sales: "**Sales Cockpit — Jordan Ellis, Q2 2026**\n\n**Quota:** $180K | **Closed:** $87K | **Remaining:** $93K\n**Pipeline:** $577K (3.2x unweighted) | **Weighted:** $199K\n\n**The Math:**\nAt your 28% win rate, you need ~$332K in net-new qualified pipeline to close the gap. That's ~18 qualified opportunities at your $18.5K avg deal.\n\n**This Week's Priorities:**\n1. **Greenfield Tax Group** ($42K) — 24 days dark at Proposal. Call the champion TODAY. If no response, get an exec sponsor or downgrade.\n2. **Clearview CPA** ($47K) — Final pricing Friday. This is your most closeable deal. Prep the ROI summary.\n3. **Book 3 more meetings** — you're at 5 of 8 this week. Target Prairie Financial exec meeting and Redstone follow-up.\n\n**Risk:** Baker & Cole ($38K) is single-threaded and past SLA. Qualify or kill this week.",
  cs: "**CS & Retention — Financial Cents Q2**\n\n**NRR: 108%** | **GRR: 92%** | **Accounts: 340**\n\n**🔴 Immediate Action Required:**\n• **Brightside Bookkeeping** ($28K) — Health score 45, login -60%, QBR overdue, renewal in 34 days. Champion left. This account will churn without intervention THIS WEEK.\n\n**🟡 Watch List:**\n• **Metro CPA Group** ($38K) — Evaluating Karbon. QBR next week is make-or-break. Bring product roadmap and competitive comparison.\n• **Summit Financial** ($32K) — New office manager needs training. 3x support tickets. Schedule onboarding session.\n\n**Expansion Opportunities:**\n• Anderson & Associates — 3 new offices, $12K upsell\n• Lakewood Accounting — Multi-office upgrade, $22K\n• Pacific Coast Tax — API integration add-on, $18K\n\n$420K expansion pipeline. Focus: save Brightside, win Metro QBR, close Lakewood upsell.",
  portfolio: "**Portfolio Overview — 3 Companies**\n\n**🟢 LedgerPoint** (RHS: 86) — $28.5M ARR, +45% growth\nStrong across all GAINS. NRR 118%. On track for 12–18 month exit at 12–15x.\nWatch: sales cycle creeping up slightly.\n\n**🟡 Financial Cents** (RHS: 74) — $12.4M ARR, +38% growth\nGrowth is strong but win rate and rep productivity need work. 'No Decision' losses at 34% signal qualification gap. 3 churn-risk accounts.\nAction: Fix Stage 2 qualification process. Address CS health score drops.\n\n**🔴 TaxFlow Pro** (RHS: 61) — $8.2M ARR, +22% growth\nPipeline coverage at 2.1x (below 2.5 threshold). NRR below 100%. Win rate at 22% — critical.\nAction: Operating Partner intervention recommended. Needs pipeline generation overhaul and CS retention program.\n\n**Exit Acceleration:**\n• LedgerPoint: Maintain trajectory → $340–430M exit\n• Financial Cents: Win rate 28→32% adds $9.6–12M at exit\n• TaxFlow Pro: NRR 96→105% adds $4.4–5.9M at exit\n\nLedgerPoint is your near-term exit. Financial Cents needs 2 quarters of execution. TaxFlow needs intervention now.",
  alerts: "**Early Warning Center — Active Alerts**\n\n**🔴 CRITICAL (2):**\n1. **'No Decision' losses at 34%** (Win Rate pillar)\n   Action: Audit last 10 losses. Implement MEDDPICC at Stage 2.\n2. **Brightside Bookkeeping churn imminent** (Retention pillar)\n   Action: Emergency CSM call this week. Prepare retention offer.\n\n**🟡 WARNING (4):**\n3. Win rate dropped to 28% — below 30% target\n4. Proposal bottleneck — Greenfield Tax stuck 24 days\n5. Activity ratio degrading — 12:1 vs 10:1 target\n6. 3 accounts below health score threshold ($98K ARR)\n\n**👁 WATCH (2):**\n7. 3 Discovery deals aging past 14-day SLA\n8. 3 reps below 5 meetings/week for 3+ weeks\n\nThe 'No Decision' pattern and Brightside churn are your highest-leverage fixes right now. Both have clear, immediate actions.",
  forecast: "**Forecast — Financial Cents Q2 2026**\n\n**Committed:** $87K closed + $199K weighted pipeline = **$286K**\n**Quota (team):** $540K remaining\n\n**Scenarios:**\n• 🐻 Bear (win rates -5pts): $254K → **$133K gap**\n• 📊 Base (current rates): $286K → **$93K gap exists but pipeline covers it**\n• 🐂 Bull (win rates +5pts): $318K → **Surplus territory**\n\n**Forecast Confidence: Medium**\n\nThe gap closes IF:\n1. Clearview CPA ($47K) closes on schedule — highest probability deal\n2. At least 2 of 5 Qualification deals advance to Proposal this month\n3. Greenfield Tax is either rescued or replaced with new pipeline\n\n**Risk to forecast:** High cycle variance (32%) means timing is unpredictable. The 'No Decision' pattern could stall 2–3 more deals.",
  fallback: "Based on your Revenue Health dashboard:\n\n**Financial Cents — Revenue Health Score: 74/100**\n\n**What's working:**\n• Pipeline coverage at 3.1x — healthy generation\n• NRR at 108% — expansion revenue driving growth\n• GRR at 92% — above threshold\n• ARR growth at 38% — strong momentum\n\n**What needs attention:**\n• Win rate at 28% (target: 30%) — 'No Decision' losses are the root cause\n• Sales cycle at 47 days (target: 42) — Proposal stage is the bottleneck\n• Rep productivity declining — activity ratio up, meetings per rep down\n• 3 CS accounts at risk — $98K ARR needs protection\n\n**Top 3 actions this week:**\n1. Fix qualification → reduce 'No Decision' losses\n2. Unstick Greenfield Tax Group ($42K stuck at Proposal)\n3. Emergency intervention on Brightside Bookkeeping ($28K churn risk)\n\nWhat would you like to go deeper on?",
};
