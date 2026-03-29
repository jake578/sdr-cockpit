import { useState, useRef, useEffect, useCallback } from "react";

const LEADER = { name: "Jenni Dunlap", initials: "JD", title: "VP, People Ops & Total Rewards — ThredUp", quarter: "Q1 2026", week: "Week 12 of 13", headcount: 2847, openReqs: 134, turnoverRate: 14.2, turnoverTarget: 12, timeToFill: 38, timeToFillTarget: 35, compRatio: 0.97, benefitsEnrollment: 94, equityPoolRemaining: 62, reviewsCompleted: 78, reviewsTarget: 100, loaActive: 23, hiresMTD: 47, hiresTarget: 58, offerAcceptRate: 88 };

const TABS = ["Comp & equity", "People alerts", "Recruiting ops", "Review cycle"];

const mkItem = (id, title, subtitle, category, status, impact, signals, action, priority) => ({ id, title, subtitle, category, status, impact, signals, action, priority });
const sig = (label, type) => {
  const m = { comp: { bg: "#E6F1FB", color: "#185FA5" }, equity: { bg: "#EEEDFE", color: "#534AB7" }, turnover: { bg: "#FCEBEB", color: "#A32D2D" }, hiring: { bg: "#E1F5EE", color: "#0F6E56" }, benefits: { bg: "#FAEEDA", color: "#854F0B" }, system: { bg: "#F1EFE8", color: "#5F5E5A" }, review: { bg: "#FFF0E6", color: "#9C4D1A" }, loa: { bg: "#F5E6FB", color: "#7B2DA3" }, market: { bg: "#E6F1FB", color: "#185FA5" } };
  return { label, ...(m[type] || m.system) };
};

