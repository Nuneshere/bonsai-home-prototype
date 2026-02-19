"use client";
import { useState, useRef, useCallback } from "react";

// ── P&L chart helpers ────────────────────────────────────────────────────────
const PL = {
  labels:   ["Aug '25","Sep '25","Oct '25","Nov '25","Dec '25","Jan '26","Feb '26"],
  income:   [30, 32, 28, 35, 27, 34, 38],
  expenses: [18, 20, 22, 26, 28, 20, 22],
  net:      [12, 12,  8, 14,  1, 15, 18],
};
const PLY    = (v: number) => 5 + (45 - v) / 60 * 90;
const PLX    = (i: number) => i * (100 / 6);
const ZERO_Y = PLY(0);

function smoothPath(xs: number[], ys: number[]) {
  let d = `M ${xs[0]},${ys[0]}`;
  for (let i = 0; i < xs.length - 1; i++) {
    const mx = (xs[i] + xs[i + 1]) / 2;
    d += ` C ${mx},${ys[i]} ${mx},${ys[i + 1]} ${xs[i + 1]},${ys[i + 1]}`;
  }
  return d;
}

const PL_XS      = PL.labels.map((_, i) => PLX(i));
const GREEN_Y    = PL.income.map(PLY);
const RED_Y      = PL.expenses.map(PLY);
const ORANGE_Y   = PL.net.map(PLY);
const greenPath  = smoothPath(PL_XS, GREEN_Y);
const redPath    = smoothPath(PL_XS, RED_Y);
const orangePath = smoothPath(PL_XS, ORANGE_Y);

// ── V1 time tracked (daily) ──────────────────────────────────────────────────
const BAR_DATES = ["JAN 18","JAN 20","JAN 22","JAN 24","JAN 26","JAN 28","JAN 30","FEB 01","FEB 03","FEB 05","FEB 07","FEB 09","FEB 11","FEB 13","FEB 15","FEB 17"];
const BAR_HOURS  = [0,0,0,0,0,0,0,0,0,0,0,0,5.5,0,4,0];
const BAR_SHOW   = [1,1,1,0,1,0,1,1,1,1,1,1,1,1,1,1];
const N          = BAR_DATES.length;
const BAR_BW     = 100 / (N - 1) * 0.45;
function barX(i: number) { return i / (N - 1) * 100; }
function barToY(h: number) { return 5 + (1 - h / 8) * 90; }

// ── V2 data ──────────────────────────────────────────────────────────────────
const ATTENTION = [
  { color: "#f45757", bg: "#fff5f5", label: "3 invoices overdue by more than 15 days",  count: 3, tag: "Invoices"  },
  { color: "#f0a030", bg: "#fffbf0", label: "2 contracts awaiting signature",             count: 2, tag: "Contracts" },
  { color: "#f0a030", bg: "#fffbf0", label: "1 proposal unanswered for 10 days",          count: 1, tag: "Proposals" },
  { color: "#878787", bg: "#f8f8f8", label: "4 overdue tasks",                            count: 4, tag: "Tasks"     },
];

const WEEKLY = [
  { label: "JAN 18", tracked: 0,   capacity: 40 },
  { label: "JAN 25", tracked: 0,   capacity: 40 },
  { label: "FEB 01", tracked: 2,   capacity: 40 },
  { label: "FEB 08", tracked: 7.5, capacity: 40 },
  { label: "FEB 15", tracked: 4,   capacity: 24 },
];
const W_MAX  = 40;
const W_Y    = (h: number) => 5 + (1 - h / W_MAX) * 88; // y=5 @40h, y=93 @0h
const WX     = (i: number) => 10 + i * 20; // centers: 10,30,50,70,90

const PROJECTS = [
  { name: "Project Alpha",       amount: 18000, color: "#2a9d5f" },
  { name: "Brand Refresh",       amount: 12000, color: "#3b82f6" },
  { name: "Client X Retainer",   amount:  8000, color: "#f59e0b" },
  { name: "Others",              amount:  4000, color: "#94a3b8" },
];
const PROJ_TOTAL = PROJECTS.reduce((s, p) => s + p.amount, 0);
const R = 38, CX = 50, CY = 50, C = 2 * Math.PI * R; // donut geometry

