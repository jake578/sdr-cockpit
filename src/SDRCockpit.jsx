import { useState, useRef, useEffect, useCallback } from "react";

const REP = { name: "Sarah Kim", initials: "SK", title: "Senior Analyst — Enterprise, North America", quarter: "Q1 2026", week: "Week 11 of 13", quota: 520000, pipeline: 431000, meetingsTarget: 48, meetingsBooked: 41, emailReplyRate: 16.8, teamAvgReply: 12.1, replyToMeeting: 41, teamAvgMeeting: 32, activitiesWeek: 154, emailAct: 82, callAct: 48, liAct: 24 };

const TABS = ["Hot signals", "Re-engage", "New accounts", "Follow-ups"];

const mkLead = (id, name, company, role, stage, size, score, signals, message, priority) => ({ id, name, company, role, stage, size, score, signals, message, priority });
const sig = (label, type) => {
  const m = { intent: { bg: "#FAEEDA", color: "#854F0B" }, content: { bg: "#E6F1FB", color: "#185FA5" }, growth: { bg: "#E1F5EE", color: "#0F6E56" }, tech: { bg: "#EEEDFE", color: "#534AB7" }, risk: { bg: "#FCEBEB", color: "#A32D2D" } };
  return { label, ...(m[type] || m.intent) };
};