const ALL_ITEMS = {
  "Comp & equity": [
    mkItem(1, "Q1 Comp Planning — Final Approvals", "142 salary adjustments pending VP/C-suite sign-off. $2.1M total budget impact.", "Compensation", "Pending approval", "$2.1M", [sig("Comp cycle closes 3/31", "comp"), sig("12 above-band exceptions", "comp"), sig("Market data refresh complete", "market")], "Review the 12 above-band exception requests requiring your direct approval. 8 are in Engineering (retention risk), 3 in Operations (market adjustment), 1 in Marketing. I've flagged the 4 that exceed 115% of midpoint — recommend approving the Engineering cases given ThredUp's tight labor market for senior engineers. Schedule 30-min with CFO to align on exceptions before Friday deadline.", "critical"),
    mkItem(2, "Equity Refresh Grants — Engineering & Product", "Annual equity refresh for 84 employees. Pool: 340K shares allocated, 212K assigned.", "Equity", "In progress", "128K shares", [sig("62% of equity pool allocated", "equity"), sig("18 high-performers flagged", "equity"), sig("Vesting cliff: 42 employees in April", "equity")], "128K shares remain unallocated with the April 15 board deadline. The 18 high-performer grants are ready for your review — average grant is 4,200 shares ($58K at current price). I'd recommend reserving 30K shares for mid-year retention grants given the 42 employees hitting their cliff in April. Want me to model the dilution impact for the board deck?", "critical"),
    mkItem(3, "Distribution Center Pay Equity Audit", "Annual pay equity analysis across 6 DCs. 23 employees flagged below 90% compa-ratio.", "Compensation", "Action needed", "23 employees", [sig("23 below-band employees", "comp"), sig("3 DCs below market median", "market"), sig("Sacramento DC highest gap", "comp")], "The Sacramento and Atlanta DCs have the largest gaps — 11 of the 23 flagged employees are hourly warehouse roles where local minimum wage increases have compressed bands. Recommend a targeted $340K adjustment to bring all 23 to at least 92% compa-ratio. This is cheaper than backfilling at market rate ($18K avg cost per warehouse hire). Draft memo ready for your review.", "critical"),
    mkItem(4, "Benefits Renewal Negotiation — Medical", "Aetna proposing 8.2% increase for 2027 plan year. Current enrollment: 2,412 employees.", "Benefits", "Negotiating", "$1.8M impact", [sig("8.2% proposed increase", "benefits"), sig("Claims ratio: 87%", "benefits"), sig("Benchmark: 6.5% avg increase", "market")], "Aetna's 8.2% is above the 6.5% market benchmark. Our claims ratio of 87% gives us leverage. Recommend countering at 5.5% with a 3-year rate lock, or exploring a move to Cigna who quoted 4.8% for comparable coverage. I've prepared a side-by-side analysis. The switch would save $640K annually but requires a 90-day transition plan. Want to review the comparison before the April 10 meeting?", "high"),
    mkItem(5, "Executive Comp Benchmarking — C-Suite", "Annual executive comp review against proxy data. 3 roles below P50 market.", "Compensation", "Analysis complete", "3 executives", [sig("CEO below P50 cash", "comp"), sig("CTO below P50 equity", "equity"), sig("CFO at P75 — no action", "comp")], "The CEO and CTO are both below market median — CEO by 12% on cash comp and CTO by 18% on equity. Given ThredUp's stock performance and the upcoming proxy season, recommend bringing both to P60 to avoid activist pressure. Total cost: $420K cash + 85K shares. Board comp committee meeting is April 22 — I can prepare the recommendation deck.", "high"),
    mkItem(6, "Hourly Wage Adjustment — California DCs", "California minimum wage increase effective April 1. 892 hourly employees affected.", "Compensation", "Compliance required", "892 employees", [sig("CA min wage to $16.50", "comp"), sig("April 1 effective date", "comp"), sig("Payroll system update needed", "system")], "Workday payroll configuration needs to be updated by March 29 to process correctly for the April 1 pay period. 892 employees across the Hayward, Sacramento, and Fresno DCs are affected. Budget impact is $1.2M annually. The Workday change request is drafted — just needs your approval to push to production.", "critical"),
  ],
  "People alerts": [
    mkItem(7, "Engineering Turnover Spike — 3 Senior Engineers Resigned", "Engineering voluntary turnover hit 18.4% (annualized) in March. Company avg: 14.2%.", "Turnover", "Urgent", "3 departures", [sig("18.4% eng turnover (annualized)", "turnover"), sig("2 went to Poshmark", "turnover"), sig("Exit surveys: comp + remote policy", "market")], "This is the 3rd consecutive month of above-average Engineering attrition. Exit interviews cite comp (2 of 3) and return-to-office friction (all 3). The 2 who went to Poshmark received 25-30% increases. Recommend: (1) fast-track the Engineering comp band adjustment from the Q1 cycle, (2) schedule a skip-level with Engineering VPs to assess remaining flight risk, (3) review the hybrid policy for Engineering specifically. Want me to pull the full retention risk model?", "critical"),
    mkItem(8, "LOA Cluster — Fulfillment Team, Hayward DC", "5 concurrent leaves of absence in the Hayward fulfillment team (3 FMLA, 1 parental, 1 ADA).", "Leave", "Monitoring", "5 employees", [sig("5 concurrent LOAs", "loa"), sig("Team at 78% capacity", "turnover"), sig("Peak season approaching", "market")], "Hayward fulfillment is running at 78% capacity with peak season starting April 15. The 3 FMLA leaves have projected return dates of April 8, April 22, and May 1. Recommend authorizing 4 temp workers through the staffing agency ($38/hr) to bridge the gap. The ops team has requested this — just needs your sign-off on the $48K budget.", "high"),
    mkItem(9, "Workday Performance Module — Data Sync Issue", "360 review data not syncing to compensation module. Blocking merit increase calculations.", "Systems", "Blocked", "Comp cycle", [sig("Sync error since 3/25", "system"), sig("142 merit calcs blocked", "system"), sig("Workday ticket #48291", "system")], "The Workday integration between the Performance and Compensation modules broke after the 3/25 patch update. This is blocking all 142 merit increase calculations from flowing into the comp planning worksheet. Workday support has escalated to P1 — ETA fix is 3/29. Contingency: I can have the HRIS team do a manual CSV export/import to unblock the comp cycle if the fix slips. Your call on whether to wait or go manual.", "critical"),
    mkItem(10, "Headcount Variance — Operations Over Budget", "Operations headcount at 1,241 vs. plan of 1,200. 41 over authorized headcount.", "Headcount", "Review needed", "+41 heads", [sig("41 over authorized HC", "hiring"), sig("$2.8M annualized overage", "comp"), sig("Driven by DC expansion", "market")], "The overage is primarily from the Phoenix DC ramp (32 of 41) which was approved mid-quarter but not reflected in the original plan. Recommend updating the plan to include the Phoenix headcount and flagging the remaining 9 as needing justification from Ops leadership. Finance is asking for a reconciliation by April 5.", "high"),
    mkItem(11, "Employee Engagement Survey — Results Ready", "Q1 pulse survey: 72% response rate. Overall eNPS dropped from 34 to 28.", "Analytics", "Ready for review", "2,047 responses", [sig("eNPS: 34 → 28", "turnover"), sig("Lowest: career growth (3.1/5)", "review"), sig("Highest: team collaboration (4.2/5)", "hiring")], "The 6-point eNPS drop is driven by two themes: career growth concerns (3.1/5, down from 3.6) and comp satisfaction (3.3/5, down from 3.7). Both correlate with the Engineering and DC populations. Recommend sharing results with leadership by April 4 with an action plan: the comp cycle addresses the pay concern, and I'd suggest launching a career pathing initiative in Q2 for the growth gap. Draft presentation ready.", "high"),
    mkItem(12, "I-9 Compliance — 14 Expiring Verifications", "14 employees have work authorization expiring in the next 60 days. 8 need re-verification.", "Compliance", "Time-sensitive", "14 employees", [sig("8 re-verifications due", "system"), sig("6 green card pending", "loa"), sig("Earliest expiry: April 12", "system")], "8 employees need re-verification of work authorization, with the earliest expiring April 12. 6 others have pending green card applications and need extensions filed. I've notified managers and employees. The immigration counsel at Fragomen needs your authorization to file the 6 extensions ($4,200 total). Recommend approving today to meet the 30-day filing window.", "critical"),
  ],
  "Recruiting ops": [
    mkItem(13, "Time-to-Fill Trending Up — Engineering Roles", "Engineering avg time-to-fill: 52 days (target: 35). 18 roles open > 45 days.", "Recruiting", "Needs intervention", "18 stale reqs", [sig("52-day avg TTF (eng)", "hiring"), sig("18 roles > 45 days", "turnover"), sig("3 hiring managers unresponsive", "system")], "The 3 biggest bottlenecks: (1) Senior Backend Engineer — 68 days, hiring manager has rejected 12 candidates with no clear feedback pattern. (2) Staff ML Engineer — 72 days, comp band is 15% below market for this role. (3) Engineering Manager — 55 days, 2 offers declined citing equity package. Recommend: escalate the HM feedback issue to CTO, adjust the ML band, and increase the EM equity grant by 20%. Want me to draft the escalation?", "critical"),
    mkItem(14, "High-Volume DC Hiring — Phoenix Ramp", "Phoenix DC needs 120 warehouse associates by May 1. Currently: 48 hired, 72 remaining.", "Recruiting", "Behind target", "72 remaining", [sig("40% to target (48/120)", "hiring"), sig("May 1 deadline", "market"), sig("Phenom pipeline: 340 applicants", "system")], "Pipeline in Phenom shows 340 applicants, but only 22% are progressing past phone screen (vs. 35% benchmark). The drop-off is at the drug screening stage — 31% fail rate in Phoenix vs. 18% company avg. Recommend: (1) adjust the screening criteria to match local market, (2) add a second hiring event April 5, (3) activate the Indeed Hiring Events integration in Phenom. At current pace we'll hit 96 by May 1 — need to 2x weekly hires to close the gap.", "critical"),
    mkItem(15, "Offer Acceptance Rate Decline — Corporate Roles", "Corporate offer acceptance dropped from 92% to 81% in March. 7 declines this month.", "Recruiting", "Trending down", "81% accept rate", [sig("7 offers declined in March", "turnover"), sig("4 cited comp as reason", "comp"), sig("2 cited competing offers", "market")], "Of the 7 declines: 4 cited base salary (all were at midpoint of our bands), 2 had competing offers 15-20% higher, and 1 declined due to hybrid policy. This is a leading indicator that our bands are slipping vs. market — especially for Product and Data Science roles. Recommend a targeted band review for the 5 hardest-to-fill corporate families before Q2 planning.", "high"),
    mkItem(16, "Phenom CRM — Nurture Campaign Performance", "Q1 talent nurture campaigns: 12,400 contacts, 18% open rate, 3.2% apply rate.", "Systems", "Review", "12,400 contacts", [sig("18% open rate", "system"), sig("3.2% apply rate", "hiring"), sig("Best: referral campaign (8.1%)", "hiring")], "The referral nurture campaign is outperforming all others at 8.1% apply rate. The generic 'ThredUp careers' campaign is underperforming at 1.4%. Recommend: (1) increase budget allocation to referral campaigns, (2) A/B test subject lines on the generic campaign, (3) create a DC-specific campaign for the Phoenix ramp. Phenom's AI recommendations suggest sending on Tuesday mornings for best engagement.", "medium"),
    mkItem(17, "Diversity Pipeline — Q1 Metrics", "Q1 diverse candidate pipeline: 38% at top of funnel, 29% at offer stage. Target: 40%.", "Analytics", "Below target", "29% at offer", [sig("38% diverse at top", "hiring"), sig("29% at offer (target 40%)", "turnover"), sig("Drop-off at HM screen", "review")], "The diverse candidate pipeline drops 9 points between phone screen and hiring manager interview — this is where bias is most likely entering. Recommend: (1) mandate structured interview scorecards for all HM screens (Phenom has this module ready), (2) add a diverse interviewer to all final-round panels, (3) review the 12 HM screen rejections from March for pattern analysis. Want me to set up the Phenom scorecard configuration?", "high"),
  ],
  "Review cycle": [
    mkItem(18, "360 Reviews — 22% Not Yet Started", "Q1 360 cycle: 2,218 employees in scope. 78% complete, 22% not started or in progress.", "Reviews", "Behind schedule", "488 incomplete", [sig("Due date: April 4", "review"), sig("Engineering: 31% incomplete", "review"), sig("Operations: 28% incomplete", "review")], "488 employees haven't completed their 360 reviews with 7 days remaining. Engineering (31% incomplete) and Operations (28%) are the laggards. Top 5 delinquent managers have 45 combined outstanding reviews. Recommend: (1) send a final reminder with manager CC today, (2) escalate the top 5 to their VPs, (3) extend the deadline to April 11 for DCs only (shift scheduling makes it harder). Draft reminder email ready for your approval.", "critical"),
    mkItem(19, "Calibration Sessions — Leadership Track", "Director+ calibration: 4 of 8 sessions complete. Remaining: Engineering, Product, Operations, G&A.", "Reviews", "In progress", "4 remaining", [sig("4 sessions scheduled", "review"), sig("Eng calibration: April 1", "review"), sig("Initial ratings skew high", "review")], "The first 4 calibration sessions showed a significant high-skew: 34% of directors rated 'Exceeds' vs. 20% target. This will create comp planning issues — every 'Exceeds' triggers a 12-15% merit increase vs. 4-6% for 'Meets'. Recommend setting expectations in the remaining 4 sessions with a forced distribution guideline. I've prepared talking points and the calibration heat map for your facilitation.", "high"),
    mkItem(20, "Manager Effectiveness Scores — Q1 Results", "Upward feedback compiled for 186 managers. 12 managers scored below 3.0/5.0 threshold.", "Reviews", "Action required", "12 below threshold", [sig("12 managers below 3.0", "review"), sig("3 repeat offenders from Q3", "turnover"), sig("Avg manager score: 3.8", "review")], "12 managers scored below the 3.0 threshold — 3 of them were also below threshold in Q3 2025. The 3 repeat offenders (all in Operations) need formal PIPs. The other 9 should be enrolled in the manager development program. I've prepared individual feedback summaries and recommended actions for each. The 3 PIP conversations should happen before the comp cycle finalizes.", "critical"),
    mkItem(21, "Promotion Nominations — Q2 Cycle", "68 promotion nominations received. Budget: 45 promotions approved for Q2.", "Reviews", "Pending review", "68 nominations", [sig("68 nominated, 45 budget", "review"), sig("23 need to be deferred", "comp"), sig("Engineering: 28 nominations", "equity")], "68 nominations for 45 slots means 23 deferrals. Engineering submitted 28 (41% of total) which is disproportionate to their 30% headcount share. Recommend: (1) allocate slots proportionally by function, (2) require stack-ranking from each VP, (3) prioritize the 12 nominations where the employee is already performing at the next level for 6+ months. I've built the ranking matrix — want to review before sending to VPs?", "high"),
    mkItem(22, "Goal Setting — Q2 OKR Alignment", "Q2 OKR submissions: 64% of teams have submitted. People team OKRs need finalization.", "Reviews", "In progress", "64% submitted", [sig("36% teams pending", "review"), sig("People team OKRs draft", "system"), sig("CEO alignment meeting 4/3", "review")], "Your People team OKRs for Q2 need finalization before the CEO alignment on April 3. Based on the priorities we're tracking, I'd suggest: O1: Complete comp cycle with <5% exception rate. O2: Reduce Engineering turnover to 14% annualized. O3: Hit 95% 360 review completion. O4: Launch career pathing framework. Want me to draft the full OKR document with key results and metrics?", "medium"),
  ],
};

