export const REP = {
  name: "Alex Rivera", initials: "AR", title: "Senior Sales Consultant — Perry Homes, Bridgeland",
  community: "Bridgeland — Prairieland Village", month: "March 2026",
  monthTarget: 6, monthContracts: 4, ytdTarget: 18, ytdContracts: 14,
  pipelineValue: 3420000, avgSalePrice: 587000,
  walkInsThisWeek: 34, walkInsLastWeek: 28, appointmentsThisWeek: 8, appointmentsNextWeek: 12,
  conversionRate: 14.2, followUpsDue: 11, activeProspects: 23,
};

export const COMMUNITY = {
  name: "Bridgeland — Prairieland Village", builder: "Perry Homes",
  city: "Cypress", state: "TX", zip: "77433", masterPlan: "Bridgeland",
  developer: "Howard Hughes Corporation", totalAcres: 11500, villageAcres: 2200,
  schoolDistrict: "Cypress-Fairbanks ISD",
  modelHomeAddress: "19422 Tobiano Park Dr, Cypress, TX 77433",
};

export const LOT_INVENTORY = [
  { lotSize: "45'", priceFrom: 440000, priceTo: 520000, sqftRange: "1,800–2,600", beds: "3–4", baths: "2–3", available: 12, reserved: 3, sold: 28, totalLots: 43 },
  { lotSize: "50'", priceFrom: 480000, priceTo: 580000, sqftRange: "2,200–2,800", beds: "3–4", baths: "2–3", available: 8, reserved: 2, sold: 22, totalLots: 32 },
  { lotSize: "55'", priceFrom: 570000, priceTo: 690000, sqftRange: "2,400–3,400", beds: "4–5", baths: "3–4", available: 6, reserved: 4, sold: 14, totalLots: 24 },
  { lotSize: "80'", priceFrom: 830000, priceTo: 960000, sqftRange: "3,400–5,600", beds: "4–5", baths: "3–5", available: 3, reserved: 1, sold: 8, totalLots: 12 },
];

export const MARKET_DATA = {
  medianHomePrice: 431326, medianPriceChangeYoY: 3.2,
  homeSalesTrailing12mo: 1783, avgDaysOnMarket: 42, avgHomeAge: 14, avgSqFt: 2823,
  populationGrowth5yr: 18.4, medianHouseholdIncome: 112000,
};

export const WALK_IN_TREND = [
  { week: "W1", value: 22 }, { week: "W2", value: 18 }, { week: "W3", value: 25 },
  { week: "W4", value: 31 }, { week: "W5", value: 28 }, { week: "W6", value: 34 },
];

export const SALES_DATA = [
  { month: "Oct", value: 3 }, { month: "Nov", value: 2 }, { month: "Dec", value: 1 },
  { month: "Jan", value: 3 }, { month: "Feb", value: 4 }, { month: "Mar", value: 4 },
];

export const COMPETITORS = [
  { name: "Towne Lake", developer: "Caldwell Communities", distance: "4.2 mi", priceRange: "$380K–$750K", activeSales2025: 620, keyDiff: "300-acre recreational lake, marinas, waterfront dining", threat: "high" },
  { name: "Miramesa", developer: "Land Tejas", distance: "2.8 mi", priceRange: "$340K–$580K", activeSales2025: 480, keyDiff: "Lower entry price, resort-style pool complex", threat: "high" },
  { name: "Elyson", developer: "Brookfield Properties", distance: "12 mi", priceRange: "$300K–$650K", activeSales2025: 413, keyDiff: "Katy ISD schools, large lot options", threat: "medium" },
  { name: "Cypress Creek Lakes", developer: "Land Tejas", distance: "6.1 mi", priceRange: "$320K–$520K", activeSales2025: 310, keyDiff: "Value positioning, established community", threat: "low" },
  { name: "Fairfield", developer: "Friendswood Development", distance: "5.5 mi", priceRange: "$360K–$680K", activeSales2025: 290, keyDiff: "Gated sections, smaller community feel", threat: "medium" },
];