const ALL_LEADS = {
  "Hot signals": [
    mkLead(1,"David Okonkwo","TrueNorth Financial","VP of Data Engineering","Series C","620 emp",96,[sig("Pricing page 5x this week","intent"),sig("Downloaded Maia whitepaper","content"),sig("Evaluating Informatica replacement","tech")],"Hi David — noticed TrueNorth's data team has been exploring our platform. A lot of financial services orgs are replacing legacy ETL with Matillion + Snowflake to cut pipeline delivery from months to weeks. Maia, our agentic AI, automates up to 90% of the repetitive pipeline work. Worth 15 minutes?","critical"),
    mkLead(2,"Rachel Thornton","Apex Logistics","Director of Analytics","PE-backed","1,400 emp",91,[sig("Attended Deep Dish Data webinar","content"),sig("Hiring 3 data engineers","growth")],"Rachel — loved your question at Deep Dish Data about migrating legacy Informatica jobs. We've helped logistics companies consolidate 4,000+ mappings into Matillion in under 5 months. With the team you're building, timing could be perfect. Quick call next Tuesday?","critical"),
    mkLead(3,"James Moretti","Helios Health Systems","CTO","Series B","340 emp",88,[sig("New Snowflake contract signed","growth"),sig("Viewed Matillion + Snowflake page","content")],"Congrats on the Snowflake deal, James. Most health-tech CTOs pair Snowflake with Matillion's Data Productivity Cloud to get pipelines running in days — with native CDC and no-code connectors. Cisco, DocuSign, and LSEG all run on us. 15 min to show you the fit?","critical"),
    mkLead(4,"Priya Vasquez","NovaBuild Construction","Head of BI","Mid-Market","900 emp",85,[sig("Requested Gartner MQ report","intent"),sig("Databricks customer","tech")],"Hi Priya — saw you downloaded our Gartner Magic Quadrant report. Matillion was named a Challenger for the 3rd year running, and our native Databricks integration is a big reason why. Happy to walk you through how BI teams like yours are cutting pipeline delivery time in half.","high"),
    mkLead(5,"Marcus Chen","Ridgepoint Capital","Head of Data Platform","PE Fund","180 emp",83,[sig("Opened 4 emails in sequence","intent"),sig("Portfolio co uses Matillion","growth")],"Marcus — looks like the data platform consolidation topic resonated. One of your portfolio companies is already on Matillion, and we're seeing more PE funds standardize their data stack across the portfolio. 15 min to walk through the playbook?","high"),
    mkLead(6,"Nina Petrova","Solaris Energy","Sr. Data Engineer","Enterprise","4,200 emp",80,[sig("Watched demo video 2x","content"),sig("Redshift heavy user","tech"),sig("Commented on Matillion LI post","growth")],"Nina — saw your comment on our pipeline orchestration post. As a Redshift power user, you'd love how Matillion pushes transformations down to your warehouse natively — no data movement, no overhead. Our Data Productivity Cloud is free to start. Want to take it for a spin?","high"),
    mkLead(7,"Carlos Mendes","Vantage Retail Group","VP Data & Analytics","Enterprise","6,800 emp",78,[sig("Competitor eval (Fivetran)","risk"),sig("Viewed comparison page","intent")],"Carlos — noticed Vantage is evaluating data integration tools. A lot of retail analytics teams start with Fivetran for loading but quickly outgrow it on the transformation side. Matillion does both in one platform with visual orchestration your whole team can use. Worth a comparison call?","high"),
    mkLead(8,"Aisha Rahman","Zenith Pharma","Director of Data Engineering","Enterprise","3,100 emp",76,[sig("Attended Snowflake Summit session","content"),sig("Snowflake Marketplace interest","growth")],"Aisha — great seeing Zenith represented at Snowflake Summit. We just launched the Data Productivity Cloud natively on Snowflake Marketplace, so your team can deploy through your existing ecosystem. Pharma data teams love the no-code CDC pipelines. Quick demo?","medium"),
    mkLead(9,"Derek Lawson","Pinnacle Insurance","Chief Data Officer","Enterprise","8,500 emp",74,[sig("Downloaded ROI calculator","intent"),sig("MRH Trowe case study viewed","content")],"Derek — saw you checked out our ROI calculator and the MRH Trowe case study. They saved 5,000+ hours automating policy processing with Matillion + Snowflake Document AI. At Pinnacle's scale, the impact could be even bigger. Want to model it out together?","medium"),
    mkLead(10,"Sophie Lindgren","Nordic Freight","Head of Analytics","Mid-Market","520 emp",72,[sig("Signed up for free trial","growth"),sig("Built 2 pipelines in sandbox","content")],"Sophie — nice work getting those first pipelines built in the sandbox! Most logistics teams find the visual designer clicks fast. Want me to set up a 15-min call with our SE to show you the CDC connectors and scheduling features that really unlock the value?","medium"),
  ],
  "Re-engage": [
    mkLead(11,"Tom Nakamura","Ridgeline Retail","Sr. Data Engineer","Enterprise","3,200 emp",67,[sig("Demo 45 days ago — went dark","intent"),sig("Re-visited docs this week","content")],"Tom — circling back on our conversation last month. I noticed you were back in our docs. We just shipped new Grid variable support and API-driven agent provisioning that might solve the migration blockers you mentioned. Worth a second look?","medium"),
    mkLead(12,"Angela Prieto","SummitEdge Insurance","VP Data & Analytics","Enterprise","5,100 emp",63,[sig("Champion left — new VP hired","risk"),sig("Policy automation use case","growth")],"Angela — welcome to SummitEdge! Your predecessor was evaluating Matillion for automating policy data processing. MRH Trowe saved 5,000+ hours with our platform + Snowflake Document AI. I'd love to bring you up to speed.","medium"),
    mkLead(13,"Ryan Cho","Westfield Media","Data Platform Lead","Series D","450 emp",60,[sig("Opened proposal email 3x","intent"),sig("Budget cycle Q2","intent")],"Ryan — I know timing wasn't right last quarter. With Q2 budgets coming up, wanted to flag that we've added native dbt orchestration inside Matillion — I remember that was a key requirement. Quick sync to revisit?","medium"),
    mkLead(14,"Maria Santos","Atlas Biotech","Director of Engineering","Series C","280 emp",58,[sig("Evaluated 6 mo ago — no decision","intent"),sig("Just raised $40M Series C","growth")],"Maria — congrats on the Series C! When we spoke 6 months ago, scaling the data team was the blocker. With fresh funding and Maia now available to automate 90% of pipeline busywork, the ROI case looks very different. Worth revisiting?","medium"),
    mkLead(15,"Patrick O'Brien","Keystone Financial","VP of IT","Enterprise","2,600 emp",55,[sig("AE handoff stalled","risk"),sig("Still on legacy SSIS","tech")],"Patrick — I know there was a transition on our end. Wanted to personally re-introduce myself and pick up where things left off. We've helped several financial services firms migrate off SSIS to the cloud. Still exploring that path?","low"),
    mkLead(16,"Hannah Bergström","Polar Shipping","Head of Data","Mid-Market","700 emp",53,[sig("Trial expired 60 days ago","intent"),sig("Clicked re-activation email","content")],"Hannah — saw you clicked through on the re-activation email. Since your trial, we've added Snowflake Marketplace native deployment and new CDC connectors. Want to pick up where you left off with a fresh sandbox?","low"),
    mkLead(17,"Vikram Patel","Cascadia Health","CTO","Enterprise","4,800 emp",50,[sig("Webinar no-show — rescheduled","content"),sig("Healthcare compliance reqs","tech")],"Vikram — sorry we missed you at the webinar. I've got the recording plus a healthcare-specific compliance brief covering HIPAA data pipelines with end-to-end encryption. Want me to send those over and find 15 min?","low"),
    mkLead(18,"Lisa Yamamoto","Brightpath EdTech","Data Eng Manager","Series B","160 emp",48,[sig("Spoke at conference re: data challenges","growth"),sig("Previously cold — warming","intent")],"Lisa — caught your talk at DataConnect about scaling pipelines with a small team. That's exactly what Maia solves — like adding 3 data engineers without the headcount. Would love to show you what it looks like.","low"),
  ],
  "New accounts": [
    mkLead(19,"Kwame Asante","Meridian Manufacturing","Director of IT","Mid-Market","780 emp",58,[sig("Oracle DW on-prem","risk"),sig("Cloud migration initiative","content")],"Kwame — heard Meridian is exploring a cloud migration off Oracle. We helped a global manufacturer migrate 3,000 Oracle tables and 4,000+ ETL mappings to Snowflake + Matillion in under 5 months. Happy to share the playbook.","medium"),
    mkLead(20,"Elena Dubois","Cascade Analytics","Founder & CEO","Series A","65 emp",54,[sig("Redshift power user","tech"),sig("Scaling data team","growth")],"Elena — as Cascade scales its analytics practice, Matillion's native Redshift integration lets your team build pipelines without code while engineers focus on the hard problems. Data Productivity Cloud is free to start.","low"),
    mkLead(21,"Brian Walsh","Sterling Hospitality","VP of Technology","Enterprise","12,000 emp",52,[sig("ICP match — hospitality","growth"),sig("Posted about data modernization","content")],"Brian — your LinkedIn post about modernizing the guest data stack resonated. Hospitality companies using Matillion consolidate 20+ data sources into a single cloud warehouse in weeks. Our visual designer means even non-coders can build pipelines.","low"),
    mkLead(22,"Jasmine Reyes","Catalyst Financial","Head of Data Eng","Series C","350 emp",50,[sig("Snowflake — no ETL tool","tech"),sig("Job posting: pipeline scaling","growth")],"Jasmine — noticed Catalyst is hiring for pipeline roles. Before you scale headcount, take a look at how Matillion + Maia can 10x your existing team's output on Snowflake. Most teams see delivery drop from months to weeks.","low"),
    mkLead(23,"Oliver Tran","Pacific Coast Logistics","Director of Analytics","Mid-Market","950 emp",48,[sig("Competitor customer (Talend)","risk"),sig("Contract renewal Q2","intent")],"Oliver — with your Talend renewal coming up in Q2, it might be worth seeing what's changed. Matillion is cloud-native, faster to deploy, and our Gartner Challenger recognition 3 years running speaks to the momentum. Quick comparison call?","low"),
    mkLead(24,"Fatima Al-Hassan","Orion Aerospace","Chief Data Officer","Enterprise","7,200 emp",46,[sig("AWS re:Invent attendee","content"),sig("Redshift + S3 heavy usage","tech")],"Fatima — with Orion's investment in AWS, Matillion's native Redshift integration and deployment on EKS + Fargate means unlimited scalability without managing infrastructure. We're built on AWS ourselves. 15 min to show you?","low"),
    mkLead(25,"Gregory Novak","Vertex SaaS","VP Engineering","Series B","200 emp",44,[sig("Databricks — scaling analytics","tech"),sig("G2 research on ETL tools","intent")],"Gregory — saw Vertex is researching ETL solutions on G2. If you're on Databricks, Matillion's native integration means your team can build and manage pipelines without leaving the ecosystem. Our low-code designer gets analysts self-serve in days.","low"),
    mkLead(26,"Samantha Lee","Greenfield AgTech","Data Platform Lead","Series A","90 emp",42,[sig("Snowflake startup program","growth"),sig("Manual CSV ingestion pain","risk")],"Samantha — if Greenfield is still manually loading CSVs into Snowflake, Matillion's Data Loader automates that in minutes with pre-built connectors — and it's free. Stop the manual grind and let your small team focus on insights.","low"),
    mkLead(27,"Daniel Okafor","BrightWave Media","Head of Mktg Analytics","Mid-Market","430 emp",40,[sig("Multi-source data (12+ sources)","intent"),sig("ThoughtSpot customer","tech")],"Daniel — as a ThoughtSpot user, you already care about self-serve analytics. Matillion feeds ThoughtSpot with clean, transformed data from 12+ sources automatically. We use this exact stack internally. Want to see how?","low"),
    mkLead(28,"Catherine Moreau","Lumière Cosmetics","Director of Digital","Mid-Market","1,100 emp",38,[sig("DTC — needs real-time inventory","growth"),sig("Shopify + BigQuery stack","tech")],"Catherine — for a DTC brand at your scale, real-time inventory visibility is everything. Matillion connects Shopify, BigQuery, and 100+ sources with pre-built connectors and real-time CDC. No more stale data.","low"),
  ],
  "Follow-ups": [
    mkLead(29,"Liam Foster","Beacon Energy","Head of Data Platform","Enterprise","2,800 emp",85,[sig("Meeting scheduled 3/18","growth"),sig("Requested ROI calculator","content")],"Liam — looking forward to our call Tuesday. I've pulled together an ROI model based on Beacon's data volume and Informatica spend. Also looping in our SE who specializes in energy. See you at 2pm CT!","critical"),
    mkLead(30,"Megan Park","Crestview Health","VP of Data","Enterprise","1,900 emp",80,[sig("Demo completed — awaiting feedback","growth"),sig("Security review in progress","content")],"Megan — hope the demo was helpful! I've sent over the security docs and SOC 2 report your team requested. Let me know if there are specific compliance questions — happy to loop in our security team.","high"),
    mkLead(31,"Andre Williams","Titan Automotive","Data Eng Manager","Enterprise","15,000 emp",78,[sig("POC approved — starting next week","growth"),sig("Needs technical resources","intent")],"Andre — great news on the POC approval! I've booked your kickoff session with our SE for Monday 3/17 at 10am CT. Sending sandbox credentials and manufacturing pipeline templates today.","high"),
    mkLead(32,"Julia Eriksson","Nordic Bank","Head of Data Governance","Enterprise","4,500 emp",75,[sig("Sent proposal — pending review","intent"),sig("Procurement involved","content")],"Julia — checking in on the proposal. Happy to jump on a call with your procurement team to walk through our enterprise licensing model. Would Thursday work?","medium"),
    mkLead(33,"Chris Donovan","Summit Telecom","Sr. Director of Data","Enterprise","6,200 emp",72,[sig("Requested customer references","content"),sig("Comparing vs dbt Cloud","intent")],"Chris — here are 3 telecom references: one Snowflake, one Databricks, one Redshift — all enterprise. On dbt: Matillion orchestrates dbt core transformations natively inside our platform. Best of both worlds.","medium"),
    mkLead(34,"Alicia Huang","PrimePath Consulting","Managing Partner","SI Partner","120 emp",70,[sig("Partner program interest","growth"),sig("3 client referrals pending","intent")],"Alicia — following up on the partner program conversation. I've got the referral agreements ready for the 3 clients you mentioned. Also want to share our new partner certification program. Call Friday?","medium"),
  ],
};