const CHAT_RESPONSES = {
  comp: "Here's your Q1 compensation status:\n\n**Comp Planning Cycle:**\n- **142 salary adjustments** pending final approval ($2.1M budget)\n- **12 above-band exceptions** need your sign-off (8 Engineering, 3 Ops, 1 Marketing)\n- Deadline: **March 31** — 3 days remaining\n\n**Key Issues:**\n1. **DC Pay Equity:** 23 employees below 90% compa-ratio, concentrated in Sacramento and Atlanta. Recommended fix: $340K targeted adjustment.\n2. **CA Minimum Wage:** 892 hourly employees need April 1 adjustment. Workday config ready, needs your approval.\n3. **Executive Comp:** CEO and CTO below P50 — board comp committee meets April 22.\n\n**Equity:**\n- 62% of refresh pool allocated (212K of 340K shares)\n- 128K shares remaining — 18 high-performer grants ready for review\n- **42 employees hitting vesting cliff in April** — retention risk\n\nPriority: Approve the 12 exceptions and the CA wage update today. The comp cycle literally cannot close without these.",
  turnover: "Here's your turnover and retention picture:\n\n**Company-Wide:**\n- Voluntary turnover: **14.2%** annualized (target: 12%)\n- Headcount: **2,847** (41 over plan in Operations)\n\n**Hot Spots:**\n1. **Engineering: 18.4%** annualized — critical. 3 senior engineers resigned in March, 2 went to Poshmark (25-30% pay increase). Exit interviews cite comp and RTO policy.\n2. **Fulfillment (Hayward): 5 concurrent LOAs** — team at 78% capacity with peak season April 15.\n3. **eNPS dropped 34 → 28** — career growth and comp satisfaction are the drivers.\n\n**Leading Indicators (Watch):**\n- 7 offer declines in March (was 3 in Feb) — comp cited in 4\n- Manager effectiveness: 12 below threshold, 3 repeat offenders\n- 42 equity cliff in April — 8 are flagged high-risk\n\n**My recommendation:** The Engineering turnover is your biggest fire. Fast-track the comp band adjustment and get a skip-level on the calendar this week. The April cliff is a ticking clock.",
  recruiting: "Recruiting operations overview:\n\n**Open Reqs:** 134 total\n- Corporate: 52 (avg TTF: 41 days)\n- Engineering: 38 (avg TTF: **52 days** — well above 35-day target)\n- DC/Fulfillment: 44 (Phoenix ramp: 72 of 120 still needed by May 1)\n\n**Pipeline Health:**\n- Phenom pipeline: 340 applicants for Phoenix DC\n- Phone screen pass rate: 22% (vs. 35% benchmark) — drug screening fail rate is the bottleneck\n- Offer acceptance: **81%** in March (was 92% in Feb) — declining fast\n\n**Bottlenecks:**\n1. **18 engineering roles open > 45 days** — 3 hiring managers unresponsive\n2. **Phoenix DC** — at current pace, will hit 96 of 120 target by May 1\n3. **Diversity pipeline:** 38% at top of funnel drops to 29% at offer — HM screen is the leak\n\n**Quick wins:** Escalate the 3 unresponsive HMs to CTO. Activate Phenom hiring events for Phoenix. Adjust drug screening criteria to local market norms.",
  reviews: "360 review cycle status:\n\n**Completion:** 78% (1,730 of 2,218)\n- **488 incomplete** with April 4 deadline (7 days)\n- Engineering: 31% incomplete (worst)\n- Operations: 28% incomplete\n- Top 5 delinquent managers: 45 combined outstanding\n\n**Calibration:**\n- 4 of 8 sessions complete\n- **Problem:** 34% rated 'Exceeds' vs. 20% target — high skew will blow up merit budgets\n- Remaining sessions: Engineering (4/1), Product (4/2), Operations (4/3), G&A (4/4)\n\n**Manager Effectiveness:**\n- 12 managers below 3.0 threshold\n- **3 are repeat offenders** from Q3 — need PIPs before comp cycle closes\n- Average score: 3.8 (healthy)\n\n**Promotions:**\n- 68 nominations for 45 slots — 23 need deferral\n- Engineering over-indexed at 41% of nominations (30% of headcount)\n\nPriority: Send the reminder blast today, prep calibration talking points for the high-skew issue, and start the 3 PIP conversations this week.",
  systems: "HR systems status:\n\n**Workday:**\n- **Critical:** Performance → Compensation module sync is broken since 3/25. 142 merit calcs blocked. Workday ticket #48291, P1 escalation, ETA fix 3/29.\n- CA minimum wage configuration drafted, pending your approval\n- Headcount reporting shows 41 over plan in Ops (Phoenix DC not in original plan)\n\n**Phenom:**\n- CRM nurture campaigns running: 12,400 contacts\n- Best performing: referral campaigns (8.1% apply rate)\n- Hiring events module available for Phoenix DC ramp\n- Structured scorecard module ready for diversity initiative\n\n**Integration Health:**\n- Workday ↔ Phenom: healthy\n- Workday ↔ Benefits (Aetna): healthy\n- Workday Performance ↔ Comp: **broken** — blocking comp cycle\n\n**Action needed:** The Workday sync is the most urgent. If the fix slips past 3/29, approve the manual CSV workaround to unblock the comp cycle. Everything else is stable.",
  market: "ThredUp market context for People Ops:\n\n**Business Pressures:**\n- Stock down 18% YTD — impacts equity comp attractiveness\n- Resale market growing but margin pressure from Poshmark, Mercari\n- DC expansion (Phoenix) adding volume but compressing margins\n\n**Labor Market:**\n- Engineering: extremely competitive. Poshmark actively poaching (2 lost this month at 25-30% premiums)\n- DC/Fulfillment: tight in Phoenix market, drug screening standards creating pipeline bottleneck\n- Corporate: stabilizing but offer acceptance declining (81% vs. 92%)\n\n**Comp Implications:**\n- Engineering bands need 10-15% upward adjustment to stem attrition\n- DC hourly rates need California min wage compliance + market adjustment\n- Executive comp below P50 — proxy season risk\n- Benefits costs rising 8.2% (above 6.5% market avg)\n\n**What this means:** ThredUp is losing the talent war on comp while also facing cost pressure. The Q1 comp cycle is your best lever — invest in Engineering retention and DC pay equity now, negotiate hard on benefits to offset.",
  fallback: "Here's your People Ops dashboard summary, Jenni:\n\n**Immediate priorities (next 72 hours):**\n1. Approve 12 comp exceptions + CA wage update — comp cycle closes 3/31\n2. Fix Workday sync or approve manual workaround — blocking 142 merit calcs\n3. Send 360 review reminder — 488 incomplete, due April 4\n4. Authorize I-9 extension filings — earliest expiry April 12\n\n**This week:**\n- Engineering retention response (3 resignations, 18.4% turnover)\n- Hayward DC temp staffing approval ($48K)\n- Benefits counter-proposal to Aetna\n- Calibration sessions (4 remaining)\n\n**Key metrics:**\n- Headcount: 2,847 (+41 over plan)\n- Turnover: 14.2% (target 12%) — Engineering at 18.4%\n- Open reqs: 134 (38 Engineering, 44 DC)\n- 360 completion: 78% (target 100% by April 4)\n- Comp ratio: 0.97 (slightly below market)\n\nWhat would you like to dig into? Comp cycle, turnover, recruiting, reviews, or systems?"
};