// ── Shared stat cards ────────────────────────────────────────────────────────
function StatCards() {
  return (
    <div className="stat-cards-grid">
      <div className="stat-card">
        <div className="stat-card-header"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="12" height="12" rx="2"/><path d="M5 6h6M5 10h3" strokeLinecap="round"/></svg>Active Projects</div>
        <div className="stat-card-value">8</div>
        <div className="stat-card-trend"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 8l3-3 2 2 3-4" strokeLinecap="round" strokeLinejoin="round"/></svg>+2 this month</div>
      </div>
      <div className="stat-card">
        <div className="stat-card-header"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 8l3-3 2 2 3-4" strokeLinecap="round" strokeLinejoin="round"/><path d="M11 3h3v3" strokeLinecap="round" strokeLinejoin="round"/></svg>Revenue (30d)</div>
        <div className="stat-card-value">$42,000</div>
        <div className="stat-card-trend"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 8l3-3 2 2 3-4" strokeLinecap="round" strokeLinejoin="round"/></svg>+12% vs prior 30d</div>
      </div>
      <div className="stat-card">
        <div className="stat-card-header"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="8" cy="8" r="6"/><circle cx="8" cy="8" r="2"/></svg>Open Deals</div>
        <div className="stat-card-value">12</div>
        <div className="stat-card-trend"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 8l3-3 2 2 3-4" strokeLinecap="round" strokeLinejoin="round"/></svg>+3 this month</div>
      </div>
      <div className="stat-card">
        <div className="stat-card-header"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 2v12M4 6l4-4 4 4" strokeLinecap="round" strokeLinejoin="round"/></svg>Pipeline Value</div>
        <div className="stat-card-value">$124,500</div>
        <div className="stat-card-trend"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 8l3-3 2 2 3-4" strokeLinecap="round" strokeLinejoin="round"/></svg>+18% vs last month</div>
      </div>
    </div>
  );
}