const CHAT_RESPONSES = {
  prioritize: "This week I'd stack-rank it like this:\n\n1. **David Okonkwo** (Score 96) — Actively replacing Informatica, downloaded the Maia whitepaper. Your highest-intent lead. Estimated deal size: $45K.\n2. **Liam Foster** — Meeting Tuesday, prep the ROI model. He's deep in eval.\n3. **Rachel Thornton** (Score 91) — Deep Dish Data webinar follow-up while she's warm. Hiring signal = budget exists.\n4. **Andre Williams** — POC kicks off Monday at Titan Automotive. 15K employee enterprise.\n5. **James Moretti** (Score 88) — New Snowflake contract. Perfect timing for the \"better together\" pitch.\n\nThese 5 represent ~$210K in potential pipeline. Converting just 2-3 closes your $89K gap.",
  beacon: "**Beacon Energy prep sheet — Liam Foster, 3/18 at 2pm CT**\n\nCompany: 2,800 employees, energy sector, enterprise\nRole: Head of Data Platform — technical buyer\nPain: Legacy Informatica spend, slow pipeline delivery, scaling issues\n\n**Talk track:**\n• Lead with the manufacturing migration case study — 3,000 Oracle tables, 42 data sources, 5 months. Similar enterprise scale.\n• He requested an ROI calculator — have the TCO comparison loaded and ready to screenshare.\n• Emphasize Matillion's PipelineOS and auto-scaling on EKS/Fargate — energy companies love the \"pay for what you use\" model.\n\n**SE joining:** Energy sector specialist\n**Ask for:** Technical requirements doc, decision timeline, and intro to the economic buyer.",
  conversion: "Your funnel this quarter vs team:\n\n**Email → Reply: 16.8%** (team 12.1%) — +4.7pp\n**Reply → Meeting: 41%** (team 32%) — +9pp\n**Meeting → Opp: 28%** (team 24%) — +4pp\n**Opp → Closed: 22%** (team 19%) — +3pp\n\nYour biggest lever is **volume**. At your conversion rates, 15 more emails/day = ~2.5 extra meetings/week. That's the fastest path to closing the $89K gap in 2 weeks.\n\nWhat's working: The personalized cloud-platform angle (mentioning their specific Snowflake/Databricks/Redshift stack) is your best template — 21% reply rate vs 11% for the generic version.\n\nWhat to test: Your cold LinkedIn messages are converting at just 8%. Try leading with a customer proof point instead of asking for time.",
  reengage: "Top re-engage bets from your 8 stalled deals:\n\n1. **Tom Nakamura** (Ridgeline Retail) — Went dark after demo but came back to docs this week. New Grid variable support fixes his exact migration blocker. Est. $38K.\n2. **Maria Santos** (Atlas Biotech) — Just raised $40M Series C. The budget objection from 6 months ago is solved. Est. $28K.\n3. **Ryan Cho** (Westfield Media) — Opened your proposal email 3x. Q2 budget cycle starting NOW. The native dbt orchestration we added solves his requirement. Est. $32K.\n4. **Angela Prieto** (SummitEdge Insurance) — New VP replacing your old champion. Fresh eyes, no baggage. The MRH Trowe case study is the perfect hook. Est. $55K.\n\nCombined potential: **~$153K pipeline**. Maria and Ryan are the fastest to close — both had prior eval work done.",
  fallback: "Based on your current pipeline:\n\nYou're at **$431K of $520K** quota (82.9%) with **34 active leads** across 4 categories. Your conversion rates are above team average across the entire funnel.\n\nThe fastest path to closing the $89K gap:\n• Convert 2-3 hot signal leads (avg deal size $35-45K)\n• Keep the 6 follow-up deals moving — especially the Beacon Energy and Titan Automotive POC\n• Re-engage Maria Santos and Ryan Cho — both had prior eval work done\n\nWant me to drill into any specific account, build a call prep sheet, or draft a custom sequence?"
};