export const BUILDERS = [
  { builder: "Highland Homes", lotSizes: "40', 65'", priceRange: "$420K–$720K", models: 6, notes: "6 furnished models in The Villas. Strong in mid-range." },
  { builder: "Taylor Morrison", lotSizes: "50', 60'", priceRange: "$460K–$640K", models: 2, notes: "Growing presence in Prairieland." },
  { builder: "Ravenna Homes", lotSizes: "50', 60'", priceRange: "$450K–$620K", models: 1, notes: "Custom-feel at production price." },
  { builder: "Chesmar Homes", lotSizes: "45', 55'", priceRange: "$410K–$580K", models: 2, notes: "Energy efficiency marketing." },
  { builder: "Tri Pointe Homes", lotSizes: "80'", priceRange: "$780K–$950K", models: 1, notes: "Direct competitor on 80' lots." },
  { builder: "Fedrick Harris", lotSizes: "90', 100'", priceRange: "$1.5M+", models: 1, notes: "Custom estate homes. Different buyer." },
];

const sig = (label, type) => {
  const m = {
    hot:       { bg: "#FCEBEB", color: "#A32D2D" },
    property:  { bg: "#E6F1FB", color: "#185FA5" },
    financial: { bg: "#E1F5EE", color: "#0F6E56" },
    behavior:  { bg: "#FAEEDA", color: "#854F0B" },
    referral:  { bg: "#EEEDFE", color: "#534AB7" },
    timeline:  { bg: "#FFF0E6", color: "#9C4D1A" },
  };
  return { label, ...(m[type] || m.behavior) };
};