const TURNOVER_DATA = [
  { month: "Oct", value: 12.1 }, { month: "Nov", value: 12.8 }, { month: "Dec", value: 13.1 },
  { month: "Jan", value: 13.6 }, { month: "Feb", value: 13.9 }, { month: "Mar", value: 14.2 },
];

const HEADCOUNT_DATA = [
  { month: "Oct", value: 2710 }, { month: "Nov", value: 2748 }, { month: "Dec", value: 2762 },
  { month: "Jan", value: 2790 }, { month: "Feb", value: 2818 }, { month: "Mar", value: 2847 },
];

const DEPT_HC = [
  { label: "Operations / DC", count: 1241, plan: 1200, color: "#EF9F27" },
  { label: "Engineering", count: 412, plan: 420, color: "#185FA5" },
  { label: "Corporate / G&A", count: 386, plan: 380, color: "#534AB7" },
  { label: "Product & Design", count: 218, plan: 220, color: "#0F6E56" },
  { label: "Marketing & Sales", count: 342, plan: 340, color: "#9C4D1A" },
  { label: "Customer Support", count: 248, plan: 250, color: "#A32D2D" },
];

function MiniLine({ data, maxH = 55, color = "#1D9E75", invert = false }) {
  const mx = Math.max(...data.map(d => d.value));
  const mn = Math.min(...data.map(d => d.value));
  const range = mx - mn || 1;
  const pts = data.map((d, i) => ({ x: (i / (data.length - 1)) * 100, y: maxH - ((d.value - mn) / range) * (maxH - 16) - 8 }));
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const area = path + ` L100,${maxH} L0,${maxH} Z`;
  return (
    <svg viewBox={`0 0 100 ${maxH}`} style={{ width: "100%", height: maxH, marginTop: 8 }} preserveAspectRatio="none">
      <defs><linearGradient id={`lg-${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity="0.2" /><stop offset="100%" stopColor={color} stopOpacity="0" /></linearGradient></defs>
      <path d={area} fill={`url(#lg-${color.replace('#','')})`} />
      <path d={path} fill="none" stroke={color} strokeWidth="1.5" />
      <circle cx={pts[pts.length-1].x} cy={pts[pts.length-1].y} r="2.5" fill={color} />
    </svg>
  );
}

function StatusBadge({ status }) {
  const m = {
    "Pending approval": { bg: "#FAEEDA", color: "#854F0B" },
    "In progress": { bg: "#E6F1FB", color: "#185FA5" },
    "Action needed": { bg: "#FCEBEB", color: "#A32D2D" },
    "Negotiating": { bg: "#EEEDFE", color: "#534AB7" },
    "Analysis complete": { bg: "#E1F5EE", color: "#0F6E56" },
    "Compliance required": { bg: "#FCEBEB", color: "#A32D2D" },
    "Urgent": { bg: "#FCEBEB", color: "#A32D2D" },
    "Monitoring": { bg: "#FAEEDA", color: "#854F0B" },
    "Blocked": { bg: "#FCEBEB", color: "#A32D2D" },
    "Review needed": { bg: "#FAEEDA", color: "#854F0B" },
    "Ready for review": { bg: "#E1F5EE", color: "#0F6E56" },
    "Time-sensitive": { bg: "#FCEBEB", color: "#A32D2D" },
    "Needs intervention": { bg: "#FCEBEB", color: "#A32D2D" },
    "Behind target": { bg: "#FAEEDA", color: "#854F0B" },
    "Trending down": { bg: "#FCEBEB", color: "#A32D2D" },
    "Review": { bg: "#E6F1FB", color: "#185FA5" },
    "Below target": { bg: "#FAEEDA", color: "#854F0B" },
    "Behind schedule": { bg: "#FCEBEB", color: "#A32D2D" },
    "Pending review": { bg: "#FAEEDA", color: "#854F0B" },
    "Action required": { bg: "#FCEBEB", color: "#A32D2D" },
  };
  const c = m[status] || { bg: "#F1EFE8", color: "#5F5E5A" };
  return <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: 5, background: c.bg, color: c.color, fontWeight: 600, whiteSpace: "nowrap" }}>{status}</span>;
}