const WEEKLY_DATA = [
  { day: "Mon", emails: 18, calls: 12, li: 5, meetings: 2 },
  { day: "Tue", emails: 22, calls: 10, li: 4, meetings: 1 },
  { day: "Wed", emails: 16, calls: 8, li: 3, meetings: 2 },
  { day: "Thu", emails: 14, calls: 11, li: 3, meetings: 1 },
  { day: "Fri", emails: 12, calls: 7, li: 2, meetings: 0 },
];

const PIPELINE_DATA = [
  { week: "W1", value: 42 }, { week: "W2", value: 78 }, { week: "W3", value: 115 },
  { week: "W4", value: 168 }, { week: "W5", value: 210 }, { week: "W6", value: 248 },
  { week: "W7", value: 289 }, { week: "W8", value: 325 }, { week: "W9", value: 370 },
  { week: "W10", value: 401 }, { week: "W11", value: 431 },
];

function MiniBar({ data, maxH = 60 }) {
  const mx = Math.max(...data.map(d => d.emails + d.calls + d.li));
  return (
    <div style={{ display: "flex", alignItems: "end", gap: 6, height: maxH, marginTop: 8 }}>
      {data.map((d, i) => {
        const total = d.emails + d.calls + d.li;
        const h = (total / mx) * maxH;
        return (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
            <div style={{ width: "100%", borderRadius: 3, overflow: "hidden", height: h, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
              <div style={{ height: (d.emails / total) * h, background: "#85B7EB" }} />
              <div style={{ height: (d.calls / total) * h, background: "#AFA9EC" }} />
              <div style={{ height: (d.li / total) * h, background: "#5DCAA5" }} />
            </div>
            <span style={{ fontSize: 9, color: "#888" }}>{d.day}</span>
          </div>
        );
      })}
    </div>
  );
}

function MiniLine({ data, maxH = 55 }) {
  const mx = Math.max(...data.map(d => d.value));
  const pts = data.map((d, i) => ({ x: (i / (data.length - 1)) * 100, y: maxH - (d.value / mx) * (maxH - 8) }));
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const area = path + ` L100,${maxH} L0,${maxH} Z`;
  return (
    <svg viewBox={`0 0 100 ${maxH}`} style={{ width: "100%", height: maxH, marginTop: 8 }} preserveAspectRatio="none">
      <defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1D9E75" stopOpacity="0.2" /><stop offset="100%" stopColor="#1D9E75" stopOpacity="0" /></linearGradient></defs>
      <path d={area} fill="url(#pg)" />
      <path d={path} fill="none" stroke="#1D9E75" strokeWidth="1.5" />
      <circle cx={pts[pts.length-1].x} cy={pts[pts.length-1].y} r="2.5" fill="#1D9E75" />
    </svg>
  );
}

function ScoreBadge({ score }) {
  const c = score >= 85 ? { bg: "#FCEBEB", color: "#A32D2D" } : score >= 70 ? { bg: "#FAEEDA", color: "#854F0B" } : score >= 50 ? { bg: "#E6F1FB", color: "#185FA5" } : { bg: "#F1EFE8", color: "#5F5E5A" };
  return <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: 5, background: c.bg, color: c.color, fontWeight: 600, whiteSpace: "nowrap" }}>{score}</span>;
}