export const PROSPECTS = [
  {
    id: 1, name: "Michael & Sarah Thornton", email: "m.thornton@gmail.com", phone: "(832) 555-0147",
    visitDate: "2026-03-25", visitType: "Walk-in", source: "Drive-by", status: "hot", score: 92,
    signals: [sig("Spent 45 min in model", "behavior"), sig("Asked about lot 47", "hot"), sig("Owns in Katy — upsizer", "property"), sig("SLB — 12 min commute", "financial")],
    properties: [
      { address: "4218 Maple Creek Ln", city: "Katy", state: "TX", purchaseDate: "2019-06-15", purchasePrice: 285000, currentValue: 342000, sqft: 2100, type: "Single Family" },
      { address: "1102 Westheimer Rd #304", city: "Houston", state: "TX", purchaseDate: "2015-03-20", purchasePrice: 178000, currentValue: 195000, sqft: 1050, type: "Condo" },
    ],
    linkedIn: { headline: "Senior Engineering Manager at Schlumberger", connections: 500, location: "Houston, TX", summary: "15+ years in energy sector. Rice University MBA." },
    estIncome: "$180K–$220K", estNetWorth: "$800K–$1.2M", incomeConf: "medium", nwConf: "medium",
    talkingPoints: [
      "They own a $342K home in Katy — likely upsizing. Ask about school district motivation (Cy-Fair vs Katy ISD).",
      "Engineering manager at Schlumberger — stable income, company has Cypress offices nearby. Commute angle.",
      "Previously owned a condo downtown — they've done the urban-to-suburban transition before.",
      "Current home is 2,100 sqft — likely looking at 55' or 80' lots for more space.",
      "Mention the Perry Homes energy efficiency guarantee — resonates with engineering mindset.",
    ],
    brief: "**The Thorntons** visited Tuesday as a walk-in. They spent 45 minutes in the model, asked detailed questions about lot 47 (55' section) and the 3,200 sqft Lexington plan. Michael is a Senior Engineering Manager at Schlumberger (office 12 min away). They currently own in Katy ($342K, 2,100 sqft) — classic upsizer profile. Sarah mentioned their oldest starts middle school in fall. **Key motivator: school district + space.** They are serious — asked about HOA, timeline to close, and customization options. Follow up within 24 hours.",
    followUps: [
      { id: "f1", date: "2026-03-26", channel: "email", status: "pending", priority: "critical", to: "m.thornton@gmail.com", subject: "Lot 47 details + Lexington floor plan — Bridgeland", message: "Michael & Sarah — it was great meeting you at the Bridgeland model yesterday. I pulled together the details on lot 47 in the 55' section and the Lexington floor plan you liked. The lot backs to the greenbelt — no rear neighbors — and at $618K base it's one of the best-positioned lots we have left. I also attached the Cy-Fair ISD boundary map since Sarah mentioned school proximity. Would Thursday or Friday work for a second visit? I can have the design center schedule ready." },
      { id: "f2", date: "2026-03-28", channel: "text", status: "pending", priority: "high", to: "(832) 555-0147", subject: "", message: "Hi Michael — just checking in on the Lexington plan info I sent over. Lot 47 has had two other inquiries this week so wanted to make sure you had first look. Happy to answer any questions." },
      { id: "f3", date: "2026-04-01", channel: "email", status: "pending", priority: "medium", to: "m.thornton@gmail.com", subject: "New 55' lots releasing — Bridgeland update", message: "Second follow-up with updated inventory and any new lots released in the 55' section." },
    ],
  },
  {
    id: 2, name: "Jennifer Huang", email: "jhuang.re@outlook.com", phone: "(281) 555-0293",
    visitDate: "2026-03-27", visitType: "Appointment", source: "Zillow inquiry", status: "warm", score: 78,
    signals: [sig("Appt today 2pm", "timeline"), sig("CPA partner — numbers buyer", "financial"), sig("Zillow research mode", "behavior"), sig("Sugar Land $485K home", "property")],
    properties: [
      { address: "8834 Willow Terrace Dr", city: "Sugar Land", state: "TX", purchaseDate: "2017-09-10", purchasePrice: 410000, currentValue: 485000, sqft: 3200, type: "Single Family" },
    ],
    linkedIn: { headline: "Partner at Wei & Huang CPA", connections: 800, location: "Sugar Land, TX", summary: "CPA, 20 years. Board member Sugar Land Chamber of Commerce." },
    estIncome: "$250K–$350K", estNetWorth: "$1.5M–$2.5M", incomeConf: "high", nwConf: "medium",
    talkingPoints: [
      "CPA partner — will be numbers-driven. Have cost breakdowns ready, not just totals.",
      "Currently in Sugar Land ($485K, 3,200 sqft) — she's not downsizing. Either relocating or buying for family.",
      "Ask if this is for her family or for an adult child — Sugar Land to Cypress move often involves family needs.",
      "Chamber of Commerce board member — she values community amenities. Emphasize Bridgeland's 3,000+ acres of open space.",
      "Came through Zillow — she's in active research mode. Be prepared with competitive comparisons.",
    ],
    brief: "**Jennifer Huang** has an appointment today at 2pm. She inquired through Zillow about 80' lots. She's a CPA partner at Wei & Huang, currently in a $485K home in Sugar Land (3,200 sqft). **This is not a downsize** — she may be buying for an adult child or relocating entirely. Her firm's office is in the Galleria area, so Cypress is a longer commute unless the firm is going hybrid. **Key motivator: likely financial calculation + community quality.** Come prepared with a cost-per-sqft comparison against Sugar Land new construction. She will ask hard questions about resale value, HOA fees, and property tax rates.",
    followUps: [
      { id: "f4", date: "2026-03-27", channel: "email", status: "pending", priority: "critical", to: "jhuang.re@outlook.com", subject: "80' lot details + cost comparison — Bridgeland", message: "Jennifer — thank you for visiting Bridgeland today. As discussed, I've attached the 80' lot site plan with the three available lots highlighted, along with the cost-per-square-foot comparison to Sugar Land new construction you asked about. The property tax rate in Harris County unincorporated (Bridgeland) is 2.62% vs Fort Bend County (Sugar Land) at 2.71% — a slight advantage. I also included the HOA fee breakdown. Looking forward to your thoughts." },
      { id: "f5", date: "2026-03-31", channel: "email", status: "pending", priority: "high", to: "jhuang.re@outlook.com", subject: "Perry Homes resale data — Bridgeland 5-year trends", message: "Follow up with the Perry Homes resale data packet for Bridgeland — 5-year appreciation trends." },
    ],
  },
  {
    id: 3, name: "David & Maria Gonzalez", email: "dgonzalez.hou@gmail.com", phone: "(713) 555-0418",
    visitDate: "2026-03-23", visitType: "Walk-in", source: "Community event", status: "warm", score: 71,
    signals: [sig("Community event attendee", "behavior"), sig("First-time move-up buyer", "property"), sig("Memorial Hermann — stable", "financial"), sig("Browsed 45' model", "behavior")],
    properties: [
      { address: "2456 Tidwell Rd", city: "Houston", state: "TX", purchaseDate: "2012-04-22", purchasePrice: 165000, currentValue: 198000, sqft: 1650, type: "Single Family" },
    ],
    linkedIn: { headline: "Operations Director at Memorial Hermann Health System", connections: 350, location: "Houston, TX", summary: "Healthcare operations, 12 years at Memorial Hermann. UH Bauer MBA." },
    estIncome: "$130K–$170K", estNetWorth: "$400K–$650K", incomeConf: "medium", nwConf: "low",
    talkingPoints: [
      "They're in a $198K, 1,650 sqft home — significant upgrade. Qualify carefully on budget.",
      "Operations Director at Memorial Hermann — stable employment, good benefits. Ask about relocation assistance.",
      "Came from a community event — interested but early stage. Build the relationship.",
      "Memorial Hermann has a campus near Cypress (Cy-Fair Hospital) — commute-friendly.",
      "45' lots ($440K–$520K) are the most realistic entry point. Don't oversell.",
    ],
    brief: "**David & Maria Gonzalez** walked in during Saturday's community event. They browsed casually but spent extra time on the 45' model. David is Operations Director at Memorial Hermann (likely Cy-Fair campus based on Cypress interest). Current home is $198K in northeast Houston — **this is a major step up** at $440K+ minimum. Maria mentioned wanting 'a backyard for the kids.' They have two children under 8. **Key motivator: family space + school district upgrade.** Need to qualify on budget — the price jump from $198K to $440K+ is significant. FHA and conventional options both viable. Follow up gently — don't pressure.",
    followUps: [
      { id: "f6", date: "2026-03-25", channel: "email", status: "sent", priority: "high", to: "dgonzalez.hou@gmail.com", subject: "Great meeting you at Bridgeland!", message: "David & Maria — it was wonderful meeting you at Saturday's event! I wanted to share some information about our 45' lot homes that I think would be a great fit. The Catalina plan (2,100 sqft, 4 bed/2.5 bath) starts at $448K and has a large backyard — Maria mentioned that was important. I also included a quick guide to financing options including Perry Homes' preferred lender programs that can help with the process. No pressure at all — just wanted you to have the details when you're ready." },
      { id: "f7", date: "2026-03-30", channel: "text", status: "pending", priority: "medium", to: "(713) 555-0418", subject: "", message: "Hi David — hope you had a great week. Just wanted to let you know we have a new 45' lot coming available next month that backs to the walking trail. Thought of you and Maria. Happy to show you whenever works." },
      { id: "f8", date: "2026-04-06", channel: "email", status: "pending", priority: "low", to: "dgonzalez.hou@gmail.com", subject: "Bridgeland spring events + new lot update", message: "Third touchpoint — community newsletter style with Bridgeland events (egg hunt, pool opening) to keep them engaged." },
    ],
  },
  {
    id: 4, name: "Robert Chen", email: "robert.chen@techventures.io", phone: "(346) 555-0562",
    visitDate: "2026-03-24", visitType: "Walk-in", source: "Referral (existing homeowner)", status: "hot", score: 88,
    signals: [sig("Referral — trust pre-built", "referral"), sig("3 properties owned", "property"), sig("Tech founder — high NW", "financial"), sig("Already lives in Cypress", "hot"), sig("80' lots only", "behavior")],
    properties: [
      { address: "15602 Coastal Oak Ct", city: "Cypress", state: "TX", purchaseDate: "2021-01-18", purchasePrice: 520000, currentValue: 575000, sqft: 3400, type: "Single Family" },
      { address: "Unit 1204, 3333 Allen Pkwy", city: "Houston", state: "TX", purchaseDate: "2018-11-02", purchasePrice: 340000, currentValue: 365000, sqft: 1200, type: "Condo" },
      { address: "422 Main St", city: "Galveston", state: "TX", purchaseDate: "2020-07-14", purchasePrice: 195000, currentValue: 210000, sqft: 900, type: "Investment" },
    ],
    linkedIn: { headline: "Co-founder & CTO at TechVentures Capital", connections: 1200, location: "Cypress, TX", summary: "Serial entrepreneur. 3 exits. Angel investor. Stanford CS." },
    estIncome: "$400K–$600K", estNetWorth: "$3M–$5M+", incomeConf: "medium", nwConf: "medium",
    talkingPoints: [
      "He ALREADY lives in Cypress ($575K home). He's looking at 80' lots — this is a clear upgrade play.",
      "Three properties including a Galveston investment — he thinks about real estate as an asset class.",
      "Referred by an existing homeowner — trust is pre-built. Find out who referred him.",
      "Co-founder/CTO — values innovation, smart home features, design. Emphasize Perry's technology package.",
      "Stanford background — don't oversimplify. He's done his research. Be a consultant, not a salesperson.",
    ],
    brief: "**Robert Chen** came in Monday via referral from an existing Perry homeowner (find out who). He already lives in Cypress ($575K, 3,400 sqft) and owns two other properties. He spent an hour looking exclusively at 80' lot plans and asked about the Riverstone floor plan (4,800 sqft). He's a tech founder (TechVentures Capital) with Stanford CS background. **This is a high-net-worth buyer upgrading within the same community.** He knows the area, knows the schools, knows the commute. He's comparing Perry 80' vs Tri Pointe 80' directly. **Key motivator: design quality + lot positioning.** He wants the premium lots near the lake. Move fast — he's the type to make a decision quickly once he's decided.",
    followUps: [
      { id: "f9", date: "2026-03-25", channel: "email", status: "sent", priority: "critical", to: "robert.chen@techventures.io", subject: "Riverstone plan + premium lake lots — Bridgeland 80'", message: "Robert — great to meet you Monday. I've reserved 30 minutes with our design center specialist to walk through the Riverstone plan customization options. I also mapped out the three 80' lots with lake proximity that match what you described — lots 83, 85, and 87. Lot 85 has the best water view and a premium of $28K over base. Given your interest, I'd recommend we look at these before Saturday — we've had strong activity on the 80' section. When works for you?" },
      { id: "f10", date: "2026-03-27", channel: "text", status: "pending", priority: "critical", to: "(346) 555-0562", subject: "", message: "Robert — quick update: lot 87 received a reservation deposit today. Lots 83 and 85 still available. Want to swing by this weekend?" },
    ],
  },
  {
    id: 5, name: "Amanda & James Okafor", email: "amanda.okafor@email.com", phone: "(832) 555-0789",
    visitDate: "2026-03-22", visitType: "Walk-in", source: "Signage", status: "cool", score: 45,
    signals: [sig("From road signage — low intent", "behavior"), sig("Short visit — 20 min", "behavior"), sig("No property records found", "property"), sig("No LinkedIn found", "property")],
    properties: [],
    linkedIn: null,
    estIncome: "Unknown", estNetWorth: "Unknown", incomeConf: "low", nwConf: "low",
    talkingPoints: [
      "No property records found — likely first-time buyers or renting.",
      "No LinkedIn data — limited digital profile. Focus on in-person rapport.",
      "They came from signage — low intent but curious. Nurture, don't push.",
      "Ask about their timeline and current living situation to qualify.",
      "If first-time buyers, 45' lots are the entry point. Discuss FHA options.",
    ],
    brief: "**Amanda & James Okafor** walked in last Saturday from road signage. Limited visit — about 20 minutes, mostly browsed brochures. No property records found, no LinkedIn profiles located. **Likely first-time buyers or currently renting.** They asked general questions about pricing and timelines but didn't focus on specific plans. **Key motivator: unknown — need more discovery.** This is a long-nurture prospect. Add to the community event invite list and follow up with a soft touch.",
    followUps: [
      { id: "f11", date: "2026-03-24", channel: "email", status: "sent", priority: "medium", to: "amanda.okafor@email.com", subject: "Welcome to Bridgeland — community guide + first-time buyer info", message: "Amanda & James — thanks for stopping by Bridgeland last weekend! I wanted to share our community guide that covers everything from floor plans to schools to the amazing trail system. We also have a first-time buyer workshop coming up on April 12th with our preferred lender — it's free and covers everything from pre-approval to design selections. Would you be interested? No commitment needed, just good information." },
      { id: "f12", date: "2026-04-05", channel: "email", status: "pending", priority: "low", to: "amanda.okafor@email.com", subject: "Spring at Bridgeland — events + new inventory", message: "Gentle re-engagement with new inventory update and Spring community event invite." },
    ],
  },
  {
    id: 6, name: "Patricia Willard", email: "pwillard@consolidated.net", phone: "(281) 555-0334",
    visitDate: "2026-03-27", visitType: "Appointment", source: "Realtor referral", status: "hot", score: 85,
    signals: [sig("Appointment TODAY 10am", "timeline"), sig("$920K Memorial home — downsizing", "property"), sig("Retired ExxonMobil VP", "financial"), sig("Realtor referral (Compass)", "referral"), sig("Museum board — aesthetic buyer", "behavior")],
    properties: [
      { address: "9912 Memorial Dr", city: "Houston", state: "TX", purchaseDate: "2005-08-30", purchasePrice: 680000, currentValue: 920000, sqft: 4100, type: "Single Family" },
    ],
    linkedIn: { headline: "Retired — Former VP of Marketing, ExxonMobil", connections: 650, location: "Houston, TX", summary: "35 years at ExxonMobil. Board member Houston Museum of Fine Arts. Active in philanthropic circles." },
    estIncome: "$200K+ (pension/investments)", estNetWorth: "$3M–$6M", incomeConf: "medium", nwConf: "medium",
    talkingPoints: [
      "She's selling a $920K Memorial home — she can buy ANYTHING in the community. Focus on 80' premium lots.",
      "Retired ExxonMobil VP — she's downsizing from 4,100 sqft but not downgrading quality.",
      "Realtor referral means an agent is involved — be professional and collaborative, not competitive.",
      "Museum board member — she has taste. Focus on architectural details, finishes, community aesthetics.",
      "She's not in a hurry — but she IS decisive. Former VP. Respect her time, be concise, bring data.",
    ],
    brief: "**Patricia Willard** has a 10am appointment today (referred by realtor Janet Kim at Compass). She's retired (former VP of Marketing at ExxonMobil) and currently in a $920K, 4,100 sqft Memorial home. **She's downsizing but not downgrading.** The 80' lots with the Windermere plan (3,800 sqft) are the sweet spot — premium quality, slightly less space. She's on the Houston Museum of Fine Arts board, so aesthetic quality matters. Her realtor will likely be present. **Key motivator: quality of life + community + low maintenance.** She doesn't need to be sold — she needs to be shown that Bridgeland matches her lifestyle standards. Be consultative. Have the Bridgeland amenity tour ready.",
    followUps: [
      { id: "f13", date: "2026-03-27", channel: "email", status: "pending", priority: "critical", to: "pwillard@consolidated.net", subject: "Windermere plan + premium lots — Bridgeland 80'", message: "Patricia — it was a pleasure meeting you and Janet this morning. As discussed, I've attached the Windermere floor plan with the gourmet kitchen upgrade package, along with the three 80' premium lots overlooking the lake trail. I also included information about Bridgeland's resident clubs and community events — the art walks and garden club I mentioned. Janet, I've CC'd you on the lot pricing detail as discussed. Patricia, would next Tuesday work for a design center visit?" },
    ],
  },
];