// ── Shared P&L chart ─────────────────────────────────────────────────────────
function PLChart() {
  const [plHover, setPlHover]       = useState<number | null>(null);
  const [currency, setCurrency]     = useState("USD");
  const [period, setPeriod]         = useState("Last 6 Months");
  const [openDrop, setOpenDrop]     = useState<"currency" | "period" | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const handleMove = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current; if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width * 100;
    let closest = 0, minDist = Infinity;
    PL_XS.forEach((x, i) => { const d = Math.abs(x - relX); if (d < minDist) { minDist = d; closest = i; } });
    setPlHover(closest);
  }, []);

  const currencies = ["USD", "EUR", "GBP", "CAD", "AUD"];
  const periods    = ["This Week", "Last 30 Days", "This Month", "Last Month", "Last 90 Days", "Last 3 Months", "Last 6 Months", "Last 12 Months"];

  const Chevron = ({ open }: { open: boolean }) => (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ transition:"transform 0.15s", transform: open ? "rotate(180deg)" : "none" }}>
      <path d="M2 4l4 4 4-4"/>
    </svg>
  );

  return (
    <div className="chart-section" style={{ position:"relative" }}>
      <div className="chart-section-header">
        <div className="chart-section-title">Profit &amp; Loss</div>
        <div style={{ display:"flex", gap:8 }}>
          {/* Currency dropdown */}
          <div className="pl-dropdown-wrap">
            <button className="pl-dropdown-btn" onClick={() => setOpenDrop(openDrop === "currency" ? null : "currency")}>
              {currency} <Chevron open={openDrop === "currency"} />
            </button>
            {openDrop === "currency" && (
              <div className="pl-dropdown-menu">
                {currencies.map(c => (
                  <div key={c} className={`pl-dropdown-item${c === currency ? " selected" : ""}`} onClick={() => { setCurrency(c); setOpenDrop(null); }}>{c}</div>
                ))}
              </div>
            )}
          </div>
          {/* Period dropdown */}
          <div className="pl-dropdown-wrap">
            <button className="pl-dropdown-btn" onClick={() => setOpenDrop(openDrop === "period" ? null : "period")}>
              {period} <Chevron open={openDrop === "period"} />
            </button>
            {openDrop === "period" && (
              <div className="pl-dropdown-menu">
                {periods.map(p => (
                  <div key={p} className={`pl-dropdown-item${p === period ? " selected" : ""}`} onClick={() => { setPeriod(p); setOpenDrop(null); }}>{p}</div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="chart-area">
        <div className="chart-y-labels"><span>$45k</span><span>$30k</span><span>$15k</span><span>$0k</span><span>$-15k</span></div>
        <svg ref={svgRef} style={{ position:"absolute",left:"50px",right:0,top:0,bottom:0,width:"calc(100% - 50px)",height:"100%",cursor:"crosshair",overflow:"visible" }} viewBox="0 0 100 100" preserveAspectRatio="none" onMouseMove={handleMove} onMouseLeave={() => setPlHover(null)}>
          <defs>
            <linearGradient id="gFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2a9d5f" stopOpacity="0.18"/><stop offset="100%" stopColor="#2a9d5f" stopOpacity="0.03"/></linearGradient>
            <linearGradient id="rFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#c94040" stopOpacity="0.14"/><stop offset="100%" stopColor="#c94040" stopOpacity="0.02"/></linearGradient>
            <linearGradient id="oFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#e09020" stopOpacity="0.18"/><stop offset="100%" stopColor="#e09020" stopOpacity="0.03"/></linearGradient>
          </defs>
          {[5,27.5,50,72.5,95].map(y => <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="#e8e8e8" strokeWidth="0.3" strokeDasharray="1.5,1.5" vectorEffect="non-scaling-stroke"/>)}
          {PL_XS.map(x => <line key={x} x1={x} y1="5" x2={x} y2="95" stroke="#e8e8e8" strokeWidth="0.3" strokeDasharray="1.5,1.5" vectorEffect="non-scaling-stroke"/>)}
          <path d={`${greenPath} L 100,${ZERO_Y} L 0,${ZERO_Y} Z`} fill="url(#gFill)"/>
          <path d={`${redPath} L 100,${ZERO_Y} L 0,${ZERO_Y} Z`} fill="url(#rFill)"/>
          <path d={`${orangePath} L 100,${ZERO_Y} L 0,${ZERO_Y} Z`} fill="url(#oFill)"/>
          <path d={greenPath}  fill="none" stroke="#2a9d5f" strokeWidth="0.7" vectorEffect="non-scaling-stroke"/>
          <path d={redPath}    fill="none" stroke="#c94040" strokeWidth="0.7" vectorEffect="non-scaling-stroke"/>
          <path d={orangePath} fill="none" stroke="#e09020" strokeWidth="0.7" vectorEffect="non-scaling-stroke"/>
          {plHover !== null && (<>
            <line x1={PL_XS[plHover]} y1="5" x2={PL_XS[plHover]} y2="95" stroke="#888" strokeWidth="0.5" strokeDasharray="2,1.5" vectorEffect="non-scaling-stroke"/>
            <circle cx={PL_XS[plHover]} cy={GREEN_Y[plHover]}  r="1.5" fill="#fff" stroke="#2a9d5f" strokeWidth="0.6" vectorEffect="non-scaling-stroke"/>
            <circle cx={PL_XS[plHover]} cy={RED_Y[plHover]}    r="1.5" fill="#fff" stroke="#c94040" strokeWidth="0.6" vectorEffect="non-scaling-stroke"/>
            <circle cx={PL_XS[plHover]} cy={ORANGE_Y[plHover]} r="1.5" fill="#fff" stroke="#e09020" strokeWidth="0.6" vectorEffect="non-scaling-stroke"/>
          </>)}
        </svg>
        {plHover !== null && (
          <div className="chart-tooltip" style={{ left:`calc(50px + ${PL_XS[plHover]}%)`, transform: PL_XS[plHover] > 70 ? "translateX(calc(-100% - 10px))" : "translateX(8px)" }}>
            <div className="chart-tooltip-label">{PL.labels[plHover]}</div>
            <div className="chart-tooltip-row"><span className="chart-tooltip-dot green"/>Income <strong>${PL.income[plHover]}k</strong></div>
            <div className="chart-tooltip-row"><span className="chart-tooltip-dot red"/>Expenses <strong>${PL.expenses[plHover]}k</strong></div>
            <div className="chart-tooltip-row"><span className="chart-tooltip-dot orange"/>Net <strong>${PL.net[plHover]}k</strong></div>
          </div>
        )}
      </div>
      <div className="chart-x-labels">{PL.labels.map(l => <span key={l}>{l}</span>)}</div>
      <div className="financial-summary mt20">
        <div><div className="financial-summary-item-label">Outstanding</div><div className="financial-summary-item-value">$13,807.25</div></div>
        <div><div className="financial-summary-item-label">Overdue</div><div className="financial-summary-item-value overdue">$15,276.75</div></div>
        <div><div className="financial-summary-item-label">Paid &amp; Pending</div><div className="financial-summary-item-value success">$42,860.99</div></div>
        <div><div className="financial-summary-item-label">Other Income</div><div className="financial-summary-item-value">$0.00</div></div>
      </div>
    </div>
  );
}

// ── Shared unpaid invoices ────────────────────────────────────────────────────
function UnpaidInvoices() {
  return (
    <div className="unpaid-invoices-section">
      <div className="unpaid-invoices-title">Unpaid Invoices</div>
      <div className="unpaid-stat-grid">
        <div className="stat-card"><div className="stat-card-header">Total Unpaid</div><div className="stat-card-value unpaid-value">5</div></div>
        <div className="stat-card"><div className="stat-card-header">Total Value</div><div className="stat-card-value unpaid-value">$13,807.25</div></div>
        <div className="stat-card"><div className="stat-card-header">Overdue</div><div className="stat-card-value unpaid-value danger">$15,276.75</div></div>
      </div>
    </div>
  );
}

// ── V1 time tracked ───────────────────────────────────────────────────────────
function TimeTrackedV1() {
  const [barHover, setBarHover] = useState<number | null>(null);
  return (
    <div className="chart-section">
      <div className="chart-section-header">
        <div className="chart-section-title">Time Tracked</div>
        <div className="chart-section-controls"><button className="active" style={{ borderRadius:"6px" }}>Last 30 Days</button></div>
      </div>
      <div className="chart-area">
        <div className="chart-y-labels"><span>8h</span><span>6h</span><span>4h</span><span>2h</span><span>0h</span></div>
        <svg style={{ position:"absolute",left:"50px",right:0,top:0,bottom:0,width:"calc(100% - 50px)",height:"100%",overflow:"visible" }} viewBox="0 0 100 100" preserveAspectRatio="none">
          {[5,27.5,50,72.5,95].map(y => <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="#e8e8e8" strokeWidth="0.3" strokeDasharray="1.5,1.5" vectorEffect="non-scaling-stroke"/>)}
          {BAR_HOURS.map((h, i) => {
            if (h === 0) return null;
            const x = barX(i), y = barToY(h), bh = 95 - y, hov = barHover === i;
            return <rect key={i} x={x - BAR_BW/2} y={y} width={BAR_BW} height={bh} fill={hov ? "#1e8a50" : "#2a9d5f"} rx="0.5" style={{ cursor:"pointer", transition:"fill 0.15s" }} onMouseEnter={() => setBarHover(i)} onMouseLeave={() => setBarHover(null)}/>;
          })}
        </svg>
        {barHover !== null && BAR_HOURS[barHover] > 0 && (
          <div className="chart-tooltip" style={{ left:`calc(50px + ${barX(barHover)}%)`, transform: barX(barHover) > 70 ? "translateX(calc(-100% - 10px))" : "translateX(8px)", top:`${(1 - BAR_HOURS[barHover]/8)*100}%` }}>
            <div className="chart-tooltip-label">{BAR_DATES[barHover]}</div>
            <div className="chart-tooltip-row"><span className="chart-tooltip-dot green"/>{BAR_HOURS[barHover]}h tracked</div>
          </div>
        )}
      </div>
      <div className="chart-x-labels bar-x-labels">
        {BAR_DATES.map((d, i) => <span key={i} style={{ visibility: BAR_SHOW[i] ? "visible" : "hidden" }}>{d}</span>)}
      </div>
      <div className="financial-summary mt20">
        <div><div className="financial-summary-item-label">Total Hours</div><div className="financial-summary-item-value">9h 30m</div></div>
        <div><div className="financial-summary-item-label">Billable Hours</div><div className="financial-summary-item-value">9h 30m</div></div>
        <div><div className="financial-summary-item-label">Billable Amount</div><div className="financial-summary-item-value">$1,900.00</div></div>
        <div><div className="financial-summary-item-label">Unbilled Amount</div><div className="financial-summary-item-value" style={{ color:"var(--text-muted,#616161)" }}>$0.00</div></div>
      </div>
    </div>
  );
}

// ── V2 — Needs Your Attention ─────────────────────────────────────────────────
function NeedsAttention() {
  return (
    <div className="attention-widget">
      <div className="attention-header">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#f45757" strokeWidth="1.5"><path d="M8 2L1.5 13h13L8 2z" strokeLinejoin="round"/><path d="M8 6v3.5M8 11v.5" strokeLinecap="round"/></svg>
        Needs Your Attention
      </div>
      <div className="attention-list">
        {ATTENTION.map((item, i) => (
          <a key={i} href="#" className="attention-item" style={{ borderLeftColor: item.color }}>
            <span className="attention-dot" style={{ background: item.color }} />
            <span className="attention-text">{item.label}</span>
            <span className="attention-tag" style={{ color: item.color, background: item.bg }}>{item.tag}</span>
            <svg className="attention-arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 3l4 4-4 4" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </a>
        ))}
      </div>
    </div>
  );
}

// ── V2 — Time Tracked vs Capacity ────────────────────────────────────────────
function TimeTrackedV2() {
  const [wHover, setWHover]         = useState<number | null>(null);
  const [wPeriod, setWPeriod]       = useState("Last 5 Weeks");
  const [wDropOpen, setWDropOpen]   = useState(false);
  const wPeriods = ["This Week", "Last 2 Weeks", "Last 4 Weeks", "Last 5 Weeks", "Last 8 Weeks", "Last 3 Months"];

  const Chevron = ({ open }: { open: boolean }) => (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ transition:"transform 0.15s", transform: open ? "rotate(180deg)" : "none" }}>
      <path d="M2 4l4 4 4-4"/>
    </svg>
  );

  return (
    <div className="chart-section" style={{ flex: "1 1 0", minWidth: 0, position:"relative" }}>
      <div className="chart-section-header">
        <div className="chart-section-title">Time Tracked vs Capacity</div>
        <div className="pl-dropdown-wrap">
          <button className="pl-dropdown-btn" onClick={() => setWDropOpen(o => !o)}>
            {wPeriod} <Chevron open={wDropOpen} />
          </button>
          {wDropOpen && (
            <div className="pl-dropdown-menu">
              {wPeriods.map(p => (
                <div key={p} className={`pl-dropdown-item${p === wPeriod ? " selected" : ""}`} onClick={() => { setWPeriod(p); setWDropOpen(false); }}>{p}</div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Legend */}
      <div style={{ display:"flex", gap:16, marginBottom:12, fontSize:12, color:"var(--text-muted,#616161)" }}>
        <span style={{ display:"flex", alignItems:"center", gap:6 }}><span style={{ width:10, height:10, borderRadius:2, background:"#2a9d5f", display:"inline-block" }}/> Tracked</span>
        <span style={{ display:"flex", alignItems:"center", gap:6 }}><span style={{ width:10, height:10, borderRadius:2, background:"#e4e4e4", display:"inline-block" }}/> Capacity</span>
      </div>

      <div style={{ position:"relative", height:200 }}>
        {/* Y labels */}
        <div className="chart-y-labels" style={{ height:"100%" }}>
          <span>40h</span><span>30h</span><span>20h</span><span>10h</span><span>0h</span>
        </div>

        <svg style={{ position:"absolute", left:"50px", right:0, top:0, bottom:0, width:"calc(100% - 50px)", height:"100%", overflow:"visible" }} viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Grid lines */}
          {[5, 27.5, 50, 72.5, 93].map(y => <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="#e8e8e8" strokeWidth="0.3" strokeDasharray="1.5,1.5" vectorEffect="non-scaling-stroke"/>)}

          {WEEKLY.map((w, i) => {
            const cx    = WX(i);
            const bw    = 5.5;
            const gap   = 1.5;
            const capY  = W_Y(w.capacity);
            const capH  = 93 - capY;
            const trkY  = W_Y(w.tracked);
            const trkH  = 93 - trkY;
            const hov   = wHover === i;
            return (
              <g key={i} onMouseEnter={() => setWHover(i)} onMouseLeave={() => setWHover(null)} style={{ cursor:"pointer" }}>
                {/* Capacity bar */}
                <rect x={cx - bw - gap/2} y={capY} width={bw} height={capH} fill={hov ? "#d0d0d0" : "#e8e8e8"} rx="0.8"/>
                {/* Tracked bar */}
                {w.tracked > 0 && <rect x={cx + gap/2} y={trkY} width={bw} height={trkH} fill={hov ? "#1e8a50" : "#2a9d5f"} rx="0.8"/>}
              </g>
            );
          })}
        </svg>

        {/* Hover tooltip */}
        {wHover !== null && (() => {
          const w   = WEEKLY[wHover];
          const pct = w.capacity > 0 ? Math.round(w.tracked / w.capacity * 100) : 0;
          const lft = WX(wHover);
          return (
            <div className="chart-tooltip" style={{ left:`calc(50px + ${lft}%)`, transform: lft > 60 ? "translateX(calc(-100% - 10px))" : "translateX(8px)", top:"10px" }}>
              <div className="chart-tooltip-label">{w.label}</div>
              <div className="chart-tooltip-row"><span className="chart-tooltip-dot green"/>Tracked: <strong>{w.tracked}h</strong></div>
              <div className="chart-tooltip-row"><span style={{ width:8, height:8, borderRadius:"50%", background:"#d0d0d0", flexShrink:0 }}/>Capacity: <strong>{w.capacity}h</strong></div>
              <div className="chart-tooltip-row" style={{ borderTop:"1px solid #f0f0f0", paddingTop:4, marginTop:2 }}>Utilization: <strong>{pct}%</strong></div>
            </div>
          );
        })()}
      </div>

      {/* X labels + % utilization */}
      <div className="weekly-x-labels">
        {WEEKLY.map((w, i) => (
          <div key={i} className="weekly-x-item">
            <div className="weekly-x-date">{w.label}</div>
            <div className="weekly-x-pct" style={{ color: w.capacity > 0 && w.tracked/w.capacity > 0.5 ? "#2a9d5f" : "var(--text-muted,#878787)" }}>
              {w.capacity > 0 ? Math.round(w.tracked / w.capacity * 100) : 0}%
            </div>
          </div>
        ))}
      </div>

      <div className="financial-summary mt20">
        <div><div className="financial-summary-item-label">Total Hours</div><div className="financial-summary-item-value">9h 30m</div></div>
        <div><div className="financial-summary-item-label">Capacity</div><div className="financial-summary-item-value">184h</div></div>
        <div><div className="financial-summary-item-label">Utilization</div><div className="financial-summary-item-value" style={{ color:"#2a9d5f" }}>5%</div></div>
        <div><div className="financial-summary-item-label">Billable Amount</div><div className="financial-summary-item-value">$1,900.00</div></div>
      </div>
    </div>
  );
}

// ── V2 — Project Revenue Donut ────────────────────────────────────────────────
function ProjectRevenue() {
  const [hov, setHov] = useState<number | null>(null);
  let cumDash = 0;
  const segments = PROJECTS.map((p, i) => {
    const dash   = (p.amount / PROJ_TOTAL) * C;
    const offset = C * 0.25 - cumDash; // start from 12 o'clock
    cumDash += dash;
    return { ...p, dash, offset, pct: Math.round(p.amount / PROJ_TOTAL * 100) };
  });

  const active = hov !== null ? segments[hov] : null;

  return (
    <div className="chart-section" style={{ flex: "0 0 320px", minWidth: 280 }}>
      <div className="chart-section-header">
        <div className="chart-section-title">Revenue by Project</div>
        <a href="#" className="view-report-btn">View report →</a>
      </div>

      <div className="donut-layout">
        {/* Donut */}
        <div style={{ position:"relative", width:"100%", height:240 }}>
          <svg width="100%" height="240" viewBox="0 0 100 100">
            {segments.map((seg, i) => (
              <circle
                key={i}
                cx={CX} cy={CY} r={R}
                fill="none"
                stroke={seg.color}
                strokeWidth={hov === i ? 14 : 10}
                strokeDasharray={`${seg.dash} ${C - seg.dash}`}
                strokeDashoffset={seg.offset}
                style={{ cursor:"pointer", transition:"stroke-width 0.15s" }}
                onMouseEnter={() => setHov(i)}
                onMouseLeave={() => setHov(null)}
              />
            ))}
            {/* Center label */}
            <text x="50" y="47" textAnchor="middle" fontSize="7" fill="var(--text-muted,#878787)" fontFamily="inherit">Revenue</text>
            <text x="50" y="57" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--text-default,#121212)" fontFamily="inherit">
              {active ? `$${(active.amount/1000).toFixed(0)}k` : `$${(PROJ_TOTAL/1000).toFixed(0)}k`}
            </text>
            <text x="50" y="65" textAnchor="middle" fontSize="6.5" fill="var(--text-muted,#878787)" fontFamily="inherit">
              {active ? `${active.pct}%` : "total"}
            </text>
          </svg>
        </div>

      </div>

      <div style={{ borderTop:"1px solid var(--border-content,#ececec)", marginTop:16, paddingTop:16 }}>
        {segments.map((seg, i) => (
          <div key={i} className="donut-bar-row">
            <div className="donut-bar-label">
              {seg.name}
              <span className="donut-legend-pct"> ({seg.pct}%)</span>
            </div>
            <div className="donut-bar-track">
              <div className="donut-bar-fill" style={{ width:`${seg.pct}%`, background: seg.color }}/>
            </div>
            <div className="donut-bar-value">${(seg.amount/1000).toFixed(0)}k</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function PulseTab() {
  const [version, setVersion] = useState<1 | 2>(2);

  return (
    <div className="wrapper-full-width pa20 pl0" style={{ paddingBottom: 80 }}>

      <StatCards />
      {version === 2 && <NeedsAttention />}
      <PLChart />
      <UnpaidInvoices />
      {version === 1
        ? <TimeTrackedV1 />
        : <div className="v2-bottom-row"><TimeTrackedV2 /><ProjectRevenue /></div>
      }

      {/* ── Version switcher (fixed bottom-right) ──────────────────────────── */}
      <div className="version-switcher">
        <span className="version-switcher-label">View</span>
        <button className={version === 1 ? "active" : ""} onClick={() => setVersion(1)}>V1</button>
        <button className={version === 2 ? "active" : ""} onClick={() => setVersion(2)}>V2</button>
      </div>

    </div>
  );
}
