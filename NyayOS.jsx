import { useState, useEffect, useRef, useCallback } from "react";
import {
  Scale, Search, FileText, Briefcase, BarChart2, Shield, Bell, Settings,
  LogOut, ChevronRight, Plus, Calendar, Clock, AlertTriangle, CheckCircle,
  X, ArrowRight, Lock, Home, BookOpen, Edit3, Grid, Eye, Upload, Users,
  TrendingUp, Zap, ChevronDown, MoreHorizontal, Filter, MessageSquare,
  Menu, Activity, Target, Gavel, Brain, FileSearch, Building2, Award, Tag,
  Check, RefreshCw, Star, Layers, ChevronUp, Circle, Cpu, Database,
  Globe, Mic, Phone, Mail, MapPin, Hash, Bookmark, AlertCircle,
  ArrowUpRight, Minus, PlusCircle, SendHorizontal, Sparkles, Download,
  LayoutDashboard, FolderOpen, FlaskConical, Pen, Map, ClipboardList,
  Info, Play, Pause, RotateCcw, ExternalLink, Copy, Link2, List,
  BarChart, PieChart, TrendingDown, User, UserCheck, Fingerprint, Key
} from "lucide-react";
import {
  AreaChart, Area, BarChart as ReBarChart, Bar, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  PieChart as RPieChart, Pie, Cell, RadarChart, Radar, PolarGrid,
  PolarAngleAxis
} from "recharts";

// ═══════════════════════════════════════════════════════════════════════
//  GLOBAL STYLE INJECTION
// ═══════════════════════════════════════════════════════════════════════