function PriorityDot({ priority }) {
  const c = { critical: "#E24B4A", high: "#EF9F27", medium: "#85B7EB", low: "#B4B2A9" };
  return <span style={{ width: 6, height: 6, borderRadius: "50%", background: c[priority] || c.low, display: "inline-block", flexShrink: 0 }} />;
}

export default function AnalystCockpit() {
  const [activeTab, setActiveTab] = useState("Hot signals");
  const [editingId, setEditingId] = useState(null);
  const [editedMessages, setEditedMessages] = useState({});
  const [sentIds, setSentIds] = useState(new Set());
  const [skippedIds, setSkippedIds] = useState(new Set());
  const [chatInput, setChatInput] = useState("");
  const [chatMsgs, setChatMsgs] = useState([
    { from: "claude", text: "Good morning, Sarah. You're **82.9% to quota** with 2 weeks left — **$89K** to close the gap." },
    { from: "claude", text: "**David Okonkwo** at TrueNorth is your hottest lead — 5 pricing page visits this week plus the Maia whitepaper. He's replacing Informatica, your highest-converting use case (34% demo-to-opp)." },
    { from: "claude", text: "You have **34 actions** queued today. Your reply rate is 16.8% — the personalized cloud-platform angle is outperforming old templates by 4.7pp. Let's keep that momentum going." },
  ]);
  const [chatLoading, setChatLoading] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);
  const [showSent, setShowSent] = useState(false);
  const [view, setView] = useState("queue");
  const chatEndRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [chatMsgs, chatLoading]);

  const pctQuota = Math.round((REP.pipeline / REP.quota) * 1000) / 10;
  const remaining = REP.quota - REP.pipeline;

  const allLeads = Object.values(ALL_LEADS).flat();
  const leads = (ALL_LEADS[activeTab] || []).filter(l => showSent || (!sentIds.has(l.id) && !skippedIds.has(l.id)));
  const tabCounts = {};
  TABS.forEach(t => { tabCounts[t] = (ALL_LEADS[t] || []).filter(l => !sentIds.has(l.id) && !skippedIds.has(l.id)).length; });
  const totalActions = Object.values(tabCounts).reduce((a, b) => a + b, 0);
  const completedToday = sentIds.size + skippedIds.size;

  const handleSend = (id) => { setSentIds(prev => new Set([...prev, id])); setEditingId(null); setSelectedLead(null); };
  const handleSkip = (id) => { setSkippedIds(prev => new Set([...prev, id])); setSelectedLead(null); };

  const handleChat = useCallback((text) => {
    const q = text || chatInput;
    if (!q.trim()) return;
    setChatMsgs(prev => [...prev, { from: "user", text: q }]);
    setChatInput("");
    setChatLoading(true);
    setTimeout(() => {
      const ql = q.toLowerCase();
      let reply = CHAT_RESPONSES.fallback;
      if (ql.includes("prioritize") || ql.includes("focus") || ql.includes("priority")) reply = CHAT_RESPONSES.prioritize;
      else if (ql.includes("beacon") || ql.includes("prep") || ql.includes("liam")) reply = CHAT_RESPONSES.beacon;
      else if (ql.includes("conversion") || ql.includes("rate") || ql.includes("funnel")) reply = CHAT_RESPONSES.conversion;
      else if (ql.includes("stalled") || ql.includes("re-engage") || ql.includes("reengage")) reply = CHAT_RESPONSES.reengage;
      else {
        const mentionedLead = allLeads.find(l => ql.includes(l.name.split(" ")[0].toLowerCase()) || ql.includes(l.company.toLowerCase()));
        if (mentionedLead) reply = `**${mentionedLead.name} — ${mentionedLead.company}**\n\nRole: ${mentionedLead.role}\nStage: ${mentionedLead.stage} · ${mentionedLead.size}\nIntent Score: ${mentionedLead.score}\nSignals: ${mentionedLead.signals.map(s => s.label).join(", ")}\n\nRecommended next step: ${mentionedLead.score >= 80 ? "High-priority outreach — send the suggested email today and follow up with a call within 48 hours." : mentionedLead.score >= 60 ? "Warm outreach — send the email and monitor engagement. If they open 2x+, escalate to a call." : "Nurture sequence — add to a 3-touch cadence and monitor for intent signals."}`;
      }
      setChatMsgs(prev => [...prev, { from: "claude", text: reply }]);
      setChatLoading(false);
    }, 800 + Math.random() * 600);
  }, [chatInput, allLeads]);

  const renderText = (text) => text.split("\n").map((line, i) => (
    <span key={i}>{i > 0 && <br />}{line.split("**").map((part, j) => j % 2 === 1 ? <strong key={j}>{part}</strong> : part)}</span>
  ));

  const sl = selectedLead ? allLeads.find(l => l.id === selectedLead) : null;
  const slMsg = sl ? (editedMessages[sl.id] || sl.message) : "";

  return (
    <div style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif", background: "#FAFAF8", minHeight: "100vh" }}>
      {/* Top nav */}
      <div style={{ background: "#fff", borderBottom: "1px solid #eee", padding: "0 24px", display: "flex", alignItems: "center", height: 52 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginRight: 32 }}>
          <svg width="20" height="20" viewBox="0 0 24 24"><rect width="24" height="24" rx="4" fill="#1D9E75"/><text x="4" y="17" fontSize="13" fontWeight="700" fill="#fff">M</text></svg>
          <span style={{ fontWeight: 600, fontSize: 15, letterSpacing: -0.3 }}>Matillion</span>
          <span style={{ fontSize: 12, color: "#888", marginLeft: 4 }}>Analyst Cockpit</span>
        </div>
        <div style={{ display: "flex", gap: 2 }}>
          {["queue", "analytics"].map(v => (
            <button key={v} onClick={() => setView(v)} style={{ fontSize: 13, padding: "6px 16px", borderRadius: 6, background: view === v ? "#f0efe9" : "transparent", color: view === v ? "#1a1a1a" : "#888", border: "none", cursor: "pointer", fontWeight: view === v ? 500 : 400 }}>
              {v === "queue" ? "Action queue" : "Analytics"}
            </button>
          ))}
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: "#E1F5EE", color: "#0F6E56", fontWeight: 500 }}>{totalActions} actions</span>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#E6F1FB", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 11, color: "#185FA5" }}>SK</div>
            <span style={{ fontSize: 13, fontWeight: 500 }}>Sarah Kim</span>
          </div>
        </div>
      </div>

      <div style={{ padding: "16px 24px", display: "flex", gap: 16 }}>
        {/* Left column */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Metrics strip */}
          <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr 1fr 1.2fr", gap: 10, marginBottom: 14 }}>
            <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                <div>
                  <p style={{ fontSize: 11, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>Pipeline created</p>
                  <p style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 0", letterSpacing: -0.5 }}>${(REP.pipeline / 1000).toFixed(0)}K</p>
                </div>
                <span style={{ fontSize: 11, color: "#BA7517", fontWeight: 500 }}>${(remaining / 1000).toFixed(0)}K left</span>
              </div>
              <div style={{ height: 4, borderRadius: 2, background: "#f0efe9", marginTop: 10, overflow: "hidden" }}>
                <div style={{ height: "100%", borderRadius: 2, background: "#1D9E75", width: `${pctQuota}%` }} />
              </div>
              <p style={{ fontSize: 10, color: "#888", margin: "4px 0 0", textAlign: "right" }}>{pctQuota}% of ${(REP.quota/1000).toFixed(0)}K</p>
            </div>
            <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee" }}>
              <p style={{ fontSize: 11, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>Meetings</p>
              <p style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 0", letterSpacing: -0.5 }}>{REP.meetingsBooked}<span style={{ fontSize: 14, fontWeight: 400, color: "#888" }}>/{REP.meetingsTarget}</span></p>
              <p style={{ fontSize: 11, color: "#BA7517", margin: "6px 0 0" }}>{REP.meetingsTarget - REP.meetingsBooked} more needed</p>
            </div>
            <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee" }}>
              <p style={{ fontSize: 11, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>Reply rate</p>
              <p style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 0", letterSpacing: -0.5 }}>{REP.emailReplyRate}%</p>
              <p style={{ fontSize: 11, color: "#0F6E56", margin: "6px 0 0" }}>+{(REP.emailReplyRate - REP.teamAvgReply).toFixed(1)}pp vs team</p>
            </div>
            <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee" }}>
              <p style={{ fontSize: 11, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>Reply → mtg</p>
              <p style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 0", letterSpacing: -0.5 }}>{REP.replyToMeeting}%</p>
              <p style={{ fontSize: 11, color: "#888", margin: "6px 0 0" }}>team avg {REP.teamAvgMeeting}%</p>
            </div>
            <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee" }}>
              <p style={{ fontSize: 11, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>This week</p>
              <p style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 0", letterSpacing: -0.5 }}>{REP.activitiesWeek}</p>
              <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                <span style={{ fontSize: 10, color: "#85B7EB" }}>{REP.emailAct} email</span>
                <span style={{ fontSize: 10, color: "#AFA9EC" }}>{REP.callAct} call</span>
                <span style={{ fontSize: 10, color: "#5DCAA5" }}>{REP.liAct} LI</span>
              </div>
            </div>
          </div>

          {view === "analytics" ? (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div style={{ background: "#fff", borderRadius: 10, padding: 20, border: "1px solid #eee" }}>
                <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 4px" }}>Pipeline trajectory</p>
                <p style={{ fontSize: 11, color: "#888", margin: "0 0 4px" }}>Weekly cumulative ($K)</p>
                <MiniLine data={PIPELINE_DATA} maxH={120} />
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                  {PIPELINE_DATA.filter((_,i)=> i%2===0 || i===PIPELINE_DATA.length-1).map((d,i) => <span key={i} style={{ fontSize: 9, color: "#888" }}>{d.week}</span>)}
                </div>
              </div>
              <div style={{ background: "#fff", borderRadius: 10, padding: 20, border: "1px solid #eee" }}>
                <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 4px" }}>Activity breakdown</p>
                <p style={{ fontSize: 11, color: "#888", margin: "0 0 0" }}>This week by channel</p>
                <MiniBar data={WEEKLY_DATA} maxH={120} />
              </div>
              <div style={{ background: "#fff", borderRadius: 10, padding: 20, border: "1px solid #eee" }}>
                <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 12px" }}>Conversion funnel</p>
                {[
                  { stage: "Emails sent", val: "847", pct: "100%" },
                  { stage: "Replies", val: "142", pct: "16.8%" },
                  { stage: "Meetings", val: "58", pct: "41% of replies" },
                  { stage: "Opportunities", val: "16", pct: "28% of mtgs" },
                ].map((f, i) => (
                  <div key={i} style={{ marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 3 }}>
                      <span>{f.stage}</span>
                      <span style={{ fontWeight: 500 }}>{f.val} <span style={{ color: "#888", fontWeight: 400 }}>({f.pct})</span></span>
                    </div>
                    <div style={{ height: 4, background: "#f0efe9", borderRadius: 2, overflow: "hidden" }}>
                      <div style={{ height: "100%", background: "#1D9E75", borderRadius: 2, width: f.pct === "100%" ? "100%" : f.pct }} />
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ background: "#fff", borderRadius: 10, padding: 20, border: "1px solid #eee" }}>
                <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 12px" }}>Top performing templates</p>
                {[
                  { name: "Cloud-platform personalized", rate: "21.2%", vol: "312 sent" },
                  { name: "Case study lead", rate: "17.8%", vol: "186 sent" },
                  { name: "Competitor displacement", rate: "15.4%", vol: "142 sent" },
                  { name: "Event follow-up", rate: "14.1%", vol: "98 sent" },
                  { name: "Generic intro", rate: "8.3%", vol: "109 sent" },
                ].map((t, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "6px 0", borderBottom: i < 4 ? "1px solid #f5f5f2" : "none" }}>
                    <div>
                      <p style={{ fontSize: 12, margin: 0, fontWeight: i === 0 ? 500 : 400 }}>{t.name}</p>
                      <p style={{ fontSize: 10, color: "#888", margin: 0 }}>{t.vol}</p>
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 600, color: i === 0 ? "#0F6E56" : "#1a1a1a" }}>{t.rate}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Tabs + filters */}
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <div style={{ display: "flex", gap: 4, flex: 1, flexWrap: "wrap" }}>
                  {TABS.map(t => (
                    <button key={t} onClick={() => { setActiveTab(t); setSelectedLead(null); }} style={{ fontSize: 12, padding: "5px 14px", borderRadius: 6, background: activeTab === t ? "#1a1a1a" : "#fff", color: activeTab === t ? "#fff" : "#666", border: activeTab === t ? "none" : "1px solid #e0e0e0", cursor: "pointer", fontWeight: activeTab === t ? 500 : 400 }}>
                      {t} <span style={{ opacity: 0.7 }}>({tabCounts[t]})</span>
                    </button>
                  ))}
                </div>
                {completedToday > 0 && (
                  <button onClick={() => setShowSent(!showSent)} style={{ fontSize: 11, padding: "4px 10px", borderRadius: 5, background: showSent ? "#f0efe9" : "transparent", color: "#888", border: "1px solid #e0e0e0", cursor: "pointer" }}>
                    {showSent ? "Hide" : "Show"} completed ({completedToday})
                  </button>
                )}
              </div>

              {/* Split: list + detail */}
              <div style={{ display: "grid", gridTemplateColumns: sl ? "1fr 1.1fr" : "1fr", gap: 12 }}>
                <div ref={listRef} style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: 520, overflowY: "auto", paddingRight: 4 }}>
                  {leads.length === 0 && <div style={{ padding: 40, textAlign: "center", color: "#888", fontSize: 13 }}>All caught up in this queue!</div>}
                  {leads.map(lead => {
                    const isSent = sentIds.has(lead.id);
                    const isSkipped = skippedIds.has(lead.id);
                    const isSelected = selectedLead === lead.id;
                    return (
                      <div key={lead.id} onClick={() => !isSent && !isSkipped && setSelectedLead(isSelected ? null : lead.id)} style={{ background: isSelected ? "#f7f6f3" : "#fff", border: `1px solid ${isSelected ? "#ccc" : "#eee"}`, borderLeft: `3px solid ${lead.score >= 85 ? "#E24B4A" : lead.score >= 70 ? "#EF9F27" : lead.score >= 50 ? "#85B7EB" : "#B4B2A9"}`, borderRadius: 8, padding: "10px 12px", cursor: isSent || isSkipped ? "default" : "pointer", opacity: isSent || isSkipped ? 0.45 : 1, transition: "all 0.15s" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <PriorityDot priority={lead.priority} />
                          <span style={{ fontWeight: 500, fontSize: 13, flex: 1 }}>{lead.name}</span>
                          <ScoreBadge score={lead.score} />
                        </div>
                        <p style={{ fontSize: 11, color: "#888", margin: "3px 0 0 12px" }}>{lead.company} · {lead.role}</p>
                        <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 5, marginLeft: 12 }}>
                          {lead.signals.slice(0, 2).map((sg, i) => (
                            <span key={i} style={{ fontSize: 9, padding: "1px 6px", borderRadius: 4, background: sg.bg, color: sg.color }}>{sg.label}</span>
                          ))}
                          {lead.signals.length > 2 && <span style={{ fontSize: 9, color: "#888" }}>+{lead.signals.length - 2}</span>}
                        </div>
                        {(isSent || isSkipped) && <p style={{ fontSize: 10, color: isSent ? "#0F6E56" : "#888", margin: "4px 0 0 12px", fontWeight: 500 }}>{isSent ? "Sent" : "Skipped"}</p>}
                      </div>
                    );
                  })}
                </div>

                {sl && (
                  <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 10, padding: 20, maxHeight: 520, overflowY: "auto" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 12 }}>
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#E6F1FB", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 12, color: "#185FA5" }}>{sl.name.split(" ").map(n => n[0]).join("")}</div>
                          <div>
                            <p style={{ fontWeight: 600, fontSize: 15, margin: 0 }}>{sl.name}</p>
                            <p style={{ fontSize: 12, color: "#888", margin: "1px 0 0" }}>{sl.role}</p>
                          </div>
                        </div>
                      </div>
                      <ScoreBadge score={sl.score} />
                    </div>
                    <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
                      <span style={{ fontSize: 11, padding: "3px 8px", borderRadius: 5, background: "#f0efe9", color: "#555" }}>{sl.company}</span>
                      <span style={{ fontSize: 11, padding: "3px 8px", borderRadius: 5, background: "#f0efe9", color: "#555" }}>{sl.stage}</span>
                      <span style={{ fontSize: 11, padding: "3px 8px", borderRadius: 5, background: "#f0efe9", color: "#555" }}>{sl.size}</span>
                    </div>

                    <p style={{ fontSize: 11, color: "#888", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 500 }}>Signals</p>
                    <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 16 }}>
                      {sl.signals.map((sg, i) => (
                        <span key={i} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 5, background: sg.bg, color: sg.color }}>{sg.label}</span>
                      ))}
                    </div>

                    <p style={{ fontSize: 11, color: "#888", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 500 }}>Suggested message</p>
                    <div style={{ background: "#FAFAF8", borderRadius: 8, padding: 14, marginBottom: 14, border: "1px solid #f0efe9" }}>
                      {editingId === sl.id ? (
                        <textarea value={slMsg} onChange={e => setEditedMessages({ ...editedMessages, [sl.id]: e.target.value })} style={{ width: "100%", fontSize: 13, lineHeight: 1.6, border: "1px solid #ccc", borderRadius: 6, padding: 10, minHeight: 100, resize: "vertical", fontFamily: "inherit", boxSizing: "border-box" }} />
                      ) : (
                        <p style={{ fontSize: 13, lineHeight: 1.6, margin: 0 }}>{slMsg}</p>
                      )}
                    </div>

                    <div style={{ display: "flex", gap: 8 }}>
                      <button onClick={() => handleSend(sl.id)} style={{ fontSize: 12, padding: "8px 20px", borderRadius: 6, background: "#1a1a1a", color: "#fff", border: "none", cursor: "pointer", fontWeight: 500 }}>Send via email</button>
                      {editingId === sl.id ? (
                        <button onClick={() => setEditingId(null)} style={{ fontSize: 12, padding: "8px 16px", borderRadius: 6, background: "transparent", color: "#0F6E56", border: "1px solid #0F6E56", cursor: "pointer" }}>Save</button>
                      ) : (
                        <button onClick={() => { setEditingId(sl.id); if (!editedMessages[sl.id]) setEditedMessages({ ...editedMessages, [sl.id]: sl.message }); }} style={{ fontSize: 12, padding: "8px 16px", borderRadius: 6, background: "transparent", color: "#666", border: "1px solid #ddd", cursor: "pointer" }}>Edit message</button>
                      )}
                      <button onClick={() => handleSkip(sl.id)} style={{ fontSize: 12, padding: "8px 16px", borderRadius: 6, background: "transparent", color: "#888", border: "1px solid #ddd", cursor: "pointer" }}>Skip</button>
                      <button onClick={() => handleChat(`Tell me more about ${sl.name} at ${sl.company}`)} style={{ fontSize: 12, padding: "8px 16px", borderRadius: 6, background: "transparent", color: "#185FA5", border: "1px solid #85B7EB", cursor: "pointer" }}>Ask Claude</button>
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
            <span style={{ fontSize: 11, color: "#888" }}>Analyst copilot</span>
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
              {["What should I prioritize?", "Prep Beacon call", "My conversion rates", "Re-engage ideas"].map((sg, i) => (
                <button key={i} onClick={() => handleChat(sg)} style={{ fontSize: 10, padding: "4px 8px", borderRadius: 5, background: "#fff", color: "#666", border: "1px solid #e0e0e0", cursor: "pointer" }}>{sg}</button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleChat()} placeholder="Ask about your pipeline..." style={{ flex: 1, fontSize: 12, padding: "8px 12px", borderRadius: 8, border: "1px solid #ddd", outline: "none", background: "#fff" }} />
              <button onClick={() => handleChat()} style={{ fontSize: 12, padding: "8px 14px", borderRadius: 8, background: "#1a1a1a", color: "#fff", border: "none", cursor: "pointer", fontWeight: 500 }}>Send</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