export const CHAT_RESPONSES = {
  community: "**Bridgeland Prairieland Village — Community Snapshot**\n\n**Inventory:** 29 lots available across 4 product lines\n• 45' lots: 12 available ($440K–$520K) — best-selling product\n• 50' lots: 8 available ($480K–$580K)\n• 55' lots: 6 available ($570K–$690K)\n• 80' lots: 3 available ($830K–$960K) — moving fast\n\n**Walk-in traffic:** 34 this week (+21% vs last week)\n**Appointments:** 8 this week, 12 next week\n**Conversion rate:** 14.2% of walk-ins become contracts\n\nBridgeland is the **#1 selling MPC in Greater Houston** (812 sales in 2025). Perry Homes is the flagship builder. Cy-Fair ISD schools are a top draw. The 80' lots are the scarcest — only 3 left.",
  competition: "**Competitive landscape — NW Houston**\n\n**Nearby communities:**\n1. **Towne Lake** (4.2 mi) — HIGH threat. $380K–$750K. 620 sales. 300-acre lake is their differentiator.\n2. **Miramesa** (2.8 mi) — HIGH threat. $340K–$580K. 480 sales. Lower entry price steals budget-conscious buyers.\n3. **Elyson** (12 mi) — MEDIUM. $300K–$650K. Katy ISD schools.\n4. **Fairfield** (5.5 mi) — MEDIUM. Gated sections.\n5. **Cypress Creek Lakes** (6.1 mi) — LOW. Older, value-positioned.\n\n**Within Bridgeland:**\n• Highland Homes — 6 models, strong mid-range ($420K–$720K)\n• Tri Pointe — Direct competitor on 80' lots ($780K–$950K)\n• Taylor Morrison, Ravenna, Chesmar — growing but smaller presence\n\n**Your edge:** Perry Homes has the most plans, best energy package, and strongest brand in Texas new construction.",
  market: "**77433 Market Data**\n\n• **Median home price:** $431K (+3.2% YoY)\n• **Trailing 12-month sales:** 1,783\n• **Avg days on market:** 42\n• **Avg home size:** 2,823 sqft\n• **Median household income:** $112K\n• **Population growth (5yr):** +18.4%\n\nCypress/77433 is one of the fastest-growing zips in Houston metro. New construction demand is outpacing resale inventory. The buyer pool is primarily move-up families (30-45) and corporate relocations (energy, medical, tech).",
  prospects: "**Your active pipeline — 23 prospects, $3.4M potential**\n\n**Hot (follow up TODAY):**\n• Michael & Sarah Thornton (92) — Upsizer from Katy, loved lot 47\n• Robert Chen (88) — Tech founder, upgrading to 80' lot, comparing vs Tri Pointe\n• Patricia Willard (85) — Retired ExxonMobil VP, appointment TODAY 10am\n\n**Warm (nurture this week):**\n• Jennifer Huang (78) — CPA partner, appointment today 2pm\n• David & Maria Gonzalez (71) — First move-up buyer, needs gentle qualification\n\n**Cool (long-term):**\n• Amanda & James Okafor (45) — Early stage, likely first-time buyers\n\nPriority actions: Patricia's appointment is in an hour — prep the Windermere plan and lake lots. Robert Chen needs a text about lot 87 being reserved.",
  followups: "**11 follow-ups due this week:**\n\n**Critical (do today):**\n1. Patricia Willard — Post-appointment email (after 10am meeting)\n2. Robert Chen — Text about lot 87 deposit (urgency play)\n3. Jennifer Huang — Post-appointment email (after 2pm meeting)\n4. Michael Thornton — Email with lot 47 details (24hr follow-up)\n\n**High:**\n5. Michael Thornton — Text check-in on lot 47 (Saturday)\n6. Jennifer Huang — Resale data follow-up (Monday)\n\n**Medium:**\n7. David Gonzalez — Text about new 45' lot (Sunday)\n\n**Low:**\n8. Amanda Okafor — Re-engagement email (April 5)\n9. David Gonzalez — Community newsletter (April 6)\n\nThe Thornton and Chen follow-ups are the highest-value actions today. Both are hot and in active consideration.",
  fallback: "Based on your Bridgeland dashboard:\n\nYou're at **4 of 6 contracts** for March with **29 available lots**. Your walk-in traffic is up 21% week-over-week and you have 3 hot prospects in active consideration.\n\n**Biggest opportunities right now:**\n• Robert Chen (88) — 80' lot buyer, tech founder, comparing you vs Tri Pointe. Text him about lot 87.\n• Michael Thornton (92) — 55' lot, Katy upsizer. Send lot 47 details today.\n• Patricia Willard (85) — 80' lot, high-net-worth. Appointment in an hour.\n\nConvert Chen and Thornton this week and you hit your March target.\n\nWant me to prep for Patricia's appointment, draft a follow-up, or break down the competition?",
};

export { sig };