function useGlobalStyles() {
  useEffect(() => {
    const el = document.createElement("style");
    el.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

      *, *::before, *::after { box-sizing: border-box; }

      :root {
        --base:    #050810;
        --bg1:     #090D18;
        --bg2:     #0E1425;
        --bg3:     #141C30;
        --bg4:     #1A2440;
        --b0:      #141E30;
        --b1:      #1E2C45;
        --b2:      #253552;
        --t1:      #EDF1F9;
        --t2:      #8896B0;
        --t3:      #4E5C75;
        --gold:    #D4A853;
        --gL:      #F0C97A;
        --gD:      rgba(212,168,83,0.12);
        --blue:    #4A7BFF;
        --bD:      rgba(74,123,255,0.12);
        --red:     #E05454;
        --rD:      rgba(224,84,84,0.12);
        --green:   #34D399;
        --grD:     rgba(52,211,153,0.12);
        --amber:   #F59E0B;
        --aD:      rgba(245,158,11,0.12);
        --purple:  #A78BFA;
        --serif:   'Cormorant Garamond', Georgia, serif;
        --sans:    'Sora', system-ui, sans-serif;
        --mono:    'JetBrains Mono', monospace;
      }

      html, body {
        background: var(--base);
        font-family: var(--sans);
        color: var(--t1);
        line-height: 1.5;
      }

      ::-webkit-scrollbar { width: 4px; height: 4px; }
      ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb { background: var(--b1); border-radius: 2px; }

      @keyframes fadeUp   { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
      @keyframes fadeIn   { from{opacity:0} to{opacity:1} }
      @keyframes slideR   { from{opacity:0;transform:translateX(-8px)} to{opacity:1;transform:translateX(0)} }
      @keyframes pulse    { 0%,100%{opacity:1} 50%{opacity:.35} }
      @keyframes spin     { to{transform:rotate(360deg)} }
      @keyframes shimmer  { from{background-position:-200% center} to{background-position:200% center} }
      @keyframes glow     { 0%,100%{box-shadow:0 0 18px rgba(212,168,83,.2)} 50%{box-shadow:0 0 32px rgba(212,168,83,.45)} }
      @keyframes typeOn   { from{opacity:0;transform:translateY(4px)} to{opacity:1;transform:translateY(0)} }
      @keyframes progress { from{width:0} to{width:100%} }

      .fu  { animation: fadeUp  .35s ease both; }
      .fi  { animation: fadeIn  .25s ease both; }
      .sr  { animation: slideR  .3s  ease both; }
      .pl  { animation: pulse   1.8s ease-in-out infinite; }
      .sp  { animation: spin    .9s  linear infinite; }

      .s1{animation-delay:.06s;opacity:0} .s2{animation-delay:.12s;opacity:0}
      .s3{animation-delay:.18s;opacity:0} .s4{animation-delay:.24s;opacity:0}
      .s5{animation-delay:.30s;opacity:0} .s6{animation-delay:.38s;opacity:0}

      .goldText {
        background: linear-gradient(135deg, #D4A853 0%, #F0C97A 50%, #D4A853 100%);
        background-size: 200% auto;
        -webkit-background-clip: text; background-clip: text;
        -webkit-text-fill-color: transparent;
        animation: shimmer 4s linear infinite;
      }

      .cardHover { transition: all .2s ease; }
      .cardHover:hover { transform: translateY(-1px); border-color: var(--b2) !important; }

      .btnGold {
        background: var(--gold); color: #050810; font-weight: 600;
        border: none; cursor: pointer; transition: all .2s ease;
      }
      .btnGold:hover { background: var(--gL); transform: translateY(-1px); box-shadow: 0 8px 24px rgba(212,168,83,.3); }

      .btnGhost {
        background: transparent; border: 1px solid var(--b1);
        color: var(--t2); cursor: pointer; transition: all .2s ease;
      }
      .btnGhost:hover { border-color: var(--b2); color: var(--t1); }

      .btnBlue {
        background: var(--blue); color: #fff; font-weight: 600;
        border: none; cursor: pointer; transition: all .2s ease;
      }
      .btnBlue:hover { opacity: .88; transform: translateY(-1px); box-shadow: 0 8px 24px rgba(74,123,255,.3); }

      .navItem {
        display: flex; align-items: center; gap: 10px; padding: 9px 14px;
        border-radius: 8px; cursor: pointer; transition: all .15s ease;
        color: var(--t2); font-size: 13.5px; font-weight: 500;
        border-left: 2px solid transparent; position: relative;
      }
      .navItem:hover { background: var(--bg3); color: var(--t1); }
      .navItem.active { background: var(--gD); color: var(--gold); border-left-color: var(--gold); }

      input, textarea, select {
        background: var(--bg2) !important; border: 1px solid var(--b0) !important;
        color: var(--t1) !important; font-family: var(--sans) !important;
        border-radius: 8px; padding: 9px 13px;
      }
      input:focus, textarea:focus {
        outline: none !important; border-color: var(--blue) !important;
        box-shadow: 0 0 0 3px rgba(74,123,255,.12) !important;
      }
      input::placeholder, textarea::placeholder { color: var(--t3) !important; }

      .tabActive   { color: var(--gold); border-bottom: 2px solid var(--gold); }
      .tabInactive { color: var(--t2);   border-bottom: 2px solid transparent; transition: all .15s ease; }
      .tabInactive:hover { color: var(--t1); }

      .badge {
        display: inline-flex; align-items: center; gap: 4px;
        padding: 2px 8px; border-radius: 99px;
        font-size: 11px; font-weight: 600; letter-spacing: .3px;
      }
      .badge-gold   { background: var(--gD); color: var(--gold); }
      .badge-blue   { background: var(--bD); color: var(--blue); }
      .badge-red    { background: var(--rD); color: var(--red); }
      .badge-green  { background: var(--grD); color: var(--green); }
      .badge-amber  { background: var(--aD); color: var(--amber); }
      .badge-purple { background: rgba(167,139,250,.12); color: var(--purple); }
      .badge-gray   { background: rgba(255,255,255,.05); color: var(--t2); }

      .pill {
        display: inline-flex; align-items: center; padding: 3px 10px;
        border-radius: 99px; font-size: 11.5px; font-weight: 500;
      }

      .resRow { transition: all .15s ease; }
      .resRow:hover { background: var(--bg3) !important; }

      .citeBlock {
        border-left: 3px solid var(--gold);
        padding: 10px 16px;
        background: var(--gD);
        border-radius: 0 6px 6px 0;
        font-family: var(--mono);
        font-size: 12px;
        color: var(--t2);
      }

      .aiCursor::after {
        content: '▋'; color: var(--blue);
        animation: pulse 1s ease-in-out infinite;
      }

      .progressBar {
        height: 3px; background: var(--gD); border-radius: 2px; overflow: hidden;
      }
      .progressFill {
        height: 100%; background: linear-gradient(90deg, var(--gold), var(--gL));
        border-radius: 2px; transition: width .5s ease;
      }

      .tooltip {
        position: absolute; bottom: calc(100% + 6px); left: 50%; transform: translateX(-50%);
        background: var(--bg4); border: 1px solid var(--b1); border-radius: 6px;
        padding: 5px 10px; font-size: 11px; white-space: nowrap;
        color: var(--t2); pointer-events: none; z-index: 999;
      }

      .ring {
        box-shadow: 0 0 0 1px var(--b1), 0 4px 16px rgba(0,0,0,.4);
      }

      .noiseOverlay {
        position: absolute; inset: 0; pointer-events: none; opacity: .028;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E");
      }
    `;
    document.head.appendChild(el);
    return () => document.head.removeChild(el);
  }, []);
}

// ═══════════════════════════════════════════════════════════════════════
//  MOCK DATA
// ═══════════════════════════════════════════════════════════════════════

const MATTERS = [
  { id:"M001", title:"Sharma v. State of Maharashtra", type:"Criminal", court:"Bombay High Court", div:"Criminal Division", caseNo:"CRL.A. 2847/2023", status:"Active", priority:"Critical", nextHearing:"Jan 15, 2025", filed:"Jun 12, 2023", partner:"Adv. Vikram Malhotra", associate:"Adv. Priya Rajan", client:"Rajesh Sharma", tasks:8, docs:45, memos:6, aiScore:92, tags:["Bail","S.302 IPC","Criminal Appeal"], activity:"2h ago", billable:142000, phase:"Pre-trial" },
  { id:"M002", title:"Reliance Retail Ltd v. SEBI Enforcement Wing", type:"Securities", court:"Securities Appellate Tribunal", div:"SAT Mumbai", caseNo:"SAT/2024/0312", status:"Active", priority:"High", nextHearing:"Jan 12, 2025", filed:"Feb 28, 2024", partner:"Adv. Kavitha Nair", associate:"Adv. Arjun Patel", client:"Reliance Retail Ltd", tasks:14, docs:234, memos:18, aiScore:88, tags:["Securities","SEBI Order","Stay Application"], activity:"45m ago", billable:580000, phase:"Pleadings" },
  { id:"M003", title:"TechStart Pvt Ltd — Series B SPA Review", type:"Transactional", court:"N/A", div:"Corporate M&A", caseNo:"TXN-2024-089", status:"Active", priority:"Medium", nextHearing:null, filed:"Nov 01, 2024", partner:"Adv. Rohan Mehta", associate:"Adv. Sunita Krishnan", client:"TechStart Pvt Ltd", tasks:5, docs:28, memos:3, aiScore:95, tags:["SPA","Series B","FEMA","DPIIT"], activity:"3h ago", billable:220000, phase:"Due Diligence" },
  { id:"M004", title:"HDFC Bank Ltd v. Mohan Das Goyal (DRT)", type:"Banking/Recovery", court:"Debt Recovery Tribunal", div:"DRT-II Delhi", caseNo:"OA 1247/2023", status:"Active", priority:"Low", nextHearing:"Jan 20, 2025", filed:"Mar 15, 2023", partner:"Adv. Anil Sharma", associate:"Adv. Deepa Rao", client:"HDFC Bank Ltd", tasks:3, docs:89, memos:7, aiScore:79, tags:["DRT","Recovery","Securitisation"], activity:"1d ago", billable:95000, phase:"Evidence" },
  { id:"M005", title:"Infosys BPM Ltd — DPDP Act Compliance Audit", type:"Compliance", court:"N/A", div:"Regulatory Compliance", caseNo:"COMP-2024-044", status:"Active", priority:"High", nextHearing:null, filed:"Dec 10, 2024", partner:"Adv. Priya Rajan", associate:"Adv. Ravi Kumar", client:"Infosys BPM Ltd", tasks:22, docs:167, memos:11, aiScore:91, tags:["DPDP","Data Privacy","Compliance Audit"], activity:"30m ago", billable:340000, phase:"Assessment" },
  { id:"M006", title:"Patel Family Trust — Succession & Probate", type:"Probate/Succession", court:"Bombay High Court", div:"Testamentary Division", caseNo:"PROB.PET. 445/2024", status:"Dormant", priority:"Low", nextHearing:"Feb 05, 2025", filed:"Sep 20, 2024", partner:"Adv. Kavitha Nair", associate:"Adv. Meera Joshi", client:"Patel Family", tasks:2, docs:22, memos:2, aiScore:74, tags:["Succession","Will","Probate"], activity:"5d ago", billable:65000, phase:"Petitioning" },
];

const TASKS = [
  { id:"T1", matter:"M001", title:"Draft bail application — 3rd attempt argument", due:"Jan 13", priority:"Critical", assigned:"Adv. Priya Rajan", status:"In Progress", aiAssist:true },
  { id:"T2", matter:"M002", title:"Review SEBI investigation report (234 pages)", due:"Jan 12", priority:"High", assigned:"Adv. Arjun Patel", status:"Pending", aiAssist:true },
  { id:"T3", matter:"M005", title:"Complete data mapping exercise — Phase 2", due:"Jan 14", priority:"High", assigned:"Adv. Ravi Kumar", status:"In Progress", aiAssist:true },
  { id:"T4", matter:"M003", title:"Negotiate IP ownership clause — SPA cl. 12.4", due:"Jan 15", priority:"Medium", assigned:"Adv. Rohan Mehta", status:"Pending", aiAssist:false },
  { id:"T5", matter:"M001", title:"Research: Precedents for S.437(2) proviso bail", due:"Jan 11", priority:"Critical", assigned:"Adv. Priya Rajan", status:"Completed", aiAssist:true },
  { id:"T6", matter:"M002", title:"Prepare written submissions on jurisdiction", due:"Jan 18", priority:"High", assigned:"Adv. Kavitha Nair", status:"Pending", aiAssist:true },
];

const HEARINGS = [
  { id:"H1", matter:"M002", title:"Reliance v. SEBI — Admission Hearing", court:"SAT Mumbai, Bench 3", date:"Jan 12", time:"10:30 AM", prep:82, color:"var(--red)" },
  { id:"H2", matter:"M001", title:"Sharma v. State — Bail Application", court:"Bombay HC, Div. Bench", date:"Jan 15", time:"11:00 AM", prep:65, color:"var(--amber)" },
  { id:"H3", matter:"M004", title:"HDFC v. Goyal — Evidence Deposition", court:"DRT-II Delhi, Room 4", date:"Jan 20", time:"2:30 PM", prep:40, color:"var(--blue)" },
  { id:"H4", matter:"M006", title:"Patel Trust — Probate Petition Hearing", court:"Bombay HC, Testamentary", date:"Feb 05", time:"3:00 PM", prep:15, color:"var(--purple)" },
];

const RESEARCH_RESULTS = {
  quick: {
    query: "Section 437 CrPC bail — grounds for refusal — recent Supreme Court position",
    time: 38,
    answer: `The Supreme Court has consistently held that bail under S.437 CrPC is the rule, not the exception, for non-bailable offences not punishable with death or imprisonment for life. The 2024 position crystallised in <b>Satender Kumar Antil v. CBI (2022) 10 SCC 51</b> and its subsequent applications.`,
    holdings: [
      { n:1, text:"For offences punishable with imprisonment up to 7 years, the court must record reasons if bail is refused — failure to do so vitiates the order.", cite:"Dataram Singh v. State of UP, (2018) 3 SCC 22", verified:true },
      { n:2, text:"Economic considerations (non-bailable warrant, sureties) cannot substitute for application of mind on the three classic parameters.", cite:"Sushila Aggarwal v. State (NCT of Delhi), (2020) 5 SCC 1", verified:true },
      { n:3, text:"Where chargesheet has been filed and trial is unlikely to conclude within foreseeable future, long incarceration itself becomes a ground for bail.", cite:"Gudikanti Narasimhulu v. Public Prosecutor, AIR 1978 SC 429", verified:true },
      { n:4, text:"The proviso to S.437(1) — prior conviction for cognizable offence punishable with 7+ years — does not create an absolute bar; court retains discretion.", cite:"Kalyan Chandra Sarkar v. Rajesh Ranjan, (2005) 2 SCC 42", verified:true },
    ],
    contrary: [
      { text:"In matters involving organised crime (MCOCA, UAPA), courts apply stricter tests — mere denial of allegations insufficient.", cite:"Union of India v. K A Najeeb, (2021) 3 SCC 713", verified:true },
    ],
    confidence: 94,
    model: "Claude Sonnet 4",
  }
};

const EVIDENCE = [
  { id:"E1", type:"FIR", exhibit:"PW-1", title:"FIR No. 0412/2023 — Andheri PS", date:"Mar 12, 2023", source:"Prosecution", party:"State", aiDesc:"FIR lodged by complainant alleging offence u/s 302 IPC. Narrative describes altercation at 11:45 PM. Accused named.", status:"Verified", issues:["Timeline","Identification"], x:200, y:130, color:"var(--red)" },
  { id:"E2", type:"Witness", exhibit:"PW-3", title:"Eyewitness Statement — Ramesh Patil", date:"Apr 05, 2023", source:"Prosecution", party:"State", aiDesc:"Claims to have witnessed the altercation from approx 30 metres. Statement inconsistent on lighting conditions.", status:"Contradicted", issues:["Visibility","Distance"], x:380, y:80, color:"var(--amber)" },
  { id:"E3", type:"Medical", exhibit:"DW-2", title:"Post-Mortem Report — Dr. Mehta", date:"Mar 13, 2023", source:"FSL", party:"Neutral", aiDesc:"Time of death estimated 10 PM–1 AM. Single stab wound. Weapon consistent with kitchen knife.", status:"Verified", issues:["TOD","Weapon Match"], x:500, y:180, color:"var(--blue)" },
  { id:"E4", type:"CCTV", exhibit:"DW-4", title:"CCTV Footage — Hotel Lobby", date:"Mar 12, 2023", source:"Defence", party:"Accused", aiDesc:"Timestamp shows accused at hotel lobby at 11:30 PM — 15 minutes before alleged offence. Alibi evidence.", status:"Key", issues:["Alibi","Timestamp"], x:260, y:260, color:"var(--green)" },
  { id:"E5", type:"Chargesheet", exhibit:"P-1", title:"Final Chargesheet — 312 pages", date:"Jun 01, 2023", source:"Police", party:"State", aiDesc:"Charges u/s 302, 120B IPC. Lists 14 prosecution witnesses. 68 exhibits annexed.", status:"Processed", issues:["Conspiracy charge","Co-accused"], x:140, y:230, color:"var(--purple)" },
];

const COMPLIANCE_ITEMS = [
  { id:"C1", type:"SEBI", title:"LODR Quarterly Filing — Q3 FY25", client:"Reliance Retail Ltd", due:"Jan 21, 2025", daysLeft:9, status:"Pending", priority:"High", matter:"M002" },
  { id:"C2", type:"RBI", title:"FEMA Annual Return — Form FC-GPR", client:"TechStart Pvt Ltd", due:"Jan 31, 2025", daysLeft:19, status:"In Progress", priority:"Medium", matter:"M003" },
  { id:"C3", type:"DPDP", title:"Data Audit Report — Phase 1 Submission", client:"Infosys BPM Ltd", due:"Jan 14, 2025", daysLeft:2, status:"Critical", priority:"Critical", matter:"M005" },
  { id:"C4", type:"MCA", title:"Annual ROC Filing — Form AOC-4", client:"TechStart Pvt Ltd", due:"Feb 15, 2025", daysLeft:34, status:"Not Started", priority:"Medium", matter:"M003" },
  { id:"C5", type:"NCLT", title:"Insolvency Application — Response Deadline", client:"HDFC Bank Ltd", due:"Jan 17, 2025", daysLeft:5, status:"Pending", priority:"High", matter:"M004" },
  { id:"C6", type:"GST", title:"GSTN Reconciliation — Dec 2024 Return", client:"Infosys BPM Ltd", due:"Jan 20, 2025", daysLeft:8, status:"Pending", priority:"Medium", matter:"M005" },
];

const ANALYTICS_DATA = {
  monthly: [
    { m:"Aug", queries:112, drafts:34, billing:820000, hrs:380 },
    { m:"Sep", queries:145, drafts:41, billing:950000, hrs:412 },
    { m:"Oct", queries:168, drafts:55, billing:1100000, hrs:445 },
    { m:"Nov", queries:190, drafts:62, billing:1250000, hrs:460 },
    { m:"Dec", queries:225, drafts:78, billing:1480000, hrs:510 },
    { m:"Jan", queries:248, drafts:84, billing:1620000, hrs:530 },
  ],
  caseTypes: [
    { name:"Litigation", value:38, color:"#4A7BFF" },
    { name:"M&A / Trans.", value:24, color:"#D4A853" },
    { name:"Compliance", value:20, color:"#34D399" },
    { name:"Banking", value:12, color:"#A78BFA" },
    { name:"Other", value:6, color:"#5C657A" },
  ],
  associates: [
    { name:"Priya Rajan", queries:89, drafts:28, accuracy:96, matters:4 },
    { name:"Arjun Patel", queries:72, drafts:22, accuracy:93, matters:3 },
    { name:"Ravi Kumar", queries:68, drafts:19, accuracy:91, matters:2 },
    { name:"Sunita Krishnan", queries:54, drafts:16, accuracy:94, matters:3 },
    { name:"Meera Joshi", queries:38, drafts:11, accuracy:88, matters:2 },
  ],
};

const DRAFT_TEMPLATE = `IN THE HIGH COURT OF JUDICATURE AT BOMBAY
CRIMINAL APPELLATE JURISDICTION

CRIMINAL APPLICATION NO. _____ OF 2025

IN THE MATTER OF:
Rajesh Sharma                                    ... Applicant/Accused
        vs.
State of Maharashtra                              ... Respondent/State

APPLICATION FOR BAIL UNDER SECTION 437 OF THE CODE OF
CRIMINAL PROCEDURE, 1973

MOST RESPECTFULLY SHOWETH:

1. The Applicant, Rajesh Sharma, is a citizen of India and has been 
   in custody since 14th March 2023 pursuant to his arrest in connection 
   with FIR No. 0412/2023 registered at Andheri Police Station, Mumbai, 
   for offences alleged under Section 302 of the Indian Penal Code, 1860.

2. The Applicant is a first-time offender with no prior criminal record.
   He is a businessman of standing in the community with deep roots in 
   Mumbai, and there is no flight risk whatsoever.

3. The Chargesheet in the present matter was filed on 1st June 2023. 
   The trial is pending and is unlikely to conclude within the foreseeable 
   future given the pendency of matters before this Hon'ble Court.
`;

const AI_SUGGESTION = `Consider strengthening paragraph 3 by citing the long incarceration doctrine from Gudikanti Narasimhulu (AIR 1978 SC 429). The accused has been in custody for 22 months — courts have granted bail on this ground alone where chargesheet is filed.

Also note: CCTV evidence (Exhibit DW-4) establishes alibi for a 15-minute window that overlaps with the prosecution's alleged time of death. This is your strongest argument — consider elevating it to paragraph 2.`;

// ═══════════════════════════════════════════════════════════════════════
//  UTILITY COMPONENTS
// ═══════════════════════════════════════════════════════════════════════

const S = (style) => ({ style });

function Card({ children, style, className = "", onClick }) {
  return (
    <div
      onClick={onClick}
      className={`cardHover ${className}`}
      style={{
        background: "var(--bg2)",
        border: "1px solid var(--b0)",
        borderRadius: 12,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Divider({ my = 16 }) {
  return <div style={{ height: 1, background: "var(--b0)", margin: `${my}px 0` }} />;
}

function Badge({ type = "gray", children }) {
  return <span className={`badge badge-${type}`}>{children}</span>;
}

function PriorityDot({ priority }) {
  const colors = { Critical: "var(--red)", High: "var(--amber)", Medium: "var(--blue)", Low: "var(--t3)" };
  return (
    <span
      style={{
        display: "inline-block", width: 7, height: 7, borderRadius: "50%",
        background: colors[priority] || "var(--t3)",
        boxShadow: priority === "Critical" ? `0 0 6px ${colors.Critical}` : undefined,
      }}
    />
  );
}

function StatusBadge({ status }) {
  const map = {
    "Active": "green", "Dormant": "gray", "Closed": "gray",
    "In Progress": "blue", "Pending": "amber", "Completed": "green",
    "Critical": "red", "Verified": "green", "Contradicted": "amber", "Key": "gold",
    "Processed": "blue",
  };
  return <Badge type={map[status] || "gray"}>{status}</Badge>;
}

function Spinner() {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: 32 }}>
      <div className="sp" style={{ width: 22, height: 22, borderRadius: "50%", border: "2px solid var(--b1)", borderTopColor: "var(--gold)" }} />
    </div>
  );
}

function MatterTypeIcon({ type }) {
  const map = {
    "Criminal": { icon: Gavel, color: "var(--red)" },
    "Securities": { icon: BarChart2, color: "var(--blue)" },
    "Transactional": { icon: Briefcase, color: "var(--gold)" },
    "Banking/Recovery": { icon: Building2, color: "var(--purple)" },
    "Compliance": { icon: Shield, color: "var(--green)" },
    "Probate/Succession": { icon: FileText, color: "var(--amber)" },
  };
  const { icon: Icon, color } = map[type] || { icon: FileText, color: "var(--t2)" };
  return (
    <div style={{ width: 36, height: 36, borderRadius: 9, background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <Icon size={16} color={color} />
    </div>
  );
}

function SectionHeader({ title, subtitle, action }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
      <div>
        <h2 style={{ fontFamily: "var(--serif)", fontSize: 22, fontWeight: 700, color: "var(--t1)", marginBottom: 2 }}>{title}</h2>
        {subtitle && <p style={{ fontSize: 13, color: "var(--t2)" }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

function AiBadge() {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 7px", borderRadius: 99, background: "var(--bD)", color: "var(--blue)", fontSize: 10.5, fontWeight: 700, letterSpacing: ".5px" }}>
      <Sparkles size={10} /> AI
    </span>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  LANDING PAGE
// ═══════════════════════════════════════════════════════════════════════

function LandingPage({ onEnter }) {
  const [hovered, setHovered] = useState(null);

  const features = [
    { icon: LayoutDashboard, title: "Matter OS", desc: "Every case, transaction, and compliance project as a living, AI-enriched workspace. Not files — matters.", color: "var(--blue)" },
    { icon: Brain, title: "Research Engine", desc: "Multi-agent deep research over 3.5M+ Indian judgments. Verified citations. Structured memos in 30 minutes.", color: "var(--gold)" },
    { icon: Edit3, title: "Draft Studio", desc: "Context-aware drafting for pleadings, contracts, and applications. Court-specific formatting. Zero blank-page paralysis.", color: "var(--green)" },
    { icon: Map, title: "Evidence Room", desc: "Visual evidence graphs, AI contradiction detection, and chain of custody for complex litigation.", color: "var(--amber)" },
    { icon: Shield, title: "Compliance Layer", desc: "SEBI, RBI, DPDP, MCA — proactive regulatory monitoring and deadline management for in-house teams.", color: "var(--purple)" },
    { icon: BarChart2, title: "Partner Dashboard", desc: "Matter portfolio intelligence, associate performance analytics, and financial oversight for firm leadership.", color: "var(--red)" },
  ];

  const stats = [
    { n: "45M+", label: "Pending cases in India" },
    { n: "1.7M", label: "Active lawyers" },
    { n: "70%", label: "Time on repetitive tasks" },
    { n: "10×", label: "Productivity multiplier" },
  ];

  const pricing = [
    { tier: "Solo", price: "₹1,499", period: "/month", desc: "For individual practitioners", features: ["1 seat · 20 active matters", "500 research queries/month", "50 Document AI pages/month", "Hindi + English support", "5 GB storage"], cta: "Start Free Trial", highlight: false },
    { tier: "Professional", price: "₹4,999", period: "/seat/month", desc: "For law firms of all sizes", features: ["Unlimited matters & research", "500 Doc AI pages/month", "Full team collaboration", "4 regional languages", "50 GB firm storage", "Priority support"], cta: "Start 30-Day Trial", highlight: true },
    { tier: "Enterprise", price: "Custom", period: "pricing", desc: "For large firms & in-house legal", features: ["Everything in Professional", "Private model deployment", "Partner analytics dashboard", "Custom data integrations", "99.9% SLA · Dedicated CSM", "API access + VAPT certs"], cta: "Contact Sales", highlight: false },
  ];

  return (
    <div style={{ background: "var(--base)", minHeight: "100vh", overflowX: "hidden" }}>
      {/* Noise */}
      <div className="noiseOverlay" style={{ position: "fixed" }} />

      {/* Nav */}
      <nav style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(5,8,16,.85)", backdropFilter: "blur(20px)", borderBottom: "1px solid var(--b0)", padding: "0 40px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, background: "linear-gradient(135deg,#D4A853,#F0C97A)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Scale size={18} color="#050810" strokeWidth={2.5} />
          </div>
          <span style={{ fontFamily: "var(--serif)", fontSize: 22, fontWeight: 700, letterSpacing: "-.3px" }}>NyayOS</span>
          <span style={{ fontSize: 10, padding: "2px 6px", background: "var(--gD)", color: "var(--gold)", borderRadius: 4, fontWeight: 700, letterSpacing: 1, marginLeft: 2 }}>BETA</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btnGhost" onClick={onEnter} style={{ padding: "8px 18px", borderRadius: 8, fontSize: 13.5 }}>Sign In</button>
          <button className="btnGold" onClick={onEnter} style={{ padding: "8px 20px", borderRadius: 8, fontSize: 13.5 }}>Get Early Access</button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ padding: "100px 40px 80px", textAlign: "center", maxWidth: 960, margin: "0 auto", position: "relative" }}>
        <div className="fu" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "5px 14px", borderRadius: 99, background: "var(--gD)", border: "1px solid rgba(212,168,83,.25)", marginBottom: 28, fontSize: 13, color: "var(--gold)", fontWeight: 500 }}>
          <Sparkles size={13} /> The AI-Native Legal Operating System for India
        </div>
        <h1 className="fu s1" style={{ fontFamily: "var(--serif)", fontSize: 72, fontWeight: 700, lineHeight: 1.1, letterSpacing: "-1.5px", marginBottom: 24 }}>
          The infrastructure<br />
          <span className="goldText">Indian law deserves.</span>
        </h1>
        <p className="fu s2" style={{ fontSize: 18, color: "var(--t2)", maxWidth: 600, margin: "0 auto 40px", lineHeight: 1.7 }}>
          45 million pending cases. 1.7 million lawyers. No operating system.<br/>
          Until now.
        </p>
        <div className="fu s3" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btnGold" onClick={onEnter} style={{ padding: "14px 32px", borderRadius: 10, fontSize: 15, display: "flex", alignItems: "center", gap: 8 }}>
            Launch NyayOS <ArrowRight size={16} />
          </button>
          <button className="btnGhost" style={{ padding: "14px 28px", borderRadius: 10, fontSize: 15, display: "flex", alignItems: "center", gap: 8 }}>
            <Play size={14} /> Watch Demo
          </button>
        </div>

        {/* Stats */}
        <div className="fu s4" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24, marginTop: 72, padding: "32px 0", borderTop: "1px solid var(--b0)", borderBottom: "1px solid var(--b0)" }}>
          {stats.map(s => (
            <div key={s.n}>
              <div style={{ fontFamily: "var(--serif)", fontSize: 42, fontWeight: 700, color: "var(--gold)", lineHeight: 1 }}>{s.n}</div>
              <div style={{ fontSize: 12.5, color: "var(--t2)", marginTop: 6 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: "80px 40px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: 46, fontWeight: 700, letterSpacing: "-.8px" }}>One OS. All legal work.</h2>
          <p style={{ color: "var(--t2)", fontSize: 16, marginTop: 12 }}>Six integrated modules that replace the fragmented stack of SCC Online, WhatsApp, Word, and spreadsheets.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
          {features.map((f, i) => (
            <Card
              key={f.title}
              className={`fu s${i + 1}`}
              style={{ padding: 28, cursor: "default", transition: "all .2s ease", border: hovered === i ? `1px solid ${f.color}40` : "1px solid var(--b0)" }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <div style={{ width: 44, height: 44, borderRadius: 12, background: `${f.color}18`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                <f.icon size={22} color={f.color} />
              </div>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: 20, fontWeight: 700, marginBottom: 8 }}>{f.title}</h3>
              <p style={{ fontSize: 13.5, color: "var(--t2)", lineHeight: 1.6 }}>{f.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Architecture callout */}
      <section style={{ padding: "60px 40px", background: "var(--bg1)", borderTop: "1px solid var(--b0)", borderBottom: "1px solid var(--b0)" }}>
        <div style={{ maxWidth: 960, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: 36, fontWeight: 700, marginBottom: 16 }}>Built for the full complexity of Indian law</h2>
          <p style={{ color: "var(--t2)", fontSize: 15, marginBottom: 40, maxWidth: 620, margin: "0 auto 40px" }}>
            Multi-agent AI. Vernacular support for 9 Indian languages. Scanned court document OCR. Citation graphs over 3.5M judgments.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 }}>
            {[
              { icon: Globe, label: "9 Indian Languages", sub: "Hindi, Gujarati, Tamil + 6 more" },
              { icon: Database, label: "3.5M+ Judgments", sub: "Full Indian legal corpus" },
              { icon: Cpu, label: "Multi-Agent AI", sub: "Specialized agent orchestra" },
              { icon: Lock, label: "Data in India", sub: "AWS Mumbai · DPDP compliant" },
            ].map(item => (
              <Card key={item.label} style={{ padding: 24, textAlign: "center" }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--gD)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
                  <item.icon size={20} color="var(--gold)" />
                </div>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{item.label}</div>
                <div style={{ fontSize: 12, color: "var(--t2)" }}>{item.sub}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section style={{ padding: "80px 40px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: 46, fontWeight: 700, letterSpacing: "-.8px" }}>Pricing that works for every firm</h2>
          <p style={{ color: "var(--t2)", fontSize: 15, marginTop: 12 }}>From a solo practitioner in Raipur to a 300-seat partnership in Mumbai.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
          {pricing.map(p => (
            <div
              key={p.tier}
              style={{
                background: p.highlight ? "linear-gradient(160deg, var(--bg3), var(--bg4))" : "var(--bg2)",
                border: p.highlight ? "1px solid rgba(212,168,83,.4)" : "1px solid var(--b0)",
                borderRadius: 16,
                padding: "32px 28px",
                position: "relative",
                boxShadow: p.highlight ? "0 0 40px rgba(212,168,83,.1)" : undefined,
              }}
            >
              {p.highlight && (
                <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: "var(--gold)", color: "#050810", fontSize: 11, fontWeight: 700, padding: "3px 12px", borderRadius: 99, letterSpacing: ".5px" }}>
                  MOST POPULAR
                </div>
              )}
              <div style={{ fontSize: 12, color: "var(--t2)", fontWeight: 600, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 }}>{p.tier}</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 6 }}>
                <span style={{ fontFamily: "var(--serif)", fontSize: 40, fontWeight: 700, color: p.highlight ? "var(--gold)" : "var(--t1)" }}>{p.price}</span>
                <span style={{ fontSize: 13, color: "var(--t2)" }}>{p.period}</span>
              </div>
              <p style={{ fontSize: 13, color: "var(--t2)", marginBottom: 24 }}>{p.desc}</p>
              <ul style={{ listStyle: "none", marginBottom: 28, display: "flex", flexDirection: "column", gap: 9 }}>
                {p.features.map(f => (
                  <li key={f} style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 13, color: "var(--t1)" }}>
                    <CheckCircle size={14} color="var(--green)" style={{ flexShrink: 0 }} /> {f}
                  </li>
                ))}
              </ul>
              <button
                className={p.highlight ? "btnGold" : "btnGhost"}
                onClick={onEnter}
                style={{ width: "100%", padding: "12px", borderRadius: 9, fontSize: 14 }}
              >
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section style={{ padding: "80px 40px", textAlign: "center", borderTop: "1px solid var(--b0)" }}>
        <h2 style={{ fontFamily: "var(--serif)", fontSize: 52, fontWeight: 700, letterSpacing: "-1px", marginBottom: 20 }}>
          The question is not whether<br />AI legal infrastructure will be built.
        </h2>
        <p style={{ fontSize: 18, color: "var(--t2)", marginBottom: 36 }}>It is who builds it first.</p>
        <button className="btnGold" onClick={onEnter} style={{ padding: "16px 40px", borderRadius: 12, fontSize: 16, display: "inline-flex", alignItems: "center", gap: 10 }}>
          Start with NyayOS <ArrowRight size={18} />
        </button>
        <div style={{ marginTop: 60, paddingTop: 32, borderTop: "1px solid var(--b0)", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <Scale size={16} color="var(--gold)" />
          <span style={{ fontFamily: "var(--serif)", fontWeight: 700, fontSize: 16 }}>NyayOS</span>
          <span style={{ color: "var(--t3)", fontSize: 12 }}>&nbsp;·&nbsp; AI-Native Legal OS for India &nbsp;·&nbsp; Confidential MVP &nbsp;·&nbsp; 2025</span>
        </div>
      </section>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  LOGIN PAGE
// ═══════════════════════════════════════════════════════════════════════

function LoginPage({ onLogin, onBack }) {
  const [email, setEmail] = useState("vikram@azb.co.in");
  const [pass, setPass] = useState("••••••••");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 1200);
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--base)", display: "flex" }}>
      <div className="noiseOverlay" style={{ position: "fixed" }} />
      {/* Left panel */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 48, background: "var(--bg1)", borderRight: "1px solid var(--b0)" }}>
        <div style={{ maxWidth: 380, width: "100%" }}>
          <div onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", marginBottom: 48 }}>
            <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#D4A853,#F0C97A)", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Scale size={18} color="#050810" strokeWidth={2.5} />
            </div>
            <span style={{ fontFamily: "var(--serif)", fontSize: 24, fontWeight: 700 }}>NyayOS</span>
          </div>

          <h1 className="fu" style={{ fontFamily: "var(--serif)", fontSize: 34, fontWeight: 700, marginBottom: 8 }}>Welcome back</h1>
          <p className="fu s1" style={{ color: "var(--t2)", fontSize: 14, marginBottom: 36 }}>Sign in to your legal workspace</p>

          <div className="fu s2" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <label style={{ display: "block", fontSize: 12.5, fontWeight: 600, color: "var(--t2)", marginBottom: 6, letterSpacing: ".3px" }}>WORK EMAIL</label>
              <input value={email} onChange={e => setEmail(e.target.value)} style={{ width: "100%", fontSize: 14 }} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12.5, fontWeight: 600, color: "var(--t2)", marginBottom: 6, letterSpacing: ".3px" }}>PASSWORD</label>
              <input type="password" value={pass} onChange={e => setPass(e.target.value)} style={{ width: "100%", fontSize: 14 }} />
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 13 }}>
              <label style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--t2)", cursor: "pointer" }}>
                <input type="checkbox" style={{ width: "auto", padding: 0, marginRight: 0 }} defaultChecked /> Remember me
              </label>
              <span style={{ color: "var(--blue)", cursor: "pointer" }}>Forgot password?</span>
            </div>
          </div>

          <button
            className="btnGold fu s3"
            onClick={handleLogin}
            disabled={loading}
            style={{ width: "100%", padding: "13px", borderRadius: 9, fontSize: 15, marginTop: 24, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
          >
            {loading ? <><div className="sp" style={{ width: 16, height: 16, borderRadius: "50%", border: "2px solid rgba(5,8,16,.3)", borderTopColor: "#050810" }} /> Signing in…</> : <>Sign In <ArrowRight size={15} /></>}
          </button>

          <Divider my={28} />
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { icon: Building2, label: "Continue with Google Workspace" },
              { icon: Key, label: "Sign in with SSO (Enterprise)" },
            ].map(item => (
              <button key={item.label} className="btnGhost" onClick={handleLogin} style={{ padding: "11px", borderRadius: 9, fontSize: 13.5, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                <item.icon size={15} /> {item.label}
              </button>
            ))}
          </div>
          <p style={{ textAlign: "center", fontSize: 12.5, color: "var(--t3)", marginTop: 28 }}>
            New to NyayOS? <span style={{ color: "var(--blue)", cursor: "pointer" }} onClick={onBack}>Start your 30-day trial →</span>
          </p>
        </div>
      </div>
      {/* Right panel — info */}
      <div style={{ flex: 1.2, display: "flex", alignItems: "center", justifyContent: "center", padding: 64 }}>
        <div style={{ maxWidth: 460 }}>
          <div style={{ fontSize: 13, color: "var(--gold)", fontWeight: 600, letterSpacing: 1, marginBottom: 20, textTransform: "uppercase" }}>TRUSTED BY LEADING FIRMS</div>
          {[
            { q: "\"Research that took our associates 4 hours now takes 25 minutes. The citation verification alone has saved us from three potential errors this month.\"", by: "Managing Partner, Top-5 Delhi Firm" },
            { q: "\"The Matter OS is how we should have been working for years. Our institutional memory no longer leaves when associates leave.\"", by: "Senior Partner, Bombay High Court Practice" },
          ].map((t, i) => (
            <Card key={i} style={{ padding: 24, marginBottom: 16, borderLeft: "3px solid var(--gold)" }}>
              <p style={{ fontSize: 14, color: "var(--t1)", lineHeight: 1.7, marginBottom: 14, fontStyle: "italic" }}>{t.q}</p>
              <div style={{ fontSize: 12, color: "var(--t2)", fontWeight: 500 }}>— {t.by}</div>
            </Card>
          ))}
          <div style={{ display: "flex", gap: 24, marginTop: 32 }}>
            {[{ n: "340+", l: "Law Firms" }, { n: "12,000+", l: "Active Users" }, { n: "94%", l: "Citation Accuracy" }].map(s => (
              <div key={s.n}>
                <div style={{ fontFamily: "var(--serif)", fontSize: 28, fontWeight: 700, color: "var(--gold)" }}>{s.n}</div>
                <div style={{ fontSize: 12, color: "var(--t2)" }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  SIDEBAR
// ═══════════════════════════════════════════════════════════════════════

const NAV_ITEMS = [
  { id: "dashboard", icon: LayoutDashboard, label: "Command Center" },
  { id: "matters", icon: FolderOpen, label: "Matters" },
  { id: "research", icon: Brain, label: "Research Engine" },
  { id: "drafts", icon: Edit3, label: "Draft Studio" },
  { id: "evidence", icon: Map, label: "Evidence Room" },
  { id: "compliance", icon: ClipboardList, label: "Compliance" },
  { id: "analytics", icon: BarChart2, label: "Analytics" },
];

function Sidebar({ active, onNav, onLogout }) {
  return (
    <aside style={{ width: 228, background: "var(--bg1)", borderRight: "1px solid var(--b0)", display: "flex", flexDirection: "column", flexShrink: 0, height: "100vh", position: "sticky", top: 0 }}>
      {/* Logo */}
      <div style={{ padding: "20px 16px 12px", borderBottom: "1px solid var(--b0)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <div style={{ width: 32, height: 32, background: "linear-gradient(135deg,#D4A853,#F0C97A)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Scale size={16} color="#050810" strokeWidth={2.5} />
          </div>
          <div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 18, fontWeight: 700, lineHeight: 1 }}>NyayOS</div>
            <div style={{ fontSize: 10, color: "var(--t3)", letterSpacing: ".3px" }}>AZB & Partners</div>
          </div>
        </div>
        {/* Quick search */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--bg2)", border: "1px solid var(--b0)", borderRadius: 8, padding: "7px 10px", marginTop: 12, cursor: "pointer" }} onClick={() => {}}>
          <Search size={13} color="var(--t3)" />
          <span style={{ fontSize: 12.5, color: "var(--t3)" }}>Search anything…</span>
          <span style={{ marginLeft: "auto", fontSize: 10, color: "var(--t3)", background: "var(--bg3)", padding: "1px 5px", borderRadius: 4 }}>⌘K</span>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, overflowY: "auto", padding: "12px 10px" }}>
        <div style={{ fontSize: 10, color: "var(--t3)", fontWeight: 700, letterSpacing: 1.5, padding: "4px 8px 8px", textTransform: "uppercase" }}>Workspace</div>
        {NAV_ITEMS.map(item => (
          <div key={item.id} className={`navItem ${active === item.id ? "active" : ""}`} onClick={() => onNav(item.id)}>
            <item.icon size={15} />
            <span>{item.label}</span>
            {item.id === "compliance" && <span style={{ marginLeft: "auto", fontSize: 10, background: "var(--rD)", color: "var(--red)", borderRadius: 99, padding: "1px 6px", fontWeight: 700 }}>3</span>}
            {item.id === "matters" && <span style={{ marginLeft: "auto", fontSize: 10, background: "var(--bD)", color: "var(--blue)", borderRadius: 99, padding: "1px 6px", fontWeight: 700 }}>6</span>}
          </div>
        ))}

        <Divider my={12} />
        <div style={{ fontSize: 10, color: "var(--t3)", fontWeight: 700, letterSpacing: 1.5, padding: "4px 8px 8px", textTransform: "uppercase" }}>Firm</div>
        {[
          { id: "settings", icon: Settings, label: "Settings" },
          { id: "team", icon: Users, label: "Team" },
        ].map(item => (
          <div key={item.id} className={`navItem ${active === item.id ? "active" : ""}`} onClick={() => onNav(item.id)}>
            <item.icon size={15} /> <span>{item.label}</span>
          </div>
        ))}
      </nav>

      {/* User */}
      <div style={{ padding: "12px 14px", borderTop: "1px solid var(--b0)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,var(--blue),var(--purple))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, flexShrink: 0 }}>VM</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.2 }}>Adv. Vikram Malhotra</div>
            <div style={{ fontSize: 11, color: "var(--t3)" }}>Senior Partner</div>
          </div>
          <div onClick={onLogout} style={{ cursor: "pointer", color: "var(--t3)", padding: 4, borderRadius: 6, transition: "all .15s ease" }}>
            <LogOut size={14} />
          </div>
        </div>
      </div>
    </aside>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  TOP BAR
// ═══════════════════════════════════════════════════════════════════════

function TopBar({ title, subtitle, actions }) {
  const [notifOpen, setNotifOpen] = useState(false);

  const notifs = [
    { type: "deadline", text: "DPDP Audit Report due in 2 days — Infosys matter", time: "30m ago", color: "var(--red)" },
    { type: "ai", text: "Deep Research complete: S.437 bail precedents (M001)", time: "1h ago", color: "var(--blue)" },
    { type: "filing", text: "New order uploaded in Reliance v. SEBI", time: "3h ago", color: "var(--amber)" },
  ];

  return (
    <header style={{ height: 60, background: "var(--bg1)", borderBottom: "1px solid var(--b0)", padding: "0 28px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0, position: "sticky", top: 0, zIndex: 30 }}>
      <div>
        <h1 style={{ fontFamily: "var(--serif)", fontSize: 20, fontWeight: 700, lineHeight: 1 }}>{title}</h1>
        {subtitle && <p style={{ fontSize: 12, color: "var(--t2)", marginTop: 1 }}>{subtitle}</p>}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {actions}
        {/* Notif */}
        <div style={{ position: "relative" }}>
          <button
            onClick={() => setNotifOpen(o => !o)}
            style={{ width: 34, height: 34, borderRadius: 8, background: "var(--bg2)", border: "1px solid var(--b0)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "relative" }}
          >
            <Bell size={15} color="var(--t2)" />
            <span style={{ position: "absolute", top: 6, right: 6, width: 7, height: 7, background: "var(--red)", borderRadius: "50%", border: "1.5px solid var(--bg1)" }} />
          </button>
          {notifOpen && (
            <div className="fi" style={{ position: "absolute", right: 0, top: "calc(100% + 8px)", width: 340, background: "var(--bg3)", border: "1px solid var(--b1)", borderRadius: 12, overflow: "hidden", zIndex: 99 }}>
              <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--b1)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: 600, fontSize: 13.5 }}>Notifications</span>
                <span style={{ fontSize: 11, color: "var(--blue)", cursor: "pointer" }}>Mark all read</span>
              </div>
              {notifs.map((n, i) => (
                <div key={i} style={{ padding: "12px 16px", borderBottom: "1px solid var(--b0)", display: "flex", gap: 10, cursor: "pointer", transition: "all .15s ease" }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: n.color, marginTop: 5, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 12.5, lineHeight: 1.5, marginBottom: 3 }}>{n.text}</p>
                    <span style={{ fontSize: 11, color: "var(--t3)" }}>{n.time}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        {/* AI Credits */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 12px", background: "var(--gD)", border: "1px solid rgba(212,168,83,.2)", borderRadius: 8, fontSize: 12, color: "var(--gold)", fontWeight: 600 }}>
          <Zap size={12} /> 2,847 queries
        </div>
      </div>
    </header>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  DASHBOARD
// ═══════════════════════════════════════════════════════════════════════

function Dashboard({ onNav }) {
  const kpis = [
    { label: "Active Matters", value: "6", delta: "+1 this week", icon: FolderOpen, color: "var(--blue)" },
    { label: "Research Queries (MTD)", value: "248", delta: "+18% vs last month", icon: Brain, color: "var(--gold)" },
    { label: "Pending Tasks", value: "21", delta: "5 overdue", icon: AlertTriangle, color: "var(--amber)" },
    { label: "Hearings This Week", value: "2", delta: "Jan 12, Jan 15", icon: Calendar, color: "var(--purple)" },
  ];

  const morningBrief = [
    { type: "order", text: "New interim order passed in Reliance v. SEBI — stay on penalty confirmed", matter: "M002", time: "8:22 AM", icon: Gavel, color: "var(--amber)" },
    { type: "deadline", text: "DPDP audit submission for Infosys due in 2 days (Jan 14)", matter: "M005", time: "Auto-monitored", icon: AlertTriangle, color: "var(--red)" },
    { type: "research", text: "Deep Research completed: 6 high-relevance precedents found for bail application", matter: "M001", time: "Yesterday", icon: Brain, color: "var(--blue)" },
    { type: "regulatory", text: "SEBI circular SEBI/HO/CFD/PoD/P/2025/0010 issued — impacts M002 compliance strategy", matter: "M002", time: "Yesterday", icon: Shield, color: "var(--green)" },
  ];

  return (
    <div style={{ padding: 28, flex: 1, overflowY: "auto" }}>
      {/* Greeting */}
      <div className="fu" style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "var(--serif)", fontSize: 28, fontWeight: 700, marginBottom: 4 }}>
          Good morning, Vikram. <span style={{ color: "var(--t2)", fontWeight: 400 }}>Here's your January 12.</span>
        </h1>
        <p style={{ color: "var(--t2)", fontSize: 14 }}>2 hearings this week · 3 compliance deadlines approaching · 1 AI research completed overnight</p>
      </div>

      {/* KPIs */}
      <div className="fu s1" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
        {kpis.map(k => (
          <Card key={k.label} style={{ padding: 20 }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14 }}>
              <div style={{ width: 36, height: 36, borderRadius: 9, background: `${k.color}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <k.icon size={17} color={k.color} />
              </div>
              <span style={{ fontSize: 11, color: "var(--t3)" }}>↑ Last 30d</span>
            </div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 34, fontWeight: 700, lineHeight: 1, marginBottom: 4 }}>{k.value}</div>
            <div style={{ fontSize: 12, color: "var(--t2)", marginBottom: 2 }}>{k.label}</div>
            <div style={{ fontSize: 11.5, color: k.delta.includes("overdue") ? "var(--red)" : "var(--green)" }}>{k.delta}</div>
          </Card>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 20 }}>
        {/* Morning Brief */}
        <div>
          <Card className="fu s2" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--b0)", display: "flex", alignItems: "center", gap: 10 }}>
              <Sparkles size={15} color="var(--gold)" />
              <span style={{ fontWeight: 600, fontSize: 14 }}>AI Morning Brief</span>
              <span style={{ fontSize: 11, color: "var(--t3)", marginLeft: "auto" }}>Updated 8:30 AM</span>
            </div>
            {morningBrief.map((item, i) => (
              <div key={i} style={{ padding: "14px 20px", borderBottom: i < morningBrief.length - 1 ? "1px solid var(--b0)" : undefined, display: "flex", gap: 14, cursor: "pointer", transition: "all .15s ease" }}
                className="resRow">
                <div style={{ width: 32, height: 32, borderRadius: 8, background: `${item.color}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <item.icon size={14} color={item.color} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 13, lineHeight: 1.5, marginBottom: 5 }}>{item.text}</p>
                  <div style={{ display: "flex", gap: 10 }}>
                    <span className="badge badge-gray">{item.matter}</span>
                    <span style={{ fontSize: 11, color: "var(--t3)" }}>{item.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </Card>
        </div>

        {/* Right column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Upcoming Hearings */}
          <Card className="fu s3" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--b0)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Calendar size={14} color="var(--blue)" />
                <span style={{ fontWeight: 600, fontSize: 13.5 }}>Upcoming Hearings</span>
              </div>
            </div>
            {HEARINGS.slice(0, 3).map(h => (
              <div key={h.id} style={{ padding: "12px 18px", borderBottom: "1px solid var(--b0)", display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ textAlign: "center", minWidth: 42 }}>
                  <div style={{ fontSize: 18, fontFamily: "var(--serif)", fontWeight: 700, color: h.color, lineHeight: 1 }}>{h.date.split(" ")[1]}</div>
                  <div style={{ fontSize: 10, color: "var(--t3)", textTransform: "uppercase" }}>{h.date.split(" ")[0]}</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 500, marginBottom: 2 }}>{h.title}</div>
                  <div style={{ fontSize: 11, color: "var(--t3)" }}>{h.time} · {h.court}</div>
                  <div style={{ marginTop: 6 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                      <span style={{ fontSize: 10, color: "var(--t3)" }}>Prep</span>
                      <span style={{ fontSize: 10, color: h.prep > 70 ? "var(--green)" : h.prep > 40 ? "var(--amber)" : "var(--red)" }}>{h.prep}%</span>
                    </div>
                    <div className="progressBar">
                      <div className="progressFill" style={{ width: `${h.prep}%`, background: h.prep > 70 ? "var(--green)" : h.prep > 40 ? "var(--amber)" : "var(--red)" }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Card>

          {/* Priority Tasks */}
          <Card className="fu s4" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--b0)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Target size={14} color="var(--amber)" />
                <span style={{ fontWeight: 600, fontSize: 13.5 }}>Priority Tasks</span>
              </div>
              <span style={{ fontSize: 11, color: "var(--blue)", cursor: "pointer" }}>View all</span>
            </div>
            {TASKS.filter(t => t.status !== "Completed").slice(0, 4).map(t => (
              <div key={t.id} style={{ padding: "11px 18px", borderBottom: "1px solid var(--b0)", display: "flex", gap: 10, alignItems: "center" }}>
                <PriorityDot priority={t.priority} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12.5, lineHeight: 1.4 }}>{t.title}</div>
                  <div style={{ fontSize: 11, color: "var(--t3)", marginTop: 2 }}>Due {t.due} · {t.assigned.replace("Adv. ", "")}</div>
                </div>
                {t.aiAssist && <AiBadge />}
              </div>
            ))}
          </Card>
        </div>
      </div>

      {/* Quick action row */}
      <div className="fu s5" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginTop: 20 }}>
        {[
          { icon: Brain, label: "New Research Query", sub: "Deep or quick lookup", color: "var(--blue)", nav: "research" },
          { icon: Edit3, label: "Open Draft Studio", sub: "Start a new document", color: "var(--gold)", nav: "drafts" },
          { icon: Upload, label: "Upload Document", sub: "OCR + AI extraction", color: "var(--green)", nav: "matters" },
          { icon: ClipboardList, label: "Check Compliance", sub: "3 deadlines this week", color: "var(--red)", nav: "compliance" },
        ].map(q => (
          <Card key={q.label} style={{ padding: 18, cursor: "pointer", display: "flex", gap: 12, alignItems: "center" }} onClick={() => onNav(q.nav)}>
            <div style={{ width: 36, height: 36, borderRadius: 9, background: `${q.color}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <q.icon size={16} color={q.color} />
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>{q.label}</div>
              <div style={{ fontSize: 11.5, color: "var(--t2)" }}>{q.sub}</div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  MATTERS SCREEN
// ═══════════════════════════════════════════════════════════════════════

function MattersScreen() {
  const [selected, setSelected] = useState(null);
  const [tab, setTab] = useState("overview");
  const [filter, setFilter] = useState("All");

  const filters = ["All", "Active", "Litigation", "Transactional", "Compliance"];
  const filtered = filter === "All" ? MATTERS : MATTERS.filter(m => m.status === filter || m.type.includes(filter));

  if (selected) {
    return <MatterDetail matter={selected} onBack={() => setSelected(null)} />;
  }

  return (
    <div style={{ padding: 28, flex: 1, overflowY: "auto" }}>
      <SectionHeader
        title="Matter OS"
        subtitle="6 active matters · AI annotations live"
        action={
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btnGhost" style={{ padding: "8px 14px", borderRadius: 8, fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
              <Filter size={13} /> Filter
            </button>
            <button className="btnGold" style={{ padding: "8px 16px", borderRadius: 8, fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
              <Plus size={13} /> New Matter
            </button>
          </div>
        }
      />

      {/* Filter tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 20 }}>
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ padding: "6px 14px", borderRadius: 6, fontSize: 13, cursor: "pointer", background: filter === f ? "var(--gD)" : "transparent", color: filter === f ? "var(--gold)" : "var(--t2)", border: filter === f ? "1px solid rgba(212,168,83,.25)" : "1px solid transparent", fontWeight: filter === f ? 600 : 400 }}>
            {f}
          </button>
        ))}
      </div>

      {/* Matter list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {filtered.map((m, i) => (
          <Card
            key={m.id}
            className={`fu s${Math.min(i + 1, 5)}`}
            style={{ padding: "18px 20px", cursor: "pointer", display: "flex", gap: 16, alignItems: "center" }}
            onClick={() => setSelected(m)}
          >
            <MatterTypeIcon type={m.type} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 5 }}>
                <span style={{ fontWeight: 600, fontSize: 14.5 }}>{m.title}</span>
                <PriorityDot priority={m.priority} />
                <StatusBadge status={m.status} />
              </div>
              <div style={{ display: "flex", gap: 16, fontSize: 12, color: "var(--t2)" }}>
                <span>{m.court}</span>
                <span>·</span>
                <span>{m.caseNo}</span>
                <span>·</span>
                <span>{m.associate}</span>
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                {m.tags.slice(0, 3).map(t => (
                  <span key={t} className="badge badge-gray">{t}</span>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", gap: 24, textAlign: "center", flexShrink: 0 }}>
              {[
                { n: m.tasks, l: "Tasks", c: m.tasks > 8 ? "var(--amber)" : "var(--t1)" },
                { n: m.docs, l: "Docs", c: "var(--t1)" },
                { n: m.memos, l: "Memos", c: "var(--t1)" },
              ].map(s => (
                <div key={s.l}>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 20, fontWeight: 700, color: s.c, lineHeight: 1 }}>{s.n}</div>
                  <div style={{ fontSize: 11, color: "var(--t3)" }}>{s.l}</div>
                </div>
              ))}
            </div>
            <div style={{ textAlign: "right", flexShrink: 0, minWidth: 100 }}>
              {m.nextHearing && (
                <>
                  <div style={{ fontSize: 11, color: "var(--t3)", marginBottom: 2 }}>Next Hearing</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "var(--amber)" }}>{m.nextHearing}</div>
                </>
              )}
              <div style={{ fontSize: 11, color: "var(--t3)", marginTop: 4 }}>{m.activity}</div>
              <div style={{ marginTop: 6, display: "flex", alignItems: "center", gap: 4, justifyContent: "flex-end" }}>
                <span style={{ fontSize: 10, color: "var(--t3)" }}>AI Score</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: m.aiScore > 88 ? "var(--green)" : "var(--amber)" }}>{m.aiScore}%</span>
              </div>
            </div>
            <ChevronRight size={16} color="var(--t3)" />
          </Card>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  MATTER DETAIL — 3-COLUMN LAYOUT
// ═══════════════════════════════════════════════════════════════════════

function MatterDetail({ matter, onBack }) {
  const [activeDoc, setActiveDoc] = useState("FIR No. 0412/2023");
  const [tab, setTab] = useState("documents");
  const [aiQuery, setAiQuery] = useState("");
  const [aiResponse, setAiResponse] = useState("Ask me anything about this matter. I've read all 45 documents.");

  const docs = [
    { name: "FIR No. 0412/2023", type: "FIR", pages: 3, processed: true },
    { name: "Final Chargesheet", type: "Chargesheet", pages: 312, processed: true },
    { name: "Bail Application (1st)", type: "Application", pages: 8, processed: true },
    { name: "HC Order — Bail Refused", type: "Order", pages: 4, processed: true },
    { name: "PM Report — Dr. Mehta", type: "Medical", pages: 12, processed: true },
    { name: "CCTV Footage Analysis", type: "Evidence", pages: 2, processed: true },
  ];

  const docTypeColors = { FIR: "var(--red)", Chargesheet: "var(--purple)", Application: "var(--blue)", Order: "var(--amber)", Medical: "var(--green)", Evidence: "var(--gold)" };

  const handleAiAsk = () => {
    if (!aiQuery.trim()) return;
    setAiResponse("Analysing matter context…");
    setTimeout(() => {
      setAiResponse("Based on the chargesheet and CCTV evidence (Exhibit DW-4), the strongest bail argument is the alibi established at 11:30 PM — 15 minutes before the alleged offence time. The PM report places TOD between 10 PM–1 AM, which is consistent with the alibi window. I recommend leading with this in the application rather than the S.437 procedure argument.");
      setAiQuery("");
    }, 1800);
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", height: "calc(100vh - 60px)", overflow: "hidden" }}>
      {/* Header */}
      <div style={{ padding: "14px 24px", borderBottom: "1px solid var(--b0)", background: "var(--bg1)", display: "flex", alignItems: "center", gap: 16 }}>
        <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 5, color: "var(--t2)", background: "none", border: "none", cursor: "pointer", fontSize: 13 }}>
          <ChevronRight size={14} style={{ transform: "rotate(180deg)" }} /> Matters
        </button>
        <div style={{ width: 1, height: 20, background: "var(--b1)" }} />
        <MatterTypeIcon type={matter.type} />
        <div>
          <div style={{ fontWeight: 700, fontSize: 15 }}>{matter.title}</div>
          <div style={{ fontSize: 12, color: "var(--t2)" }}>{matter.caseNo} · {matter.court}</div>
        </div>
        <div style={{ display: "flex", gap: 8, marginLeft: "auto" }}>
          <PriorityDot priority={matter.priority} />
          <StatusBadge status={matter.status} />
          {matter.nextHearing && <Badge type="amber">Next: {matter.nextHearing}</Badge>}
        </div>
      </div>

      {/* 3-column layout */}
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "240px 1fr 320px", overflow: "hidden" }}>
        {/* LEFT: Navigator */}
        <aside style={{ borderRight: "1px solid var(--b0)", overflowY: "auto", background: "var(--bg1)" }}>
          {/* Tabs */}
          <div style={{ display: "flex", borderBottom: "1px solid var(--b0)" }}>
            {["documents", "tasks", "timeline"].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: "11px 4px", background: "none", border: "none", cursor: "pointer", fontSize: 11.5, fontWeight: 600, textTransform: "capitalize", letterSpacing: ".3px" }}
                className={tab === t ? "tabActive" : "tabInactive"}>
                {t}
              </button>
            ))}
          </div>

          {tab === "documents" && (
            <div style={{ padding: "8px" }}>
              {docs.map(doc => (
                <div key={doc.name} onClick={() => setActiveDoc(doc.name)} style={{ padding: "10px 10px", borderRadius: 7, cursor: "pointer", marginBottom: 2, background: activeDoc === doc.name ? "var(--bg3)" : "transparent", border: activeDoc === doc.name ? "1px solid var(--b1)" : "1px solid transparent" }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: docTypeColors[doc.type] || "var(--t3)", flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12.5, fontWeight: 500, lineHeight: 1.3 }}>{doc.name}</div>
                      <div style={{ fontSize: 10.5, color: "var(--t3)", marginTop: 2 }}>{doc.type} · {doc.pages}p {doc.processed ? "· ✓ AI" : ""}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "tasks" && (
            <div style={{ padding: "8px" }}>
              {TASKS.filter(t => t.matter === matter.id).map(t => (
                <div key={t.id} style={{ padding: "10px", borderRadius: 7, marginBottom: 4, background: "var(--bg2)", border: "1px solid var(--b0)" }}>
                  <div style={{ display: "flex", gap: 6, alignItems: "flex-start", marginBottom: 5 }}>
                    <PriorityDot priority={t.priority} />
                    <span style={{ fontSize: 12.5, lineHeight: 1.4, flex: 1 }}>{t.title}</span>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <StatusBadge status={t.status} />
                    {t.aiAssist && <AiBadge />}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "timeline" && (
            <div style={{ padding: "12px" }}>
              {[
                { date: "Jan 11", event: "Deep Research completed", type: "ai" },
                { date: "Jan 08", event: "Partner review meeting", type: "meeting" },
                { date: "Dec 20", event: "Previous bail order received", type: "order" },
                { date: "Dec 15", event: "Client conference", type: "meeting" },
                { date: "Jun 01", event: "Chargesheet filed", type: "filing" },
                { date: "Mar 14", event: "Client arrested — Matter opened", type: "critical" },
              ].map((ev, i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: 14, paddingBottom: 14, borderBottom: i < 5 ? "1px solid var(--b0)" : "none" }}>
                  <div style={{ fontSize: 11, color: "var(--t3)", minWidth: 36, paddingTop: 2, textAlign: "right" }}>{ev.date}</div>
                  <div style={{ width: 1, background: "var(--b1)", flexShrink: 0 }} />
                  <div style={{ fontSize: 12.5, lineHeight: 1.4 }}>{ev.event}</div>
                </div>
              ))}
            </div>
          )}
        </aside>

        {/* CENTER: Document viewer */}
        <main style={{ overflowY: "auto", padding: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: 20, fontWeight: 700 }}>{activeDoc}</h2>
            <Badge type="green">AI Processed</Badge>
            <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
              {[{ icon: Eye, l: "View" }, { icon: Download, l: "Export" }, { icon: Copy, l: "Copy" }].map(a => (
                <button key={a.l} className="btnGhost" style={{ padding: "6px 12px", borderRadius: 7, fontSize: 12, display: "flex", alignItems: "center", gap: 5 }}>
                  <a.icon size={12} /> {a.l}
                </button>
              ))}
            </div>
          </div>

          {/* AI Extraction panel */}
          <Card style={{ padding: 20, marginBottom: 20, border: "1px solid rgba(74,123,255,.2)", background: "rgba(74,123,255,.04)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <Brain size={14} color="var(--blue)" />
              <span style={{ fontWeight: 600, fontSize: 13, color: "var(--blue)" }}>AI Extraction Summary</span>
              <AiBadge />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, fontSize: 13 }}>
              {[
                { label: "FIR Number", value: "0412/2023" },
                { label: "PS", value: "Andheri Police Station, Mumbai" },
                { label: "Date of FIR", value: "March 12, 2023 — 02:15 AM" },
                { label: "Sections Invoked", value: "S.302, S.120B IPC" },
                { label: "Complainant", value: "Priya Sharma (wife of deceased)" },
                { label: "Accused", value: "Rajesh Sharma (accused no. 1)" },
              ].map(f => (
                <div key={f.label}>
                  <div style={{ fontSize: 10.5, color: "var(--t3)", marginBottom: 2, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".5px" }}>{f.label}</div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 12.5 }}>{f.value}</div>
                </div>
              ))}
            </div>

            <Divider my={14} />

            <div>
              <div style={{ fontSize: 11, color: "var(--t3)", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 }}>AI Flags</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                <span className="badge badge-amber"><AlertTriangle size={10} /> Section mismatch: S.302 vs alleged facts</span>
                <span className="badge badge-amber"><AlertTriangle size={10} /> Night-time visibility issue (11:45 PM)</span>
                <span className="badge badge-green"><CheckCircle size={10} /> Consistent with PM timeline</span>
              </div>
            </div>
          </Card>

          {/* Document content */}
          <div style={{ fontFamily: "var(--mono)", fontSize: 12.5, color: "var(--t2)", lineHeight: 1.9, background: "var(--bg2)", border: "1px solid var(--b0)", borderRadius: 10, padding: 24 }}>
            <div style={{ color: "var(--t3)", fontSize: 11, marginBottom: 12, letterSpacing: 1, textTransform: "uppercase" }}>MUMBAI POLICE · FIR No. 0412/2023</div>
            <p><span style={{ color: "var(--t1)" }}>Station:</span> Andheri Police Station, Mumbai City</p>
            <p><span style={{ color: "var(--t1)" }}>Date & Time:</span> <span style={{ background: "rgba(212,168,83,.15)", padding: "1px 4px", borderRadius: 3 }}>12/03/2023 at 02:15 AM</span></p>
            <p><span style={{ color: "var(--t1)" }}>Complainant:</span> Priya Sharma, W/o Late Suresh Sharma, R/o Flat 304, Sai Nagar, Andheri (W)</p>
            <br />
            <p><span style={{ color: "var(--t1)" }}>Alleged Offence:</span> Murder punishable under Section <span className="badge badge-red" style={{ padding: "0px 5px" }}>302 IPC</span> r/w <span className="badge badge-red" style={{ padding: "0px 5px" }}>120B IPC</span></p>
            <br />
            <p><span style={{ color: "var(--t1)" }}>Gist of Complaint:</span></p>
            <p style={{ paddingLeft: 16, borderLeft: "2px solid var(--b2)", marginTop: 8 }}>
              Complainant states that on the night of 11th March 2023 at approximately <span style={{ background: "rgba(245,158,11,.15)", color: "var(--amber)", padding: "1px 4px", borderRadius: 3 }}>11:45 PM</span>, the accused, Rajesh Sharma, entered the premises and engaged in an altercation with deceased Suresh Sharma. The complainant alleges she heard loud arguments followed by the sound of a fall…
            </p>
            <p style={{ marginTop: 12, color: "var(--t3)", fontSize: 11 }}>[ 2 more pages — scroll to continue ]</p>
          </div>
        </main>

        {/* RIGHT: AI Advisor */}
        <aside style={{ borderLeft: "1px solid var(--b0)", display: "flex", flexDirection: "column", background: "var(--bg1)" }}>
          <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--b0)", display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: "var(--bD)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Brain size={14} color="var(--blue)" />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 13 }}>AI Advisor</div>
              <div style={{ fontSize: 10.5, color: "var(--t3)" }}>Knows all 45 documents</div>
            </div>
            <div style={{ marginLeft: "auto", width: 7, height: 7, borderRadius: "50%", background: "var(--green)" }} />
          </div>

          <div style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
            {/* AI Proactive insight */}
            <div style={{ background: "var(--bD)", border: "1px solid rgba(74,123,255,.2)", borderRadius: 10, padding: 14 }}>
              <div style={{ fontSize: 11.5, lineHeight: 1.7, color: "var(--t1)" }}>
                <strong>Alibi gap detected:</strong> CCTV shows accused at hotel at 11:30 PM. FIR alleges offence at 11:45 PM — only 15 min window. PM report TOD is 10 PM–1 AM. This overlap is your strongest argument.
              </div>
              <div style={{ fontSize: 11, color: "var(--blue)", marginTop: 8, cursor: "pointer" }}>→ Add to bail application draft</div>
            </div>

            {/* Suggested precedents */}
            <div>
              <div style={{ fontSize: 11, color: "var(--t3)", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 }}>Relevant Precedents</div>
              {[
                { case: "Gudikanti Narasimhulu v. PP", year: "1978", relevance: 96 },
                { case: "Dataram Singh v. State of UP", year: "2018", relevance: 91 },
                { case: "Satender Kumar Antil v. CBI", year: "2022", relevance: 88 },
              ].map(p => (
                <div key={p.case} style={{ padding: "9px 12px", borderRadius: 7, background: "var(--bg2)", border: "1px solid var(--b0)", marginBottom: 6, cursor: "pointer" }}>
                  <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 2 }}>{p.case}</div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 11, color: "var(--t3)" }}>{p.year}</span>
                    <span style={{ fontSize: 11, color: "var(--green)" }}>{p.relevance}% match</span>
                  </div>
                </div>
              ))}
            </div>

            {/* AI response */}
            <div style={{ background: "var(--bg2)", border: "1px solid var(--b0)", borderRadius: 10, padding: 14 }}>
              <div style={{ fontSize: 12.5, lineHeight: 1.7, color: "var(--t1)" }}>{aiResponse}</div>
            </div>
          </div>

          {/* AI input */}
          <div style={{ padding: 14, borderTop: "1px solid var(--b0)" }}>
            <div style={{ display: "flex", gap: 8 }}>
              <input
                value={aiQuery}
                onChange={e => setAiQuery(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleAiAsk()}
                placeholder="Ask about this matter…"
                style={{ flex: 1, padding: "9px 12px", fontSize: 13, borderRadius: 8 }}
              />
              <button className="btnBlue" onClick={handleAiAsk} style={{ padding: "9px 12px", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <SendHorizontal size={14} />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  RESEARCH ENGINE
// ═══════════════════════════════════════════════════════════════════════

function ResearchScreen() {
  const [mode, setMode] = useState("quick");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [progress, setProgress] = useState(0);
  const [progressLabel, setProgressLabel] = useState("");

  const modes = [
    { id: "quick", label: "Quick Lookup", desc: "Settled point of law in seconds", icon: Zap },
    { id: "deep", label: "Deep Research", desc: "Multi-agent analysis · 3–8 min", icon: Brain },
    { id: "statute", label: "Statute Navigator", desc: "Full Act + amendment history", icon: BookOpen },
    { id: "analysis", label: "Case Analysis", desc: "Upload judgment for full AI analysis", icon: FileSearch },
  ];

  const suggested = [
    "Section 437 CrPC bail — grounds for refusal recent SC position",
    "SEBI LODR Regulation 30 disclosure obligations material events",
    "Digital Personal Data Protection Act 2023 consent mechanism requirements",
    "Section 138 NI Act dishonour cheque elements proof standard",
  ];

  const runSearch = (q) => {
    const finalQ = q || query;
    if (!finalQ.trim()) return;
    setLoading(true);
    setResult(null);
    setProgress(0);

    const steps = [
      { p: 15, l: "Analysing query intent…" },
      { p: 30, l: "Searching 3.5M+ judgments…" },
      { p: 52, l: "Traversing citation graph…" },
      { p: 70, l: "Verifying citations…" },
      { p: 88, l: "Synthesising research memo…" },
      { p: 100, l: "Complete." },
    ];

    let step = 0;
    const interval = setInterval(() => {
      if (step < steps.length) {
        setProgress(steps[step].p);
        setProgressLabel(steps[step].l);
        step++;
      } else {
        clearInterval(interval);
        setLoading(false);
        setResult(RESEARCH_RESULTS.quick);
      }
    }, 600);
  };

  return (
    <div style={{ padding: 28, flex: 1, overflowY: "auto" }}>
      <SectionHeader
        title="Research Engine"
        subtitle="AI-verified research over the complete Indian legal corpus"
      />

      {/* Mode selector */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 28 }}>
        {modes.map(m => (
          <Card
            key={m.id}
            style={{ padding: 16, cursor: "pointer", border: mode === m.id ? "1px solid rgba(212,168,83,.4)" : "1px solid var(--b0)", background: mode === m.id ? "var(--gD)" : "var(--bg2)" }}
            onClick={() => setMode(m.id)}
          >
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <m.icon size={16} color={mode === m.id ? "var(--gold)" : "var(--t2)"} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: mode === m.id ? "var(--gold)" : "var(--t1)" }}>{m.label}</div>
                <div style={{ fontSize: 11, color: "var(--t3)" }}>{m.desc}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Query input */}
      <Card style={{ padding: 20, marginBottom: 24 }}>
        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ flex: 1 }}>
            <textarea
              rows={3}
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Describe the legal question, proposition, or issue you need research on…"
              style={{ width: "100%", resize: "none", fontSize: 14, lineHeight: 1.6, border: "none !important", background: "transparent !important", padding: "0 !important" }}
            />
          </div>
        </div>
        <Divider my={12} />
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <span style={{ fontSize: 12, color: "var(--t3)" }}>Jurisdiction:</span>
          {["All Courts", "Supreme Court", "High Courts", "Tribunals"].map(j => (
            <button key={j} className="btnGhost" style={{ padding: "4px 10px", borderRadius: 6, fontSize: 12 }}>{j}</button>
          ))}
          <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
            <button className="btnGhost" style={{ padding: "8px 16px", borderRadius: 8, fontSize: 13 }}>
              Clear
            </button>
            <button
              className="btnGold"
              onClick={() => runSearch()}
              style={{ padding: "8px 20px", borderRadius: 8, fontSize: 13, display: "flex", alignItems: "center", gap: 7 }}
            >
              <Search size={13} /> Run Research
            </button>
          </div>
        </div>
      </Card>

      {/* Suggested queries */}
      {!result && !loading && (
        <div>
          <div style={{ fontSize: 12, color: "var(--t3)", fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 }}>Suggested Queries</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {suggested.map(s => (
              <div key={s} onClick={() => { setQuery(s); runSearch(s); }} style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 16px", background: "var(--bg2)", border: "1px solid var(--b0)", borderRadius: 9, cursor: "pointer", fontSize: 13.5, transition: "all .15s ease" }} className="resRow">
                <Search size={13} color="var(--t3)" style={{ flexShrink: 0 }} />
                {s}
                <ArrowRight size={13} color="var(--t3)" style={{ marginLeft: "auto" }} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <Card style={{ padding: 32, textAlign: "center" }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", border: "3px solid var(--b1)", borderTopColor: "var(--gold)", margin: "0 auto 20px" }} className="sp" />
          <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 6 }}>Researching…</div>
          <div style={{ fontSize: 13, color: "var(--t2)", marginBottom: 20 }}>{progressLabel}</div>
          <div className="progressBar" style={{ maxWidth: 360, margin: "0 auto" }}>
            <div className="progressFill" style={{ width: `${progress}%` }} />
          </div>
          <div style={{ fontSize: 11, color: "var(--t3)", marginTop: 10 }}>
            Searching 3.5M+ judgments · Traversing citation graph · Verifying sources
          </div>
        </Card>
      )}

      {/* Result */}
      {result && (
        <div className="fu">
          {/* Result header */}
          <Card style={{ padding: 20, marginBottom: 16, border: "1px solid rgba(52,211,153,.2)", background: "rgba(52,211,153,.03)" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <CheckCircle size={16} color="var(--green)" />
                  <span style={{ fontWeight: 700, fontSize: 15 }}>Research Complete</span>
                  <Badge type="green">All Citations Verified</Badge>
                  <span style={{ fontSize: 12, color: "var(--t3)" }}>in {result.time}s · {result.model}</span>
                </div>
                <p style={{ fontSize: 13, color: "var(--t2)", fontStyle: "italic" }}>"{result.query}"</p>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={{ fontFamily: "var(--serif)", fontSize: 32, fontWeight: 700, color: "var(--green)", lineHeight: 1 }}>{result.confidence}%</div>
                <div style={{ fontSize: 11, color: "var(--t3)" }}>Confidence</div>
              </div>
            </div>
            <div style={{ fontSize: 13.5, lineHeight: 1.7, color: "var(--t1)" }} dangerouslySetInnerHTML={{ __html: result.answer }} />
          </Card>

          {/* Holdings */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: "var(--t3)", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 }}>Key Holdings</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {result.holdings.map(h => (
                <Card key={h.n} style={{ padding: 18 }}>
                  <div style={{ display: "flex", gap: 14 }}>
                    <div style={{ width: 24, height: 24, borderRadius: 6, background: "var(--gD)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--mono)", fontSize: 11, fontWeight: 700, color: "var(--gold)", flexShrink: 0 }}>{h.n}</div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 13.5, lineHeight: 1.7, marginBottom: 10 }}>{h.text}</p>
                      <div className="citeBlock" style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "space-between" }}>
                        <span>{h.cite}</span>
                        {h.verified && <Badge type="green"><Check size={9} /> Verified</Badge>}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Contrary Authorities */}
          <Card style={{ padding: 18, border: "1px solid rgba(245,158,11,.2)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <AlertTriangle size={14} color="var(--amber)" />
              <span style={{ fontWeight: 600, fontSize: 13, color: "var(--amber)" }}>Contrary Authorities</span>
            </div>
            {result.contrary.map((c, i) => (
              <div key={i}>
                <p style={{ fontSize: 13, lineHeight: 1.7, marginBottom: 8 }}>{c.text}</p>
                <div className="citeBlock" style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "space-between" }}>
                  <span>{c.cite}</span>
                  {c.verified && <Badge type="green"><Check size={9} /> Verified</Badge>}
                </div>
              </div>
            ))}
          </Card>

          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <button className="btnGold" style={{ padding: "10px 20px", borderRadius: 8, fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
              <Edit3 size={13} /> Open in Draft Studio
            </button>
            <button className="btnGhost" style={{ padding: "10px 16px", borderRadius: 8, fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
              <Download size={13} /> Export as PDF
            </button>
            <button className="btnGhost" style={{ padding: "10px 16px", borderRadius: 8, fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
              <Bookmark size={13} /> Save to Matter
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  DRAFT STUDIO
// ═══════════════════════════════════════════════════════════════════════

function DraftScreen() {
  const [content, setContent] = useState(DRAFT_TEMPLATE);
  const [showSuggestion, setShowSuggestion] = useState(true);
  const [tab, setTab] = useState("draft");
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 900);
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", height: "calc(100vh - 60px)", overflow: "hidden" }}>
      {/* Toolbar */}
      <div style={{ padding: "10px 24px", borderBottom: "1px solid var(--b0)", background: "var(--bg1)", display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ display: "flex", gap: 6 }}>
          {["draft", "citations", "versions"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "6px 14px", borderRadius: 6, fontSize: 12.5, cursor: "pointer", background: "none", border: "none", fontWeight: tab === t ? 600 : 400 }}
              className={tab === t ? "tabActive" : "tabInactive"}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 8, alignItems: "center" }}>
          <Badge type="amber">Draft</Badge>
          <span style={{ fontSize: 12, color: "var(--t3)" }}>M001 · Bail Application (3rd)</span>
          <button className="btnGhost" style={{ padding: "6px 12px", borderRadius: 7, fontSize: 12, display: "flex", alignItems: "center", gap: 5 }}>
            <Eye size={12} /> Preview
          </button>
          <button className="btnGold" onClick={handleSave} style={{ padding: "6px 16px", borderRadius: 7, fontSize: 12, display: "flex", alignItems: "center", gap: 6 }}>
            {saving ? <RefreshCw size={12} className="sp" /> : <Check size={12} />}
            {saving ? "Saving…" : "Save Draft"}
          </button>
        </div>
      </div>

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 300px", overflow: "hidden" }}>
        {/* Editor */}
        <div style={{ overflowY: "auto", padding: "32px 48px", background: "var(--bg1)" }}>
          <textarea
            value={content}
            onChange={e => setContent(e.target.value)}
            style={{
              width: "100%", minHeight: "600px", resize: "none",
              fontFamily: "var(--mono)", fontSize: 13, lineHeight: 2,
              background: "transparent !important", border: "none !important",
              padding: "0 !important", color: "var(--t1) !important",
            }}
          />
        </div>

        {/* AI Suggestions panel */}
        <aside style={{ borderLeft: "1px solid var(--b0)", overflowY: "auto", background: "var(--bg1)" }}>
          <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--b0)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Sparkles size={14} color="var(--gold)" />
              <span style={{ fontWeight: 600, fontSize: 13 }}>AI Suggestions</span>
            </div>
          </div>

          <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 14 }}>
            {/* Main suggestion */}
            {showSuggestion && (
              <div style={{ background: "var(--gD)", border: "1px solid rgba(212,168,83,.25)", borderRadius: 10, padding: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <Badge type="gold">Suggestion</Badge>
                  <X size={13} color="var(--t3)" style={{ cursor: "pointer" }} onClick={() => setShowSuggestion(false)} />
                </div>
                <p style={{ fontSize: 12.5, lineHeight: 1.7, color: "var(--t1)" }}>{AI_SUGGESTION}</p>
                <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
                  <button className="btnGold" style={{ padding: "6px 12px", borderRadius: 6, fontSize: 11.5 }}>Apply</button>
                  <button className="btnGhost" style={{ padding: "6px 10px", borderRadius: 6, fontSize: 11.5 }}>Dismiss</button>
                </div>
              </div>
            )}

            {/* Court format check */}
            <Card style={{ padding: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <Shield size={13} color="var(--green)" />
                <span style={{ fontWeight: 600, fontSize: 12.5, color: "var(--green)" }}>Court Format Check</span>
              </div>
              {[
                { item: "Bombay HC heading format", ok: true },
                { item: "Case number placement", ok: true },
                { item: "Verification clause present", ok: false },
                { item: "Vakalatnama reference", ok: false },
              ].map(c => (
                <div key={c.item} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  {c.ok ? <CheckCircle size={12} color="var(--green)" /> : <AlertCircle size={12} color="var(--amber)" />}
                  <span style={{ fontSize: 12, color: c.ok ? "var(--t2)" : "var(--amber)" }}>{c.item}</span>
                </div>
              ))}
            </Card>

            {/* Citations in document */}
            <div>
              <div style={{ fontSize: 11, color: "var(--t3)", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>Auto-detected Citations</div>
              {[
                { cite: "S.437 CrPC", status: "valid" },
                { cite: "S.302 IPC", status: "valid" },
                { cite: "S.120B IPC", status: "valid" },
              ].map(c => (
                <div key={c.cite} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 10px", background: "var(--bg2)", borderRadius: 6, marginBottom: 4 }}>
                  <CheckCircle size={11} color="var(--green)" />
                  <span style={{ fontFamily: "var(--mono)", fontSize: 12 }}>{c.cite}</span>
                  <Badge type="green" style={{ marginLeft: "auto" }}>Valid</Badge>
                </div>
              ))}
            </div>

            {/* Word count */}
            <div style={{ padding: "12px", background: "var(--bg2)", borderRadius: 9, border: "1px solid var(--b0)" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[
                  { label: "Words", value: content.split(/\s+/).length },
                  { label: "Paragraphs", value: content.split(/\n\n+/).length },
                ].map(s => (
                  <div key={s.label} style={{ textAlign: "center" }}>
                    <div style={{ fontFamily: "var(--serif)", fontSize: 22, fontWeight: 700, color: "var(--gold)" }}>{s.value}</div>
                    <div style={{ fontSize: 11, color: "var(--t3)" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  EVIDENCE ROOM
// ═══════════════════════════════════════════════════════════════════════

function EvidenceScreen() {
  const [view, setView] = useState("grid");
  const [selected, setSelected] = useState(null);

  const typeColors = { FIR: "var(--red)", Witness: "var(--amber)", Medical: "var(--blue)", CCTV: "var(--green)", Chargesheet: "var(--purple)" };
  const typeIcons = { FIR: FileText, Witness: Users, Medical: Activity, CCTV: Eye, Chargesheet: FileSearch };

  // Simple SVG evidence graph
  const GraphView = () => {
    const cx = 400, cy = 220, r = 160;
    const nodes = EVIDENCE.map((e, i) => ({
      ...e,
      gx: i === 0 ? cx : cx + r * Math.cos((i - 1) * (2 * Math.PI / (EVIDENCE.length - 1)) - Math.PI / 2),
      gy: i === 0 ? cy : cy + r * Math.sin((i - 1) * (2 * Math.PI / (EVIDENCE.length - 1)) - Math.PI / 2),
    }));
    const edges = [[0,1],[0,2],[0,3],[0,4],[1,2],[2,3],[3,4]];

    return (
      <Card style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "14px 20px", borderBottom: "1px solid var(--b0)" }}>
          <span style={{ fontWeight: 600, fontSize: 14 }}>Evidence Relationship Graph — M001</span>
        </div>
        <svg width="100%" height="440" viewBox="0 0 800 440" style={{ background: "var(--bg2)" }}>
          {/* Grid */}
          <defs>
            <pattern id="gr" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,.03)" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="800" height="440" fill="url(#gr)" />

          {edges.map(([a, b], i) => (
            <line key={i} x1={nodes[a].gx} y1={nodes[a].gy} x2={nodes[b].gx} y2={nodes[b].gy}
              stroke="rgba(255,255,255,.08)" strokeWidth="1.5" strokeDasharray="4,4" />
          ))}

          {nodes.map((n) => {
            const Icon = typeIcons[n.type] || FileText;
            return (
              <g key={n.id} onClick={() => setSelected(n)} style={{ cursor: "pointer" }}>
                <circle cx={n.gx} cy={n.gy} r={n.id === "E1" ? 36 : 30} fill={`${n.color}18`} stroke={n.color} strokeWidth={selected?.id === n.id ? 2.5 : 1.5} />
                <text x={n.gx} y={n.gy + 5} textAnchor="middle" fill={n.color} fontSize="12" fontWeight="700" fontFamily="var(--mono)">{n.exhibit}</text>
                <text x={n.gx} y={n.gy + n.id === "E1" ? 58 : 48} textAnchor="middle" fill="rgba(255,255,255,.5)" fontSize="10">{n.type}</text>
                {n.status === "Contradicted" && (
                  <circle cx={n.gx + 22} cy={n.gy - 22} r={8} fill="var(--amber)" />
                )}
                {n.status === "Key" && (
                  <circle cx={n.gx + 22} cy={n.gy - 22} r={8} fill="var(--gold)" />
                )}
              </g>
            );
          })}
          {nodes.map(n => (
            <text key={`l${n.id}`} x={n.gx} y={n.gy + (n.id === "E1" ? 55 : 46)} textAnchor="middle" fill="rgba(255,255,255,.4)" fontSize="9.5">
              {n.title.length > 22 ? n.title.slice(0, 22) + "…" : n.title}
            </text>
          ))}
        </svg>
      </Card>
    );
  };

  return (
    <div style={{ padding: 28, flex: 1, overflowY: "auto" }}>
      <SectionHeader
        title="Evidence Room"
        subtitle="Matter M001 · Sharma v. State · 5 evidence items processed"
        action={
          <div style={{ display: "flex", gap: 8 }}>
            {[
              { id: "grid", icon: Grid, label: "Grid" },
              { id: "graph", icon: Link2, label: "Graph" },
              { id: "timeline", icon: List, label: "Timeline" },
            ].map(v => (
              <button key={v.id} onClick={() => setView(v.id)} className={view === v.id ? "" : "btnGhost"} style={{ padding: "7px 14px", borderRadius: 7, fontSize: 12.5, display: "flex", alignItems: "center", gap: 5, background: view === v.id ? "var(--gD)" : undefined, color: view === v.id ? "var(--gold)" : undefined, border: view === v.id ? "1px solid rgba(212,168,83,.3)" : undefined, cursor: "pointer" }}>
                <v.icon size={13} /> {v.label}
              </button>
            ))}
            <button className="btnGold" style={{ padding: "7px 14px", borderRadius: 7, fontSize: 12.5, display: "flex", alignItems: "center", gap: 5 }}>
              <Upload size={13} /> Add Evidence
            </button>
          </div>
        }
      />

      {/* AI Analysis banner */}
      <Card style={{ padding: "14px 20px", marginBottom: 24, border: "1px solid rgba(245,158,11,.25)", background: "rgba(245,158,11,.04)", display: "flex", alignItems: "center", gap: 14 }}>
        <AlertTriangle size={18} color="var(--amber)" style={{ flexShrink: 0 }} />
        <div>
          <span style={{ fontWeight: 600, fontSize: 13.5, color: "var(--amber)" }}>AI Contradiction Detected: </span>
          <span style={{ fontSize: 13 }}>PW-3 (Witness Patil) states visibility of 30m at 11:45 PM but location assessment suggests inadequate lighting. Cross-examine on lighting conditions at deposition.</span>
        </div>
        <button className="btnGhost" style={{ padding: "6px 12px", borderRadius: 6, fontSize: 12, flexShrink: 0 }}>View Detail</button>
      </Card>

      {view === "graph" && <GraphView />}

      {view === "grid" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
          {EVIDENCE.map((e, i) => {
            const EIcon = typeIcons[e.type] || FileText;
            return (
              <Card
                key={e.id}
                className={`fu s${i + 1}`}
                style={{ padding: 20, cursor: "pointer", borderLeft: `3px solid ${e.color}` }}
                onClick={() => setSelected(e)}
              >
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <EIcon size={15} color={e.color} />
                    <span style={{ fontFamily: "var(--mono)", fontSize: 12.5, fontWeight: 700, color: e.color }}>{e.exhibit}</span>
                  </div>
                  <StatusBadge status={e.status} />
                </div>
                <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 8, lineHeight: 1.4 }}>{e.title}</h3>
                <p style={{ fontSize: 12.5, color: "var(--t2)", lineHeight: 1.6, marginBottom: 12 }}>{e.aiDesc}</p>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {e.issues.map(iss => (
                    <Badge key={iss} type="amber">{iss}</Badge>
                  ))}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, fontSize: 11.5, color: "var(--t3)" }}>
                  <span>{e.party}</span>
                  <span>{e.date}</span>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {view === "timeline" && (
        <Card style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "14px 20px", borderBottom: "1px solid var(--b0)" }}>
            <span style={{ fontWeight: 600 }}>AI-Constructed Factual Timeline</span>
            <Badge type="blue" style={{ marginLeft: 10 }}>AI Generated</Badge>
          </div>
          {[
            { date: "Mar 11, 2023 — ~10 PM", event: "Deceased Suresh Sharma last seen alive (neighbours)", source: "Witness statements", flag: null },
            { date: "Mar 11, 2023 — 11:30 PM", event: "CCTV: Accused Rajesh Sharma at Hotel Lobby (Alibi)", source: "Exhibit DW-4", flag: "KEY ALIBI" },
            { date: "Mar 11, 2023 — 11:45 PM", event: "Complainant hears altercation (FIR narrative)", source: "Exhibit P-1", flag: "CONTESTED" },
            { date: "Mar 12, 2023 — 12:05 AM", event: "PCR call from complainant. Police arrive 12:22 AM", source: "PCR records", flag: null },
            { date: "Mar 12, 2023 — 12:30 AM", event: "Deceased found deceased. FIR lodged 2:15 AM", source: "Exhibit P-1", flag: null },
            { date: "Mar 13, 2023 — 9 AM", event: "Post-mortem conducted. TOD: 10 PM – 1 AM", source: "Exhibit DW-2", flag: "CONSISTENT WITH ALIBI" },
          ].map((ev, i) => (
            <div key={i} style={{ padding: "16px 24px", borderBottom: "1px solid var(--b0)", display: "flex", gap: 20 }}>
              <div style={{ minWidth: 200, fontFamily: "var(--mono)", fontSize: 12, color: "var(--t3)" }}>{ev.date}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, marginBottom: 4 }}>{ev.event}</div>
                <div style={{ fontSize: 12, color: "var(--t3)" }}>Source: {ev.source}</div>
              </div>
              {ev.flag && (
                <Badge type={ev.flag.includes("ALIBI") ? "green" : ev.flag === "CONTESTED" ? "amber" : "blue"}>{ev.flag}</Badge>
              )}
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  COMPLIANCE SCREEN
// ═══════════════════════════════════════════════════════════════════════

function ComplianceScreen() {
  const typeColors = { SEBI: "var(--blue)", RBI: "var(--purple)", DPDP: "var(--green)", MCA: "var(--gold)", NCLT: "var(--amber)", GST: "var(--red)" };

  return (
    <div style={{ padding: 28, flex: 1, overflowY: "auto" }}>
      <SectionHeader
        title="Compliance Layer"
        subtitle="Proactive regulatory monitoring across all active matters"
        action={
          <button className="btnGold" style={{ padding: "8px 16px", borderRadius: 8, fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
            <Plus size={13} /> Add Deadline
          </button>
        }
      />

      {/* Summary cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
        {[
          { label: "Overdue", value: "1", color: "var(--red)", icon: AlertTriangle },
          { label: "Due This Week", value: "3", color: "var(--amber)", icon: Clock },
          { label: "Due This Month", value: "6", color: "var(--blue)", icon: Calendar },
          { label: "Completed (Jan)", value: "4", color: "var(--green)", icon: CheckCircle },
        ].map(s => (
          <Card key={s.label} style={{ padding: 18, display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ width: 36, height: 36, borderRadius: 9, background: `${s.color}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <s.icon size={17} color={s.color} />
            </div>
            <div>
              <div style={{ fontFamily: "var(--serif)", fontSize: 28, fontWeight: 700, color: s.color, lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 12, color: "var(--t2)" }}>{s.label}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Regulatory updates */}
      <Card style={{ padding: 0, overflow: "hidden", marginBottom: 24 }}>
        <div style={{ padding: "14px 20px", borderBottom: "1px solid var(--b0)", display: "flex", alignItems: "center", gap: 8 }}>
          <Sparkles size={14} color="var(--gold)" />
          <span style={{ fontWeight: 600, fontSize: 14 }}>AI Regulatory Intelligence — Today</span>
        </div>
        {[
          { reg: "SEBI", title: "New LODR circular on material event disclosure timeline — reduced to 12 hours", time: "Jan 12, 2025", impact: "M002" },
          { reg: "MCA", title: "Form AOC-4 XBRL tagging requirement extended to all companies", time: "Jan 11, 2025", impact: "M003" },
          { reg: "DPDP", title: "Draft DPDP rules published for public consultation — data localisation requirements", time: "Jan 10, 2025", impact: "M005" },
        ].map((u, i) => (
          <div key={i} style={{ padding: "14px 20px", borderBottom: i < 2 ? "1px solid var(--b0)" : undefined, display: "flex", gap: 14 }}>
            <span style={{ padding: "2px 8px", borderRadius: 4, background: `${typeColors[u.reg]}18`, color: typeColors[u.reg], fontSize: 11, fontWeight: 700, flexShrink: 0, height: "fit-content" }}>{u.reg}</span>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 13, lineHeight: 1.5, marginBottom: 4 }}>{u.title}</p>
              <div style={{ display: "flex", gap: 10 }}>
                <span style={{ fontSize: 11, color: "var(--t3)" }}>{u.time}</span>
                <span className="badge badge-gray">Impacts: {u.impact}</span>
              </div>
            </div>
          </div>
        ))}
      </Card>

      {/* Deadline table */}
      <Card style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "14px 20px", borderBottom: "1px solid var(--b0)" }}>
          <span style={{ fontWeight: 600, fontSize: 14 }}>Compliance Deadlines</span>
        </div>
        <div>
          {/* Table header */}
          <div style={{ display: "grid", gridTemplateColumns: "60px 1fr 180px 100px 120px 100px", gap: 16, padding: "10px 20px", borderBottom: "1px solid var(--b0)", fontSize: 11, color: "var(--t3)", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>
            <span>Type</span><span>Description</span><span>Client</span><span>Due Date</span><span>Status</span><span>Days Left</span>
          </div>
          {COMPLIANCE_ITEMS.map((c, i) => (
            <div key={c.id} className="resRow" style={{ display: "grid", gridTemplateColumns: "60px 1fr 180px 100px 120px 100px", gap: 16, padding: "14px 20px", borderBottom: i < COMPLIANCE_ITEMS.length - 1 ? "1px solid var(--b0)" : undefined, alignItems: "center", cursor: "pointer" }}>
              <span style={{ padding: "2px 7px", borderRadius: 4, background: `${typeColors[c.type]}18`, color: typeColors[c.type], fontSize: 11, fontWeight: 700, textAlign: "center" }}>{c.type}</span>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 500, marginBottom: 2 }}>{c.title}</div>
                <div style={{ fontSize: 11.5, color: "var(--t3)" }}>Matter: {c.matter}</div>
              </div>
              <span style={{ fontSize: 13, color: "var(--t2)" }}>{c.client}</span>
              <span style={{ fontFamily: "var(--mono)", fontSize: 12.5 }}>{c.due.slice(0, 6)}</span>
              <StatusBadge status={c.status} />
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ fontFamily: "var(--serif)", fontSize: 20, fontWeight: 700, color: c.daysLeft <= 3 ? "var(--red)" : c.daysLeft <= 7 ? "var(--amber)" : "var(--t1)", lineHeight: 1 }}>{c.daysLeft}</div>
                <span style={{ fontSize: 11, color: "var(--t3)" }}>days</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  ANALYTICS SCREEN
// ═══════════════════════════════════════════════════════════════════════

function AnalyticsScreen() {
  const COLORS = ["#4A7BFF","#D4A853","#34D399","#A78BFA","#5C657A"];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload?.length) {
      return (
        <div style={{ background: "var(--bg3)", border: "1px solid var(--b1)", borderRadius: 8, padding: "10px 14px", fontSize: 12 }}>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>{label}</div>
          {payload.map(p => (
            <div key={p.name} style={{ color: p.color, marginBottom: 2 }}>{p.name}: <strong>{p.value}</strong></div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{ padding: 28, flex: 1, overflowY: "auto" }}>
      <SectionHeader
        title="Partner Dashboard"
        subtitle="Firm-wide analytics · January 2025"
        action={
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btnGhost" style={{ padding: "7px 14px", borderRadius: 7, fontSize: 12.5 }}>Export Report</button>
            <button className="btnGhost" style={{ padding: "7px 14px", borderRadius: 7, fontSize: 12.5 }}>Last 30 Days ▾</button>
          </div>
        }
      />

      {/* Top KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Monthly Billing", value: "₹16.2L", delta: "+9.5%", icon: TrendingUp, color: "var(--green)" },
          { label: "AI Queries (MTD)", value: "248", delta: "+18%", icon: Brain, color: "var(--blue)" },
          { label: "AI Drafts (MTD)", value: "84", delta: "+8%", icon: Edit3, color: "var(--gold)" },
          { label: "Avg AI Score", value: "88%", delta: "+3pts", icon: Award, color: "var(--purple)" },
        ].map(k => (
          <Card key={k.label} style={{ padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, background: `${k.color}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <k.icon size={16} color={k.color} />
              </div>
              <span style={{ fontSize: 12, color: "var(--green)", fontWeight: 600 }}>{k.delta}</span>
            </div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 30, fontWeight: 700, lineHeight: 1, marginBottom: 4 }}>{k.value}</div>
            <div style={{ fontSize: 12, color: "var(--t2)" }}>{k.label}</div>
          </Card>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 20, marginBottom: 20 }}>
        {/* Billing trend */}
        <Card style={{ padding: 22 }}>
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 18 }}>Monthly Billing Trend (₹)</div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={ANALYTICS_DATA.monthly}>
              <defs>
                <linearGradient id="billingGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D4A853" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#D4A853" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.04)" />
              <XAxis dataKey="m" tick={{ fill: "#5C657A", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#5C657A", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/100000).toFixed(1)}L`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="billing" name="Billing (₹)" stroke="#D4A853" strokeWidth={2} fill="url(#billingGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Matter type distribution */}
        <Card style={{ padding: 22 }}>
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 18 }}>Matter Type Distribution</div>
          <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
            <ResponsiveContainer width={140} height={140}>
              <RPieChart>
                <Pie data={ANALYTICS_DATA.caseTypes} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={2} dataKey="value">
                  {ANALYTICS_DATA.caseTypes.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
              </RPieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1 }}>
              {ANALYTICS_DATA.caseTypes.map(ct => (
                <div key={ct.name} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: ct.color, flexShrink: 0 }} />
                  <span style={{ fontSize: 12, flex: 1 }}>{ct.name}</span>
                  <span style={{ fontSize: 12, fontWeight: 700 }}>{ct.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* AI usage + associate performance */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* AI Usage */}
        <Card style={{ padding: 22 }}>
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 18 }}>AI Usage Trend</div>
          <ResponsiveContainer width="100%" height={180}>
            <ReBarChart data={ANALYTICS_DATA.monthly} barSize={20}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.04)" />
              <XAxis dataKey="m" tick={{ fill: "#5C657A", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#5C657A", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="queries" name="Research Queries" fill="#4A7BFF" radius={[3,3,0,0]} />
              <Bar dataKey="drafts" name="AI Drafts" fill="#D4A853" radius={[3,3,0,0]} />
            </ReBarChart>
          </ResponsiveContainer>
        </Card>

        {/* Associate performance */}
        <Card style={{ padding: 22 }}>
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>Associate AI Performance</div>
          <div>
            {/* Header */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 60px 60px 70px", gap: 10, padding: "0 0 8px", fontSize: 11, color: "var(--t3)", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", borderBottom: "1px solid var(--b0)", marginBottom: 8 }}>
              <span>Name</span><span style={{ textAlign: "center" }}>Queries</span><span style={{ textAlign: "center" }}>Drafts</span><span style={{ textAlign: "center" }}>Accuracy</span>
            </div>
            {ANALYTICS_DATA.associates.map(a => (
              <div key={a.name} style={{ display: "grid", gridTemplateColumns: "1fr 60px 60px 70px", gap: 10, padding: "10px 0", borderBottom: "1px solid var(--b0)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 26, height: 26, borderRadius: "50%", background: "var(--bg3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: "var(--blue)" }}>
                    {a.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 500 }}>{a.name.replace("Adv. ", "")}</span>
                </div>
                <span style={{ textAlign: "center", fontSize: 13, fontWeight: 600 }}>{a.queries}</span>
                <span style={{ textAlign: "center", fontSize: 13, fontWeight: 600 }}>{a.drafts}</span>
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: a.accuracy >= 94 ? "var(--green)" : a.accuracy >= 90 ? "var(--amber)" : "var(--red)" }}>{a.accuracy}%</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  SETTINGS PLACEHOLDER
// ═══════════════════════════════════════════════════════════════════════

function SettingsScreen() {
  const [activeSection, setActiveSection] = useState("profile");
  const sections = ["profile", "firm", "ai-models", "security", "integrations", "billing"];

  return (
    <div style={{ padding: 28, flex: 1, overflowY: "auto" }}>
      <SectionHeader title="Settings" subtitle="Manage your workspace and firm configuration" />
      <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {sections.map(s => (
            <div key={s} onClick={() => setActiveSection(s)} className={`navItem ${activeSection === s ? "active" : ""}`} style={{ textTransform: "capitalize" }}>
              {s.replace("-", " ")}
            </div>
          ))}
        </div>
        <Card style={{ padding: 28 }}>
          {activeSection === "profile" && (
            <div>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: 20, marginBottom: 24 }}>Profile</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                {[
                  { label: "Full Name", value: "Vikram Malhotra" },
                  { label: "Enrollment No.", value: "BAR/MH/2001/12456" },
                  { label: "Work Email", value: "vikram@azb.co.in" },
                  { label: "Role", value: "Senior Partner" },
                  { label: "Primary Practice", value: "Securities, M&A" },
                  { label: "Preferred Language", value: "English" },
                ].map(f => (
                  <div key={f.label}>
                    <label style={{ display: "block", fontSize: 11.5, fontWeight: 600, color: "var(--t3)", letterSpacing: 1, textTransform: "uppercase", marginBottom: 7 }}>{f.label}</label>
                    <input defaultValue={f.value} style={{ width: "100%", fontSize: 13.5 }} />
                  </div>
                ))}
              </div>
              <button className="btnGold" style={{ marginTop: 24, padding: "10px 24px", borderRadius: 8, fontSize: 14 }}>Save Changes</button>
            </div>
          )}
          {activeSection === "ai-models" && (
            <div>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: 20, marginBottom: 24 }}>AI Model Configuration</h3>
              {[
                { task: "Deep Research", model: "Claude Opus 4", desc: "Highest accuracy for complex legal analysis" },
                { task: "Quick Lookup", model: "Claude Haiku 4.5", desc: "Fast, cost-effective for simple queries" },
                { task: "Document Drafting", model: "Claude Sonnet 4.6", desc: "Balanced quality and speed for drafting" },
                { task: "OCR / Document AI", model: "Gemini 1.5 Flash", desc: "Best-in-class for scanned document processing" },
                { task: "Privileged Matters", model: "Llama 3.1 (Self-hosted)", desc: "Fully private — data never leaves your infrastructure" },
              ].map(m => (
                <div key={m.task} style={{ padding: "16px 0", borderBottom: "1px solid var(--b0)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{m.task}</div>
                    <div style={{ fontSize: 12.5, color: "var(--t2)" }}>{m.desc}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <Badge type="blue">{m.model}</Badge>
                    <ChevronDown size={14} color="var(--t3)" style={{ cursor: "pointer" }} />
                  </div>
                </div>
              ))}
            </div>
          )}
          {activeSection !== "profile" && activeSection !== "ai-models" && (
            <div style={{ textAlign: "center", padding: 60 }}>
              <Settings size={40} color="var(--b2)" style={{ marginBottom: 16 }} />
              <div style={{ fontFamily: "var(--serif)", fontSize: 20, marginBottom: 8, color: "var(--t2)" }}>{activeSection.replace("-", " ").replace(/\b\w/g, c => c.toUpperCase())}</div>
              <p style={{ color: "var(--t3)", fontSize: 13 }}>Configuration options coming soon</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  APP SHELL
// ═══════════════════════════════════════════════════════════════════════

const PAGE_TITLES = {
  dashboard: { title: "Command Center", subtitle: "AZB & Partners · Jan 12, 2025" },
  matters: { title: "Matter OS", subtitle: "All matters · AI annotations active" },
  research: { title: "Research Engine", subtitle: "3.5M+ Indian judgments · 94% citation accuracy" },
  drafts: { title: "Draft Studio", subtitle: "AI-assisted document drafting" },
  evidence: { title: "Evidence Room", subtitle: "Visual evidence management" },
  compliance: { title: "Compliance Layer", subtitle: "Regulatory monitoring · SEBI · RBI · DPDP · MCA" },
  analytics: { title: "Partner Dashboard", subtitle: "Firm-wide performance analytics" },
  settings: { title: "Settings", subtitle: "Workspace configuration" },
  team: { title: "Team", subtitle: "Manage firm members and roles" },
};

function AppShell({ onLogout }) {
  const [page, setPage] = useState("dashboard");
  const info = PAGE_TITLES[page] || { title: "NyayOS", subtitle: "" };

  const renderPage = () => {
    switch (page) {
      case "dashboard":   return <Dashboard onNav={setPage} />;
      case "matters":     return <MattersScreen />;
      case "research":    return <ResearchScreen />;
      case "drafts":      return <DraftScreen />;
      case "evidence":    return <EvidenceScreen />;
      case "compliance":  return <ComplianceScreen />;
      case "analytics":   return <AnalyticsScreen />;
      case "settings":    return <SettingsScreen />;
      default:
        return (
          <div style={{ padding: 60, textAlign: "center", flex: 1 }}>
            <Scale size={44} color="var(--b2)" style={{ marginBottom: 16 }} />
            <div style={{ fontFamily: "var(--serif)", fontSize: 22, color: "var(--t2)" }}>Coming soon</div>
          </div>
        );
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden", background: "var(--base)" }}>
      <Sidebar active={page} onNav={setPage} onLogout={onLogout} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <TopBar title={info.title} subtitle={info.subtitle} />
        <div style={{ flex: 1, overflowY: page === "drafts" || page === "matters" ? "hidden" : "auto", display: "flex", flexDirection: "column" }}>
          {renderPage()}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
//  ROOT APP
// ═══════════════════════════════════════════════════════════════════════

export default function App() {
  useGlobalStyles();
  const [view, setView] = useState("landing"); // landing | login | app

  return (
    <div style={{ fontFamily: "var(--sans)", color: "var(--t1)", background: "var(--base)", minHeight: "100vh" }}>
      {view === "landing" && <LandingPage onEnter={() => setView("login")} />}
      {view === "login"   && <LoginPage onLogin={() => setView("app")} onBack={() => setView("landing")} />}
      {view === "app"     && <AppShell onLogout={() => setView("landing")} />}
    </div>
  );
}
