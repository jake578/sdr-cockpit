import { useState, useRef, useEffect, useCallback } from "react";
import { REP, COMMUNITY, LOT_INVENTORY, MARKET_DATA, WALK_IN_TREND, SALES_DATA, COMPETITORS, BUILDERS, PROSPECTS, CHAT_RESPONSES, sig } from "./mockData.js";

const VIEWS = ["community", "visitors", "followups"];
const VISITOR_TABS = ["Today's Appts", "This Week", "Hot", "All"];
const FU_TABS = ["Due Today", "This Week", "Overdue", "All"];

function MiniLine({ data, maxH = 55, color = "#1D9E75" }) {
  const mx = Math.max(...data.map(d => d.value));
  const pts = data.map((d, i) => ({ x: (i / (data.length - 1)) * 100, y: maxH - (d.value / mx) * (maxH - 8) }));
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const area = path + ` L100,${maxH} L0,${maxH} Z`;
  const gId = `lg-${color.replace("#", "")}`;
  return (
    <svg viewBox={`0 0 100 ${maxH}`} style={{ width: "100%", height: maxH, marginTop: 8 }} preserveAspectRatio="none">
      <defs><linearGradient id={gId} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity="0.2" /><stop offset="100%" stopColor={color} stopOpacity="0" /></linearGradient></defs>
      <path d={area} fill={`url(#${gId})`} />
      <path d={path} fill="none" stroke={color} strokeWidth="1.5" />
      <circle cx={pts[pts.length-1].x} cy={pts[pts.length-1].y} r="2.5" fill={color} />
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

function ThreatBadge({ threat }) {
  const c = { high: { bg: "#FCEBEB", color: "#A32D2D" }, medium: { bg: "#FAEEDA", color: "#854F0B" }, low: { bg: "#E1F5EE", color: "#0F6E56" } };
  const s = c[threat] || c.low;
  return <span style={{ fontSize: 9, padding: "2px 8px", borderRadius: 4, background: s.bg, color: s.color, fontWeight: 600, textTransform: "uppercase" }}>{threat}</span>;
}

function ChannelIcon({ channel }) {
  if (channel === "email") return <span style={{ fontSize: 10, color: "#185FA5" }}>✉</span>;
  if (channel === "text") return <span style={{ fontSize: 10, color: "#0F6E56" }}>💬</span>;
  if (channel === "call") return <span style={{ fontSize: 10, color: "#854F0B" }}>📞</span>;
  return null;
}

const fmtPrice = (n) => n >= 1000000 ? `$${(n/1000000).toFixed(1)}M` : `$${(n/1000).toFixed(0)}K`;

const today = "2026-03-27";

export default function NHSCockpit() {
  const [view, setView] = useState("community");
  const [visitorTab, setVisitorTab] = useState("Today's Appts");
  const [fuTab, setFuTab] = useState("Due Today");
  const [selectedProspect, setSelectedProspect] = useState(null);
  const [selectedFU, setSelectedFU] = useState(null);
  const [editingFU, setEditingFU] = useState(null);
  const [editedMessages, setEditedMessages] = useState({});
  const [sentFUs, setSentFUs] = useState(new Set());
  const [chatInput, setChatInput] = useState("");
  const [chatMsgs, setChatMsgs] = useState([
    { from: "claude", text: "Good morning, Alex. You're at **4 of 6 contracts** for March — 2 to go with 4 days left." },
    { from: "claude", text: "**Patricia Willard** has an appointment at 10am — retired ExxonMobil VP, $920K Memorial home, downsizing to premium 80' lot. She's bringing her realtor (Janet Kim, Compass). Have the Windermere plan and lake lots ready." },
    { from: "claude", text: "**Robert Chen** needs a text today — lot 87 got a deposit. Lots 83 and 85 are still open. He's your fastest path to contract #5.\n\nYou have **11 follow-ups** due this week. 4 are critical today." },
  ]);
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [chatMsgs, chatLoading]);

  const totalLots = LOT_INVENTORY.reduce((a, l) => a + l.available, 0);
  const allFollowUps = PROSPECTS.flatMap(p => p.followUps.map(f => ({ ...f, prospectName: p.name, prospectScore: p.score, prospectId: p.id })));
  const pendingFUs = allFollowUps.filter(f => f.status === "pending" && !sentFUs.has(f.id));
  const dueTodayFUs = pendingFUs.filter(f => f.date <= today);
  const dueWeekFUs = pendingFUs.filter(f => f.date <= "2026-04-02");
  const overdueFUs = pendingFUs.filter(f => f.date < today);

  // Visitor filtering
  const filterProspects = (tab) => {
    if (tab === "Today's Appts") return PROSPECTS.filter(p => p.visitDate === today && p.visitType === "Appointment");
    if (tab === "This Week") return PROSPECTS.filter(p => p.visitDate >= "2026-03-22" && p.visitDate <= "2026-03-28");
    if (tab === "Hot") return PROSPECTS.filter(p => p.status === "hot");
    return PROSPECTS;
  };

  // Follow-up filtering
  const filterFUs = (tab) => {
    if (tab === "Due Today") return dueTodayFUs;
    if (tab === "This Week") return dueWeekFUs;
    if (tab === "Overdue") return overdueFUs;
    return allFollowUps.filter(f => !sentFUs.has(f.id));
  };

  const handleSendFU = (id) => { setSentFUs(prev => new Set([...prev, id])); setEditingFU(null); setSelectedFU(null); };

  const handleChat = useCallback((text) => {
    const q = text || chatInput;
    if (!q.trim()) return;
    setChatMsgs(prev => [...prev, { from: "user", text: q }]);
    setChatInput("");
    setChatLoading(true);
    setTimeout(() => {
      const ql = q.toLowerCase();
      let reply = CHAT_RESPONSES.fallback;
      if (ql.includes("community") || ql.includes("inventory") || ql.includes("lots")) reply = CHAT_RESPONSES.community;
      else if (ql.includes("compet") || ql.includes("threat") || ql.includes("builder")) reply = CHAT_RESPONSES.competition;
      else if (ql.includes("market") || ql.includes("median") || ql.includes("77433")) reply = CHAT_RESPONSES.market;
      else if (ql.includes("prospect") || ql.includes("pipeline") || ql.includes("visitor")) reply = CHAT_RESPONSES.prospects;
      else if (ql.includes("follow") || ql.includes("due") || ql.includes("action")) reply = CHAT_RESPONSES.followups;
      else {
        const mentioned = PROSPECTS.find(p => ql.includes(p.name.split(" ")[0].toLowerCase()) || (p.name.includes("&") && ql.includes(p.name.split("&")[0].trim().split(" ").pop().toLowerCase())));
        if (mentioned) {
          const props = mentioned.properties.map(p => `• ${p.address}, ${p.city} — bought $${(p.purchasePrice/1000).toFixed(0)}K (${p.purchaseDate.slice(0,4)}), now $${(p.currentValue/1000).toFixed(0)}K`).join("\n");
          const li = mentioned.linkedIn ? `**LinkedIn:** ${mentioned.linkedIn.headline}\n${mentioned.linkedIn.summary}` : "No LinkedIn data";
          reply = `**${mentioned.name}** — Score: ${mentioned.score} (${mentioned.status})\nVisited: ${mentioned.visitDate} (${mentioned.visitType})\nSource: ${mentioned.source}\n\n${li}\n\n**Properties:**\n${props || "None found"}\n\n**Est. Income:** ${mentioned.estIncome}\n**Est. Net Worth:** ${mentioned.estNetWorth}\n\n**Key insight:** ${mentioned.talkingPoints[0]}`;
        }
      }
      setChatMsgs(prev => [...prev, { from: "claude", text: reply }]);
      setChatLoading(false);
    }, 600 + Math.random() * 500);
  }, [chatInput]);

  const renderText = (text) => text.split("\n").map((line, i) => (
    <span key={i}>{i > 0 && <br />}{line.split("**").map((part, j) => j % 2 === 1 ? <strong key={j}>{part}</strong> : part)}</span>
  ));

  const sp = selectedProspect ? PROSPECTS.find(p => p.id === selectedProspect) : null;
  const sf = selectedFU ? allFollowUps.find(f => f.id === selectedFU) : null;
  const sfMsg = sf ? (editedMessages[sf.id] || sf.message) : "";

  return (
    <div style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif", background: "#FAFAF8", minHeight: "100vh" }}>
      {/* Top nav */}
      <div style={{ background: "#fff", borderBottom: "1px solid #eee", padding: "0 24px", display: "flex", alignItems: "center", height: 52 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginRight: 32 }}>
          <svg width="20" height="20" viewBox="0 0 24 24"><rect width="24" height="24" rx="4" fill="#1A5D3A"/><text x="3" y="17" fontSize="11" fontWeight="700" fill="#fff">NHS</text></svg>
          <span style={{ fontWeight: 600, fontSize: 15, letterSpacing: -0.3 }}>New Home Star</span>
          <span style={{ fontSize: 12, color: "#888", marginLeft: 4 }}>Sales Rep Cockpit</span>
        </div>
        <div style={{ display: "flex", gap: 2 }}>
          {VIEWS.map(v => (
            <button key={v} onClick={() => { setView(v); setSelectedProspect(null); setSelectedFU(null); }} style={{ fontSize: 13, padding: "6px 16px", borderRadius: 6, background: view === v ? "#f0efe9" : "transparent", color: view === v ? "#1a1a1a" : "#888", border: "none", cursor: "pointer", fontWeight: view === v ? 500 : 400, textTransform: "capitalize" }}>
              {v === "followups" ? "Follow-ups" : v === "visitors" ? "Visitor Briefs" : "Community"}
            </button>
          ))}
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: "#FCEBEB", color: "#A32D2D", fontWeight: 500 }}>{pendingFUs.length} follow-ups</span>
          <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: "#E1F5EE", color: "#0F6E56", fontWeight: 500 }}>{REP.monthContracts}/{REP.monthTarget} contracts</span>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#E6F1FB", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 11, color: "#185FA5" }}>{REP.initials}</div>
            <span style={{ fontSize: 13, fontWeight: 500 }}>{REP.name}</span>
          </div>
        </div>
      </div>

      <div style={{ padding: "16px 24px", display: "flex", gap: 16 }}>
        {/* Left column */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Metrics strip */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 10, marginBottom: 14 }}>
            <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee" }}>
              <p style={{ fontSize: 11, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>Contracts</p>
              <p style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 0", letterSpacing: -0.5 }}>{REP.monthContracts}<span style={{ fontSize: 14, fontWeight: 400, color: "#888" }}>/{REP.monthTarget}</span></p>
              <div style={{ height: 4, borderRadius: 2, background: "#f0efe9", marginTop: 8, overflow: "hidden" }}>
                <div style={{ height: "100%", borderRadius: 2, background: "#1D9E75", width: `${(REP.monthContracts/REP.monthTarget)*100}%` }} />
              </div>
            </div>
            <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee" }}>
              <p style={{ fontSize: 11, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>Pipeline</p>
              <p style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 0", letterSpacing: -0.5 }}>{fmtPrice(REP.pipelineValue)}</p>
              <p style={{ fontSize: 11, color: "#888", margin: "4px 0 0" }}>{REP.activeProspects} prospects</p>
            </div>
            <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee" }}>
              <p style={{ fontSize: 11, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>Walk-ins</p>
              <p style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 0", letterSpacing: -0.5 }}>{REP.walkInsThisWeek}</p>
              <p style={{ fontSize: 11, color: "#0F6E56", margin: "4px 0 0" }}>+{Math.round(((REP.walkInsThisWeek-REP.walkInsLastWeek)/REP.walkInsLastWeek)*100)}% vs last week</p>
            </div>
            <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee" }}>
              <p style={{ fontSize: 11, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>Appointments</p>
              <p style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 0", letterSpacing: -0.5 }}>{REP.appointmentsThisWeek}</p>
              <p style={{ fontSize: 11, color: "#888", margin: "4px 0 0" }}>{REP.appointmentsNextWeek} next week</p>
            </div>
            <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee" }}>
              <p style={{ fontSize: 11, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>Conv rate</p>
              <p style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 0", letterSpacing: -0.5 }}>{REP.conversionRate}%</p>
              <p style={{ fontSize: 11, color: "#888", margin: "4px 0 0" }}>walk-in → contract</p>
            </div>
            <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee" }}>
              <p style={{ fontSize: 11, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>Lots avail</p>
              <p style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 0", letterSpacing: -0.5 }}>{totalLots}</p>
              <p style={{ fontSize: 11, color: "#BA7517", margin: "4px 0 0" }}>across 4 products</p>
            </div>
          </div>

          {/* === COMMUNITY VIEW === */}
          {view === "community" && (
            <div>
              {/* Lot inventory */}
              <div style={{ background: "#fff", borderRadius: 10, padding: 20, border: "1px solid #eee", marginBottom: 14 }}>
                <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 4px" }}>Lot Inventory — {COMMUNITY.name}</p>
                <p style={{ fontSize: 11, color: "#888", margin: "0 0 14px" }}>{COMMUNITY.builder} · {COMMUNITY.city}, {COMMUNITY.state} {COMMUNITY.zip} · {COMMUNITY.schoolDistrict}</p>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid #eee" }}>
                      {["Lot Size", "Price Range", "Sq Ft", "Bed/Bath", "Available", "Reserved", "Sold", "Progress"].map(h => (
                        <th key={h} style={{ textAlign: "left", padding: "6px 8px", fontSize: 10, color: "#888", textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 500 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {LOT_INVENTORY.map((lot, i) => {
                      const pctSold = Math.round(((lot.sold + lot.reserved) / lot.totalLots) * 100);
                      return (
                        <tr key={i} style={{ borderBottom: "1px solid #f5f5f2" }}>
                          <td style={{ padding: "10px 8px", fontWeight: 600 }}>{lot.lotSize}</td>
                          <td style={{ padding: "10px 8px" }}>{fmtPrice(lot.priceFrom)}–{fmtPrice(lot.priceTo)}</td>
                          <td style={{ padding: "10px 8px" }}>{lot.sqftRange}</td>
                          <td style={{ padding: "10px 8px" }}>{lot.beds} / {lot.baths}</td>
                          <td style={{ padding: "10px 8px", fontWeight: 600, color: lot.available <= 3 ? "#A32D2D" : "#1a1a1a" }}>{lot.available}</td>
                          <td style={{ padding: "10px 8px", color: "#854F0B" }}>{lot.reserved}</td>
                          <td style={{ padding: "10px 8px", color: "#0F6E56" }}>{lot.sold}</td>
                          <td style={{ padding: "10px 8px", width: 140 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                              <div style={{ flex: 1, height: 6, borderRadius: 3, background: "#f0efe9", overflow: "hidden" }}>
                                <div style={{ height: "100%", borderRadius: 3, background: pctSold >= 70 ? "#A32D2D" : pctSold >= 50 ? "#EF9F27" : "#1D9E75", width: `${pctSold}%` }} />
                              </div>
                              <span style={{ fontSize: 10, color: "#888", minWidth: 28 }}>{pctSold}%</span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Two-column: Competition + Market */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {/* Nearby competitors */}
                <div style={{ background: "#fff", borderRadius: 10, padding: 20, border: "1px solid #eee" }}>
                  <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 12px" }}>Nearby Communities</p>
                  {COMPETITORS.map((c, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", borderBottom: i < COMPETITORS.length-1 ? "1px solid #f5f5f2" : "none" }}>
                      <div>
                        <p style={{ fontSize: 12, margin: 0, fontWeight: 500 }}>{c.name} <span style={{ fontWeight: 400, color: "#888" }}>({c.distance})</span></p>
                        <p style={{ fontSize: 10, color: "#888", margin: "2px 0 0" }}>{c.priceRange} · {c.activeSales2025} sales</p>
                        <p style={{ fontSize: 10, color: "#666", margin: "2px 0 0" }}>{c.keyDiff}</p>
                      </div>
                      <ThreatBadge threat={c.threat} />
                    </div>
                  ))}
                </div>

                {/* In-community builders */}
                <div style={{ background: "#fff", borderRadius: 10, padding: 20, border: "1px solid #eee" }}>
                  <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 12px" }}>Builders in Bridgeland</p>
                  {BUILDERS.map((b, i) => (
                    <div key={i} style={{ padding: "8px 0", borderBottom: i < BUILDERS.length-1 ? "1px solid #f5f5f2" : "none" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <p style={{ fontSize: 12, margin: 0, fontWeight: 500 }}>{b.builder}</p>
                        <span style={{ fontSize: 10, color: "#888" }}>{b.models} model{b.models > 1 ? "s" : ""}</span>
                      </div>
                      <p style={{ fontSize: 10, color: "#888", margin: "2px 0 0" }}>{b.lotSizes} lots · {b.priceRange}</p>
                      <p style={{ fontSize: 10, color: "#666", margin: "2px 0 0" }}>{b.notes}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Market charts */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 14 }}>
                <div style={{ background: "#fff", borderRadius: 10, padding: 20, border: "1px solid #eee" }}>
                  <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 4px" }}>Walk-in Traffic Trend</p>
                  <p style={{ fontSize: 11, color: "#888", margin: "0 0 0" }}>Last 6 weeks</p>
                  <MiniLine data={WALK_IN_TREND} maxH={80} color="#185FA5" />
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                    {WALK_IN_TREND.map((d, i) => <span key={i} style={{ fontSize: 9, color: "#888" }}>{d.week}</span>)}
                  </div>
                </div>
                <div style={{ background: "#fff", borderRadius: 10, padding: 20, border: "1px solid #eee" }}>
                  <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 4px" }}>Monthly Contracts</p>
                  <p style={{ fontSize: 11, color: "#888", margin: "0 0 0" }}>Oct 2025 – Mar 2026</p>
                  <MiniLine data={SALES_DATA} maxH={80} color="#1D9E75" />
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                    {SALES_DATA.map((d, i) => <span key={i} style={{ fontSize: 9, color: "#888" }}>{d.month}</span>)}
                  </div>
                </div>
              </div>

              {/* Market stats strip */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginTop: 14 }}>
                {[
                  { label: "Median Home Price (77433)", value: fmtPrice(MARKET_DATA.medianHomePrice), sub: `+${MARKET_DATA.medianPriceChangeYoY}% YoY` },
                  { label: "Trailing 12-mo Sales", value: MARKET_DATA.homeSalesTrailing12mo.toLocaleString(), sub: `Avg ${MARKET_DATA.avgDaysOnMarket} DOM` },
                  { label: "Median HH Income", value: fmtPrice(MARKET_DATA.medianHouseholdIncome), sub: `Pop growth +${MARKET_DATA.populationGrowth5yr}% (5yr)` },
                  { label: "Avg Home Size", value: `${MARKET_DATA.avgSqFt.toLocaleString()} sqft`, sub: `Avg home age ${MARKET_DATA.avgHomeAge} yrs` },
                ].map((m, i) => (
                  <div key={i} style={{ background: "#fff", borderRadius: 10, padding: "12px 14px", border: "1px solid #eee" }}>
                    <p style={{ fontSize: 10, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>{m.label}</p>
                    <p style={{ fontSize: 18, fontWeight: 600, margin: "4px 0 0" }}>{m.value}</p>
                    <p style={{ fontSize: 10, color: "#888", margin: "2px 0 0" }}>{m.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* === VISITORS VIEW === */}
          {view === "visitors" && (
            <>
              <div style={{ display: "flex", gap: 4, marginBottom: 10 }}>
                {VISITOR_TABS.map(t => {
                  const count = filterProspects(t).length;
                  return (
                    <button key={t} onClick={() => { setVisitorTab(t); setSelectedProspect(null); }} style={{ fontSize: 12, padding: "5px 14px", borderRadius: 6, background: visitorTab === t ? "#1a1a1a" : "#fff", color: visitorTab === t ? "#fff" : "#666", border: visitorTab === t ? "none" : "1px solid #e0e0e0", cursor: "pointer", fontWeight: visitorTab === t ? 500 : 400 }}>
                      {t} <span style={{ opacity: 0.7 }}>({count})</span>
                    </button>
                  );
                })}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: sp ? "1fr 1.3fr" : "1fr", gap: 12 }}>
                {/* Prospect list */}
                <div style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: 600, overflowY: "auto", paddingRight: 4 }}>
                  {filterProspects(visitorTab).length === 0 && <div style={{ padding: 40, textAlign: "center", color: "#888", fontSize: 13 }}>No visitors match this filter.</div>}
                  {filterProspects(visitorTab).map(p => {
                    const isSelected = selectedProspect === p.id;
                    return (
                      <div key={p.id} onClick={() => setSelectedProspect(isSelected ? null : p.id)} style={{ background: isSelected ? "#f7f6f3" : "#fff", border: `1px solid ${isSelected ? "#ccc" : "#eee"}`, borderLeft: `3px solid ${p.score >= 85 ? "#E24B4A" : p.score >= 70 ? "#EF9F27" : p.score >= 50 ? "#85B7EB" : "#B4B2A9"}`, borderRadius: 8, padding: "10px 12px", cursor: "pointer", transition: "all 0.15s" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <span style={{ fontWeight: 500, fontSize: 13, flex: 1 }}>{p.name}</span>
                          <ScoreBadge score={p.score} />
                        </div>
                        <p style={{ fontSize: 11, color: "#888", margin: "3px 0 0" }}>{p.visitType} · {p.visitDate} · {p.source}</p>
                        <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 5 }}>
                          {p.signals.slice(0, 3).map((sg, i) => (
                            <span key={i} style={{ fontSize: 9, padding: "1px 6px", borderRadius: 4, background: sg.bg, color: sg.color }}>{sg.label}</span>
                          ))}
                          {p.signals.length > 3 && <span style={{ fontSize: 9, color: "#888" }}>+{p.signals.length - 3}</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Detail panel */}
                {sp && (
                  <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 10, padding: 20, maxHeight: 600, overflowY: "auto" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 12 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#E6F1FB", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 12, color: "#185FA5" }}>{sp.name.split(" ").filter(n => n !== "&").map(n => n[0]).join("").slice(0,2)}</div>
                        <div>
                          <p style={{ fontWeight: 600, fontSize: 15, margin: 0 }}>{sp.name}</p>
                          <p style={{ fontSize: 12, color: "#888", margin: "1px 0 0" }}>{sp.visitType} · {sp.visitDate} · {sp.source}</p>
                        </div>
                      </div>
                      <ScoreBadge score={sp.score} />
                    </div>

                    <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 14 }}>
                      {sp.signals.map((sg, i) => (
                        <span key={i} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 5, background: sg.bg, color: sg.color }}>{sg.label}</span>
                      ))}
                    </div>

                    {/* Property Records */}
                    <p style={{ fontSize: 11, color: "#888", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 500 }}>Property Records</p>
                    {sp.properties.length === 0 ? (
                      <p style={{ fontSize: 12, color: "#888", marginBottom: 14, fontStyle: "italic" }}>No property records found</p>
                    ) : (
                      <div style={{ marginBottom: 14 }}>
                        {sp.properties.map((prop, i) => (
                          <div key={i} style={{ background: "#FAFAF8", borderRadius: 6, padding: 10, marginBottom: 6, border: "1px solid #f0efe9" }}>
                            <p style={{ fontSize: 12, fontWeight: 500, margin: 0 }}>{prop.address}, {prop.city}, {prop.state}</p>
                            <div style={{ display: "flex", gap: 12, marginTop: 4 }}>
                              <span style={{ fontSize: 11, color: "#888" }}>Bought: {fmtPrice(prop.purchasePrice)} ({prop.purchaseDate.slice(0,4)})</span>
                              <span style={{ fontSize: 11, color: "#0F6E56", fontWeight: 500 }}>Now: {fmtPrice(prop.currentValue)}</span>
                              <span style={{ fontSize: 11, color: "#888" }}>{prop.sqft.toLocaleString()} sqft · {prop.type}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* LinkedIn */}
                    <p style={{ fontSize: 11, color: "#888", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 500 }}>LinkedIn</p>
                    {sp.linkedIn ? (
                      <div style={{ background: "#FAFAF8", borderRadius: 6, padding: 10, marginBottom: 14, border: "1px solid #f0efe9" }}>
                        <p style={{ fontSize: 12, fontWeight: 500, margin: 0 }}>{sp.linkedIn.headline}</p>
                        <p style={{ fontSize: 11, color: "#888", margin: "2px 0 0" }}>{sp.linkedIn.location} · {sp.linkedIn.connections}+ connections</p>
                        <p style={{ fontSize: 11, color: "#666", margin: "4px 0 0" }}>{sp.linkedIn.summary}</p>
                      </div>
                    ) : (
                      <p style={{ fontSize: 12, color: "#888", marginBottom: 14, fontStyle: "italic" }}>No LinkedIn profile found</p>
                    )}

                    {/* Financial */}
                    <p style={{ fontSize: 11, color: "#888", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 500 }}>Financial Indicators</p>
                    <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
                      <div style={{ flex: 1, background: "#FAFAF8", borderRadius: 6, padding: 10, border: "1px solid #f0efe9" }}>
                        <p style={{ fontSize: 10, color: "#888", margin: 0 }}>Est. Income</p>
                        <p style={{ fontSize: 13, fontWeight: 600, margin: "2px 0 0" }}>{sp.estIncome}</p>
                        <p style={{ fontSize: 9, color: "#888", margin: "2px 0 0" }}>Confidence: {sp.incomeConf}</p>
                      </div>
                      <div style={{ flex: 1, background: "#FAFAF8", borderRadius: 6, padding: 10, border: "1px solid #f0efe9" }}>
                        <p style={{ fontSize: 10, color: "#888", margin: 0 }}>Est. Net Worth</p>
                        <p style={{ fontSize: 13, fontWeight: 600, margin: "2px 0 0" }}>{sp.estNetWorth}</p>
                        <p style={{ fontSize: 9, color: "#888", margin: "2px 0 0" }}>Confidence: {sp.nwConf}</p>
                      </div>
                    </div>

                    {/* Talking Points */}
                    <p style={{ fontSize: 11, color: "#888", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 500 }}>Talking Points</p>
                    <div style={{ marginBottom: 14 }}>
                      {sp.talkingPoints.map((tp, i) => (
                        <div key={i} style={{ display: "flex", gap: 8, padding: "4px 0" }}>
                          <span style={{ fontSize: 11, color: "#0F6E56", fontWeight: 600, minWidth: 16 }}>{i+1}.</span>
                          <p style={{ fontSize: 12, lineHeight: 1.5, margin: 0 }}>{tp}</p>
                        </div>
                      ))}
                    </div>

                    {/* Full Brief */}
                    <p style={{ fontSize: 11, color: "#888", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 500 }}>What to Know</p>
                    <div style={{ background: "#FFF8F0", borderRadius: 8, padding: 14, border: "1px solid #F5E6D0" }}>
                      <p style={{ fontSize: 12, lineHeight: 1.7, margin: 0 }}>{renderText(sp.brief)}</p>
                    </div>

                    <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                      <button onClick={() => handleChat(`Tell me about ${sp.name}`)} style={{ fontSize: 12, padding: "8px 16px", borderRadius: 6, background: "transparent", color: "#185FA5", border: "1px solid #85B7EB", cursor: "pointer" }}>Ask Claude</button>
                      <button onClick={() => { setView("followups"); setSelectedFU(sp.followUps[0]?.id || null); }} style={{ fontSize: 12, padding: "8px 16px", borderRadius: 6, background: "#1a1a1a", color: "#fff", border: "none", cursor: "pointer", fontWeight: 500 }}>View Follow-ups ({sp.followUps.length})</button>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          {/* === FOLLOW-UPS VIEW === */}
          {view === "followups" && (
            <>
              <div style={{ display: "flex", gap: 4, marginBottom: 10 }}>
                {FU_TABS.map(t => {
                  const count = filterFUs(t).length;
                  return (
                    <button key={t} onClick={() => { setFuTab(t); setSelectedFU(null); }} style={{ fontSize: 12, padding: "5px 14px", borderRadius: 6, background: fuTab === t ? "#1a1a1a" : "#fff", color: fuTab === t ? "#fff" : "#666", border: fuTab === t ? "none" : "1px solid #e0e0e0", cursor: "pointer", fontWeight: fuTab === t ? 500 : 400 }}>
                      {t} <span style={{ opacity: 0.7 }}>({count})</span>
                    </button>
                  );
                })}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: sf ? "1fr 1.1fr" : "1fr", gap: 12 }}>
                {/* Follow-up list */}
                <div style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: 560, overflowY: "auto", paddingRight: 4 }}>
                  {filterFUs(fuTab).length === 0 && <div style={{ padding: 40, textAlign: "center", color: "#888", fontSize: 13 }}>All caught up!</div>}
                  {filterFUs(fuTab).map(f => {
                    const isSent = sentFUs.has(f.id) || f.status === "sent";
                    const isSelected = selectedFU === f.id;
                    return (
                      <div key={f.id} onClick={() => !isSent && setSelectedFU(isSelected ? null : f.id)} style={{ background: isSelected ? "#f7f6f3" : "#fff", border: `1px solid ${isSelected ? "#ccc" : "#eee"}`, borderLeft: `3px solid ${f.priority === "critical" ? "#E24B4A" : f.priority === "high" ? "#EF9F27" : f.priority === "medium" ? "#85B7EB" : "#B4B2A9"}`, borderRadius: 8, padding: "10px 12px", cursor: isSent ? "default" : "pointer", opacity: isSent ? 0.45 : 1, transition: "all 0.15s" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <PriorityDot priority={f.priority} />
                          <span style={{ fontWeight: 500, fontSize: 13, flex: 1 }}>{f.prospectName}</span>
                          <ChannelIcon channel={f.channel} />
                          <ScoreBadge score={f.prospectScore} />
                        </div>
                        <p style={{ fontSize: 11, color: "#888", margin: "3px 0 0 12px" }}>{f.channel} · Due {f.date} · {f.priority}</p>
                        {f.subject && <p style={{ fontSize: 11, color: "#666", margin: "3px 0 0 12px", fontStyle: "italic" }}>{f.subject}</p>}
                        {isSent && <p style={{ fontSize: 10, color: "#0F6E56", margin: "4px 0 0 12px", fontWeight: 500 }}>Sent</p>}
                      </div>
                    );
                  })}
                </div>

                {/* Message detail */}
                {sf && (
                  <div style={{ background: "#fff", border: "1px solid #eee", borderRadius: 10, padding: 20, maxHeight: 560, overflowY: "auto" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 12 }}>
                      <div>
                        <p style={{ fontWeight: 600, fontSize: 15, margin: 0 }}>{sf.prospectName}</p>
                        <p style={{ fontSize: 12, color: "#888", margin: "2px 0 0" }}>{sf.channel === "email" ? `To: ${sf.to}` : `To: ${sf.to}`}</p>
                        {sf.subject && <p style={{ fontSize: 12, color: "#666", margin: "2px 0 0" }}>Subject: {sf.subject}</p>}
                      </div>
                      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                        <ChannelIcon channel={sf.channel} />
                        <span style={{ fontSize: 11, padding: "3px 8px", borderRadius: 5, background: sf.priority === "critical" ? "#FCEBEB" : sf.priority === "high" ? "#FAEEDA" : "#E6F1FB", color: sf.priority === "critical" ? "#A32D2D" : sf.priority === "high" ? "#854F0B" : "#185FA5", fontWeight: 500 }}>{sf.priority}</span>
                      </div>
                    </div>

                    <p style={{ fontSize: 11, color: "#888", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 500 }}>Message</p>
                    <div style={{ background: "#FAFAF8", borderRadius: 8, padding: 14, marginBottom: 14, border: "1px solid #f0efe9" }}>
                      {editingFU === sf.id ? (
                        <textarea value={sfMsg} onChange={e => setEditedMessages({ ...editedMessages, [sf.id]: e.target.value })} style={{ width: "100%", fontSize: 13, lineHeight: 1.6, border: "1px solid #ccc", borderRadius: 6, padding: 10, minHeight: 150, resize: "vertical", fontFamily: "inherit", boxSizing: "border-box" }} />
                      ) : (
                        <p style={{ fontSize: 13, lineHeight: 1.7, margin: 0, whiteSpace: "pre-wrap" }}>{sfMsg}</p>
                      )}
                    </div>

                    <div style={{ display: "flex", gap: 8 }}>
                      <button onClick={() => handleSendFU(sf.id)} style={{ fontSize: 12, padding: "8px 20px", borderRadius: 6, background: "#1a1a1a", color: "#fff", border: "none", cursor: "pointer", fontWeight: 500 }}>Send via {sf.channel}</button>
                      {editingFU === sf.id ? (
                        <button onClick={() => setEditingFU(null)} style={{ fontSize: 12, padding: "8px 16px", borderRadius: 6, background: "transparent", color: "#0F6E56", border: "1px solid #0F6E56", cursor: "pointer" }}>Save</button>
                      ) : (
                        <button onClick={() => { setEditingFU(sf.id); if (!editedMessages[sf.id]) setEditedMessages({ ...editedMessages, [sf.id]: sf.message }); }} style={{ fontSize: 12, padding: "8px 16px", borderRadius: 6, background: "transparent", color: "#666", border: "1px solid #ddd", cursor: "pointer" }}>Edit</button>
                      )}
                      <button onClick={() => { setSentFUs(prev => new Set([...prev, sf.id])); setSelectedFU(null); }} style={{ fontSize: 12, padding: "8px 16px", borderRadius: 6, background: "transparent", color: "#888", border: "1px solid #ddd", cursor: "pointer" }}>Skip</button>
                      <button onClick={() => handleChat(`Help me with the follow-up for ${sf.prospectName}`)} style={{ fontSize: 12, padding: "8px 16px", borderRadius: 6, background: "transparent", color: "#185FA5", border: "1px solid #85B7EB", cursor: "pointer" }}>Ask Claude</button>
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
            <span style={{ fontSize: 11, color: "#888" }}>Sales copilot</span>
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
              {["Community stats", "Competition", "My pipeline", "Follow-ups due"].map((sg, i) => (
                <button key={i} onClick={() => handleChat(sg)} style={{ fontSize: 10, padding: "4px 8px", borderRadius: 5, background: "#fff", color: "#666", border: "1px solid #e0e0e0", cursor: "pointer" }}>{sg}</button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleChat()} placeholder="Ask about your community, prospects..." style={{ flex: 1, fontSize: 12, padding: "8px 12px", borderRadius: 8, border: "1px solid #ddd", outline: "none", background: "#fff" }} />
              <button onClick={() => handleChat()} style={{ fontSize: 12, padding: "8px 14px", borderRadius: 8, background: "#1a1a1a", color: "#fff", border: "none", cursor: "pointer", fontWeight: 500 }}>Send</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