function PriorityDot({ priority }) {
  const c = { critical: "#E24B4A", high: "#EF9F27", medium: "#85B7EB", low: "#B4B2A9" };
  return <span style={{ width: 6, height: 6, borderRadius: "50%", background: c[priority] || c.low, display: "inline-block", flexShrink: 0 }} />;
}

export default function PeopleOpsCockpit() {
  const [activeTab, setActiveTab] = useState("Comp & equity");
  const [actionedIds, setActionedIds] = useState(new Set());
  const [dismissedIds, setDismissedIds] = useState(new Set());
  const [chatInput, setChatInput] = useState("");
  const [chatMsgs, setChatMsgs] = useState([
    { from: "claude", text: "Good morning, Jenni. Here's what needs your attention today:" },
    { from: "claude", text: "**Comp cycle closes in 3 days.** 12 above-band exceptions and the CA minimum wage update need your approval. The Workday sync issue is blocking 142 merit calculations — fix ETA is tomorrow, but we have a manual workaround ready." },
    { from: "claude", text: "**Engineering turnover hit 18.4%** this month — 3 senior engineers resigned, 2 to Poshmark. Exit interviews point to comp and RTO policy. I'd recommend fast-tracking the Engineering band adjustment from the comp cycle." },
    { from: "claude", text: "**360 reviews are at 78%** with 7 days left. 488 employees haven't started — Engineering and Ops are the laggards. Want me to draft the reminder blast?" },
  ]);
  const [chatLoading, setChatLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showCompleted, setShowCompleted] = useState(false);
  const [view, setView] = useState("queue");
  const chatEndRef = useRef(null);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [chatMsgs, chatLoading]);

  const allItems = Object.values(ALL_ITEMS).flat();
  const items = (ALL_ITEMS[activeTab] || []).filter(a => showCompleted || (!actionedIds.has(a.id) && !dismissedIds.has(a.id)));
  const tabCounts = {};
  TABS.forEach(t => { tabCounts[t] = (ALL_ITEMS[t] || []).filter(a => !actionedIds.has(a.id) && !dismissedIds.has(a.id)).length; });
  const totalActions = Object.values(tabCounts).reduce((a, b) => a + b, 0);
  const completedToday = actionedIds.size + dismissedIds.size;

  const handleAction = (id) => { setActionedIds(prev => new Set([...prev, id])); setSelectedItem(null); };
  const handleDismiss = (id) => { setDismissedIds(prev => new Set([...prev, id])); setSelectedItem(null); };

  const handleChat = useCallback((text) => {
    const q = text || chatInput;
    if (!q.trim()) return;
    setChatMsgs(prev => [...prev, { from: "user", text: q }]);
    setChatInput("");
    setChatLoading(true);
    setTimeout(() => {
      const ql = q.toLowerCase();
      let reply = CHAT_RESPONSES.fallback;
      if (ql.includes("comp") || ql.includes("salary") || ql.includes("pay") || ql.includes("equity") || ql.includes("merit") || ql.includes("band")) reply = CHAT_RESPONSES.comp;
      else if (ql.includes("turnover") || ql.includes("attrition") || ql.includes("retention") || ql.includes("resign") || ql.includes("leav") || ql.includes("enps") || ql.includes("engagement")) reply = CHAT_RESPONSES.turnover;
      else if (ql.includes("recruit") || ql.includes("hiring") || ql.includes("pipeline") || ql.includes("req") || ql.includes("offer") || ql.includes("candidate") || ql.includes("phenom")) reply = CHAT_RESPONSES.recruiting;
      else if (ql.includes("review") || ql.includes("360") || ql.includes("calibrat") || ql.includes("promot") || ql.includes("okr") || ql.includes("performance")) reply = CHAT_RESPONSES.reviews;
      else if (ql.includes("workday") || ql.includes("system") || ql.includes("sync") || ql.includes("integrat") || ql.includes("module")) reply = CHAT_RESPONSES.systems;
      else if (ql.includes("market") || ql.includes("thredup") || ql.includes("poshmark") || ql.includes("stock") || ql.includes("compet")) reply = CHAT_RESPONSES.market;
      else {
        const mentionedItem = allItems.find(a => ql.includes(a.title.toLowerCase().slice(0, 15)) || ql.includes(a.category.toLowerCase()));
        if (mentionedItem) reply = `**${mentionedItem.title}**\n\nCategory: ${mentionedItem.category}\nStatus: ${mentionedItem.status}\nImpact: ${mentionedItem.impact}\nSignals: ${mentionedItem.signals.map(s => s.label).join(", ")}\n\n**Recommended action:** ${mentionedItem.action}`;
      }
      setChatMsgs(prev => [...prev, { from: "claude", text: reply }]);
      setChatLoading(false);
    }, 800 + Math.random() * 600);
  }, [chatInput, allItems]);

  const renderText = (text) => text.split("\n").map((line, i) => (
    <span key={i}>{i > 0 && <br />}{line.split("**").map((part, j) => j % 2 === 1 ? <strong key={j}>{part}</strong> : part)}</span>
  ));

  const sl = selectedItem ? allItems.find(a => a.id === selectedItem) : null;

  return (
    <div style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif", background: "#FAFAF8", minHeight: "100vh" }}>
      {/* Top nav */}
      <div style={{ background: "#fff", borderBottom: "1px solid #eee", padding: "0 24px", display: "flex", alignItems: "center", height: 52 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginRight: 32 }}>
          <svg width="20" height="20" viewBox="0 0 24 24"><rect width="24" height="24" rx="4" fill="#2D8B4E"/><text x="3" y="17" fontSize="12" fontWeight="700" fill="#fff">TU</text></svg>
          <span style={{ fontWeight: 600, fontSize: 15, letterSpacing: -0.3 }}>ThredUp</span>
          <span style={{ fontSize: 12, color: "#888", marginLeft: 4 }}>People Ops Cockpit</span>
        </div>
        <div style={{ display: "flex", gap: 2 }}>
          {["queue", "analytics"].map(v => (
            <button key={v} onClick={() => setView(v)} style={{ fontSize: 13, padding: "6px 16px", borderRadius: 6, background: view === v ? "#f0efe9" : "transparent", color: view === v ? "#1a1a1a" : "#888", border: "none", cursor: "pointer", fontWeight: view === v ? 500 : 400 }}>
              {v === "queue" ? "Action queue" : "Analytics"}
            </button>
          ))}
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: "#FCEBEB", color: "#A32D2D", fontWeight: 500 }}>3 critical</span>
          <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: "#FAEEDA", color: "#854F0B", fontWeight: 500 }}>{totalActions} actions</span>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#E1F5EE", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 11, color: "#0F6E56" }}>JD</div>
            <span style={{ fontSize: 13, fontWeight: 500 }}>Jenni Dunlap</span>
          </div>
        </div>
      </div>

      <div style={{ padding: "16px 24px", display: "flex", gap: 16 }}>
        {/* Left column */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Metrics strip */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr 1fr", gap: 10, marginBottom: 14 }}>
            <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee" }}>
              <p style={{ fontSize: 11, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>Headcount</p>
              <p style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 0", letterSpacing: -0.5 }}>{LEADER.headcount.toLocaleString()}</p>
              <p style={{ fontSize: 11, color: "#BA7517", margin: "6px 0 0" }}>+41 over plan</p>
            </div>
            <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                <div>
                  <p style={{ fontSize: 11, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>Turnover Rate</p>
                  <p style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 0", letterSpacing: -0.5, color: "#A32D2D" }}>{LEADER.turnoverRate}%</p>
                </div>
                <span style={{ fontSize: 11, color: "#A32D2D", fontWeight: 500 }}>Target {LEADER.turnoverTarget}%</span>
              </div>
              <div style={{ height: 4, borderRadius: 2, background: "#f0efe9", marginTop: 10, overflow: "hidden" }}>
                <div style={{ height: "100%", borderRadius: 2, background: "#E24B4A", width: `${Math.min((LEADER.turnoverRate / 20) * 100, 100)}%` }} />
              </div>
            </div>
            <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee" }}>
              <p style={{ fontSize: 11, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>Open Reqs</p>
              <p style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 0", letterSpacing: -0.5 }}>{LEADER.openReqs}</p>
              <p style={{ fontSize: 11, color: "#888", margin: "6px 0 0" }}>TTF: {LEADER.timeToFill}d (target {LEADER.timeToFillTarget}d)</p>
            </div>
            <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee" }}>
              <p style={{ fontSize: 11, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>Comp Ratio</p>
              <p style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 0", letterSpacing: -0.5 }}>{LEADER.compRatio}</p>
              <p style={{ fontSize: 11, color: "#BA7517", margin: "6px 0 0" }}>Slightly below market</p>
            </div>
            <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee" }}>
              <p style={{ fontSize: 11, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>360 Reviews</p>
              <p style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 0", letterSpacing: -0.5 }}>{LEADER.reviewsCompleted}%</p>
              <p style={{ fontSize: 11, color: "#A32D2D", margin: "6px 0 0" }}>Due April 4 — 488 incomplete</p>
            </div>
            <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee" }}>
              <p style={{ fontSize: 11, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>Equity Pool</p>
              <p style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 0", letterSpacing: -0.5 }}>{LEADER.equityPoolRemaining}%</p>
              <p style={{ fontSize: 11, color: "#888", margin: "6px 0 0" }}>128K shares remaining</p>
            </div>
          </div>

          {view === "analytics" ? (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div style={{ background: "#fff", borderRadius: 10, padding: 20, border: "1px solid #eee" }}>
                <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 4px" }}>Turnover Trend</p>
                <p style={{ fontSize: 11, color: "#888", margin: "0 0 4px" }}>Voluntary turnover rate (% annualized)</p>
                <MiniLine data={TURNOVER_DATA} maxH={120} color="#E24B4A" />
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                  {TURNOVER_DATA.map((d,i) => <span key={i} style={{ fontSize: 9, color: "#888" }}>{d.month}</span>)}
                </div>
                <div style={{ marginTop: 8, padding: "6px 10px", background: "#FCEBEB", borderRadius: 6 }}>
                  <p style={{ fontSize: 11, color: "#A32D2D", fontWeight: 500, margin: 0 }}>Trending up — 14.2% vs. 12% target</p>
                </div>
              </div>
              <div style={{ background: "#fff", borderRadius: 10, padding: 20, border: "1px solid #eee" }}>
                <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 4px" }}>Headcount Growth</p>
                <p style={{ fontSize: 11, color: "#888", margin: "0 0 4px" }}>Total employees</p>
                <MiniLine data={HEADCOUNT_DATA} maxH={120} color="#185FA5" />
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                  {HEADCOUNT_DATA.map((d,i) => <span key={i} style={{ fontSize: 9, color: "#888" }}>{d.month}</span>)}
                </div>
                <div style={{ marginTop: 8, padding: "6px 10px", background: "#E6F1FB", borderRadius: 6 }}>
                  <p style={{ fontSize: 11, color: "#185FA5", fontWeight: 500, margin: 0 }}>+137 in 6 months — Phoenix DC driving growth</p>
                </div>
              </div>
              <div style={{ background: "#fff", borderRadius: 10, padding: 20, border: "1px solid #eee" }}>
                <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 12px" }}>Headcount by Department</p>
                {DEPT_HC.map((d, i) => (
                  <div key={i} style={{ marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <span style={{ width: 8, height: 8, borderRadius: "50%", background: d.color, display: "inline-block" }} />
                        <span>{d.label}</span>
                      </div>
                      <span style={{ fontWeight: 500 }}>{d.count} <span style={{ color: d.count > d.plan ? "#A32D2D" : "#888", fontWeight: 400, fontSize: 11 }}>/ {d.plan} plan</span></span>
                    </div>
                    <div style={{ height: 6, background: "#f0efe9", borderRadius: 3, overflow: "hidden" }}>
                      <div style={{ height: "100%", background: d.color, borderRadius: 3, width: `${(d.count / 1300) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ background: "#fff", borderRadius: 10, padding: 20, border: "1px solid #eee" }}>
                <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 12px" }}>Comp Cycle Progress</p>
                {[
                  { label: "Salary adjustments approved", done: 0, total: 142, color: "#FAEEDA" },
                  { label: "Equity grants assigned", done: 212, total: 340, color: "#EEEDFE", unit: "K shares" },
                  { label: "360 reviews completed", done: 1730, total: 2218, color: "#E1F5EE" },
                  { label: "Calibration sessions", done: 4, total: 8, color: "#E6F1FB" },
                  { label: "Promotion decisions", done: 0, total: 68, color: "#FFF0E6" },
                ].map((p, i) => (
                  <div key={i} style={{ marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 3 }}>
                      <span>{p.label}</span>
                      <span style={{ fontWeight: 500 }}>{p.done}<span style={{ color: "#888", fontWeight: 400 }}>/{p.total}{p.unit ? ` ${p.unit}` : ""}</span></span>
                    </div>
                    <div style={{ height: 6, background: "#f0efe9", borderRadius: 3, overflow: "hidden" }}>
                      <div style={{ height: "100%", background: p.done / p.total > 0.7 ? "#1D9E75" : p.done / p.total > 0.4 ? "#EF9F27" : "#E24B4A", borderRadius: 3, width: `${(p.done / p.total) * 100}%` }} />
                    </div>
                  </div>
                ))}
                <div style={{ marginTop: 12, padding: "8px 12px", background: "#FAEEDA", borderRadius: 6 }}>
                  <p style={{ fontSize: 11, color: "#854F0B", fontWeight: 500, margin: 0 }}>Comp cycle deadline: March 31 — 3 days remaining</p>
                </div>
              </div>
              <div style={{ background: "#fff", borderRadius: 10, padding: 20, border: "1px solid #eee" }}>
                <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 12px" }}>Recruiting Funnel</p>
                {[
                  { stage: "Applications", count: 2840, width: 100, color: "#E6F1FB" },
                  { stage: "Phone screen", count: 624, width: 22, color: "#85B7EB" },
                  { stage: "HM interview", count: 312, width: 11, color: "#185FA5" },
                  { stage: "Final round", count: 156, width: 5.5, color: "#0F6E56" },
                  { stage: "Offers", count: 78, width: 2.7, color: "#1D9E75" },
                  { stage: "Hires MTD", count: 47, width: 1.7, color: "#2D8B4E" },
                ].map((s, i) => (
                  <div key={i} style={{ marginBottom: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 3 }}>
                      <span>{s.stage}</span>
                      <span style={{ fontWeight: 500 }}>{s.count.toLocaleString()}</span>
                    </div>
                    <div style={{ height: 8, background: "#f0efe9", borderRadius: 4, overflow: "hidden" }}>
                      <div style={{ height: "100%", background: s.color, borderRadius: 4, width: `${Math.max(s.width, 2)}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ background: "#fff", borderRadius: 10, padding: 20, border: "1px solid #eee" }}>
                <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 12px" }}>Key Risks & Alerts</p>
                {[
                  { label: "Engineering turnover", value: "18.4%", status: "Critical", color: "#A32D2D", bg: "#FCEBEB" },
                  { label: "Workday sync issue", value: "Blocked", status: "P1 escalation", color: "#A32D2D", bg: "#FCEBEB" },
                  { label: "I-9 expirations", value: "14 employees", status: "Time-sensitive", color: "#854F0B", bg: "#FAEEDA" },
                  { label: "Phoenix DC ramp", value: "40% to target", status: "Behind", color: "#854F0B", bg: "#FAEEDA" },
                  { label: "Offer acceptance", value: "81%", status: "Declining", color: "#854F0B", bg: "#FAEEDA" },
                  { label: "eNPS", value: "28 (was 34)", status: "Dropped", color: "#A32D2D", bg: "#FCEBEB" },
                ].map((r, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "7px 0", borderBottom: i < 5 ? "1px solid #f5f5f2" : "none" }}>
                    <div>
                      <p style={{ fontSize: 12, margin: 0, fontWeight: 500 }}>{r.label}</p>
                      <p style={{ fontSize: 11, color: "#888", margin: 0 }}>{r.value}</p>
                    </div>
                    <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: 5, background: r.bg, color: r.color, fontWeight: 600 }}>{r.status}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Tabs */}
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <div style={{ display: "flex", gap: 4, flex: 1, flexWrap: "wrap" }}>
                  {TABS.map(t => (
                    <button key={t} onClick={() => { setActiveTab(t); setSelectedItem(null); }} style={{ fontSize: 12, padding: "5px 14px", borderRadius: 6, background: activeTab === t ? "#1a1a1a" : "#fff", color: activeTab === t ? "#fff" : "#666", border: activeTab === t ? "none" : "1px solid #e0e0e0", cursor: "pointer", fontWeight: activeTab === t ? 500 : 400 }}>
                      {t} <span style={{ opacity: 0.7 }}>({tabCounts[t]})</span>
                    </button>
                  ))}
                </div>
                {completedToday > 0 && (
                  <button onClick={() => setShowCompleted(!showCompleted)} style={{ fontSize: 11, padding: "4px 10px", borderRadius: 5, background: showCompleted ? "#f0efe9" : "transparent", color: "#888", border: "1px solid #e0e0e0", cursor: "pointer" }}>
                    {showCompleted ? "Hide" : "Show"} completed ({completedToday})
                  </button>
                )}
              </div>

              {/* Split: list + detail */}
              <div style={{ display: "grid", gridTemplateColumns: sl ? "1fr 1.1fr" : "1fr", gap: 12 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: 520, overflowY: "auto", paddingRight: 4 }}>
                  {items.length === 0 && <div style={{ padding: 40, textAlign: "center", color: "#888", fontSize: 13 }}>All caught up in this queue!</div>}
                  {items.map(item => {
                    const isDone = actionedIds.has(item.id);
                    const isDismissed = dismissedIds.has(item.id);
                    const isSelected = selectedItem === item.id;
                    const borderColor = item.priority === "critical" ? "#E24B4A" : item.priority === "high" ? "#EF9F27" : "#85B7EB";
                    return (
                      <div key={item.id} onClick={() => !isDone && !isDismissed && setSelectedItem(isSelected ? null : item.id)} style={{ background: isSelected ? "#f7f6f3" : "#fff", border: `1px solid ${isSelected ? "#ccc" : "#eee"}`, borderLeft: `3px solid ${borderColor}`, borderRadius: 8, padding: "10px 12px", cursor: isDone || isDismissed ? "default" : "pointer", opacity: isDone || isDismissed ? 0.45 : 1, transition: "all 0.15s" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <PriorityDot priority={item.priority} />
                          <span style={{ fontWeight: 500, fontSize: 13, flex: 1, lineHeight: 1.3 }}>{item.title}</span>
                          <StatusBadge status={item.status} />
                        </div>
                        <p style={{ fontSize: 11, color: "#888", margin: "4px 0 0 12px", lineHeight: 1.4 }}>{item.subtitle.slice(0, 100)}{item.subtitle.length > 100 ? "..." : ""}</p>
                        <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 5, marginLeft: 12 }}>
                          {item.signals.slice(0, 2).map((sg, i) => (
                            <span key={i} style={{ fontSize: 9, padding: "1px 6px", borderRadius: 4, background: sg.bg, color: sg.color }}>{sg.label}</span>
                          ))}
                          {item.signals.length > 2 && <span style={{ fontSize: 9, color: "#888" }}>+{item.signals.length - 2}</span>}
                        </div>
                        {(isDone || isDismissed) && <p style={{ fontSize: 10, color: isDone ? "#0F6E56" : "#888", margin: "4px 0 0 12px", fontWeight: 500 }}>{isDone ? "Actioned" : "Dismissed"}</p>}
                      </div>
                    );
                  })}
                </div>

                {sl && (
                  <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 10, padding: 20, maxHeight: 520, overflowY: "auto" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 12 }}>
                      <div>
                        <p style={{ fontWeight: 600, fontSize: 15, margin: 0, lineHeight: 1.3 }}>{sl.title}</p>
                        <p style={{ fontSize: 12, color: "#888", margin: "4px 0 0" }}>{sl.category}</p>
                      </div>
                      <StatusBadge status={sl.status} />
                    </div>
                    <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
                      <span style={{ fontSize: 11, padding: "3px 8px", borderRadius: 5, background: "#f0efe9", color: "#555" }}>Impact: {sl.impact}</span>
                      <span style={{ fontSize: 11, padding: "3px 8px", borderRadius: 5, background: sl.priority === "critical" ? "#FCEBEB" : sl.priority === "high" ? "#FAEEDA" : "#E6F1FB", color: sl.priority === "critical" ? "#A32D2D" : sl.priority === "high" ? "#854F0B" : "#185FA5" }}>{sl.priority}</span>
                    </div>

                    <p style={{ fontSize: 13, color: "#444", lineHeight: 1.6, margin: "0 0 16px" }}>{sl.subtitle}</p>

                    <p style={{ fontSize: 11, color: "#888", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 500 }}>Signals</p>
                    <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 16 }}>
                      {sl.signals.map((sg, i) => (
                        <span key={i} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 5, background: sg.bg, color: sg.color }}>{sg.label}</span>
                      ))}
                    </div>

                    <p style={{ fontSize: 11, color: "#888", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 500 }}>Recommended action</p>
                    <div style={{ background: "#FAFAF8", borderRadius: 8, padding: 14, marginBottom: 14, border: "1px solid #f0efe9" }}>
                      <p style={{ fontSize: 13, lineHeight: 1.6, margin: 0 }}>{sl.action}</p>
                    </div>

                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      <button onClick={() => handleAction(sl.id)} style={{ fontSize: 12, padding: "8px 20px", borderRadius: 6, background: "#1a1a1a", color: "#fff", border: "none", cursor: "pointer", fontWeight: 500 }}>
                        {sl.status === "Pending approval" || sl.status === "Compliance required" ? "Approve" : sl.status === "Blocked" ? "Authorize workaround" : "Take action"}
                      </button>
                      <button onClick={() => handleDismiss(sl.id)} style={{ fontSize: 12, padding: "8px 16px", borderRadius: 6, background: "transparent", color: "#888", border: "1px solid #ddd", cursor: "pointer" }}>Defer</button>
                      <button onClick={() => handleChat(`Tell me more about ${sl.title}`)} style={{ fontSize: 12, padding: "8px 16px", borderRadius: 6, background: "transparent", color: "#185FA5", border: "1px solid #85B7EB", cursor: "pointer" }}>Ask Claude</button>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Right: Claude chat */}
        <div style={{ width: 340, flexShrink: 0, background: "#fff", border: "1px solid #eee", borderRadius: 12, display: "flex", flexDirection: "column", overflow: "hidden", height: "calc(100vh - 100px)", position: "sticky", top: 16 }}>
          <div style={{ padding: "10px 16px", borderBottom: "1px solid #eee", display: "flex", alignItems: "center", gap: 8, background: "#FAFAF8" }}>
            <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#D4A574", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="#fff"/></svg>
            </div>
            <span style={{ fontWeight: 600, fontSize: 13 }}>Claude</span>
            <span style={{ fontSize: 11, color: "#888" }}>People Ops copilot</span>
          </div>

          <div style={{ flex: 1, padding: 14, overflowY: "auto", display: "flex", flexDirection: "column", gap: 10 }}>
            {chatMsgs.map((m, i) => (
              <div key={i} style={{ alignSelf: m.from === "user" ? "flex-end" : "flex-start", maxWidth: "92%", background: m.from === "user" ? "#E6F1FB" : "#FAFAF8", borderRadius: m.from === "user" ? "10px 10px 2px 10px" : "10px 10px 10px 2px", padding: "10px 14px", border: m.from === "user" ? "none" : "1px solid #f0efe9" }}>
                <p style={{ fontSize: 12, lineHeight: 1.6, margin: 0, whiteSpace: "pre-wrap" }}>{renderText(m.text)}</p>
              </div>
            ))}
            {chatLoading && (
              <div style={{ alignSelf: "flex-start", background: "#FAFAF8", borderRadius: "10px 10px 10px 2px", padding: "10px 14px", border: "1px solid #f0efe9" }}>
                <div style={{ display: "flex", gap: 4 }}>
                  {[0, 1, 2].map(i => <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: "#ccc", animation: `pulse 1s ${i * 0.2}s infinite` }} />)}
                </div>
                <style>{`@keyframes pulse { 0%,100% { opacity:0.3 } 50% { opacity:1 } }`}</style>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div style={{ padding: "10px 14px", borderTop: "1px solid #eee", background: "#FAFAF8" }}>
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 8 }}>
              {["Comp cycle status", "Turnover risks", "Recruiting pipeline", "Review progress", "ThredUp market"].map((sg, i) => (
                <button key={i} onClick={() => handleChat(sg)} style={{ fontSize: 10, padding: "4px 8px", borderRadius: 5, background: "#fff", color: "#666", border: "1px solid #e0e0e0", cursor: "pointer" }}>{sg}</button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleChat()} placeholder="Ask about people ops, comp, hiring..." style={{ flex: 1, fontSize: 12, padding: "8px 12px", borderRadius: 8, border: "1px solid #ddd", outline: "none", background: "#fff" }} />
              <button onClick={() => handleChat()} style={{ fontSize: 12, padding: "8px 14px", borderRadius: 8, background: "#1a1a1a", color: "#fff", border: "none", cursor: "pointer", fontWeight: 500 }}>Send</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
