"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import {
  FiUsers,
  FiCheckCircle,
  FiBriefcase,
  FiCrosshair,
  FiSearch,
  FiXCircle,
  FiLayers,
  FiCalendar,
  FiAward,
  FiStar,
  FiGitBranch,
  FiHash,
  FiFeather,
  FiShield,
  FiShare2,
  FiZoomIn,
  FiZoomOut,
} from "react-icons/fi";
import "./team.css";

/* ─────────────────────────────────────
   DUMMY DATA
───────────────────────────────────── */
const DUMMY_MEMBERS = [
  {
    id: 2031, name: "Rahul Verma",   initials: "RV",
    color: "#1565c0", phone: "98101XXXXX", email: "rahul@mail.com",
    status: "active",   level: 1, joined: "10 Jan 2024",
    investment: 25000, business: 68000, direct: 4, levelTag: "gold",
  },
  {
    id: 2087, name: "Sneha Patel",   initials: "SP",
    color: "#7c6aff", phone: "99202XXXXX", email: "sneha@mail.com",
    status: "active",   level: 1, joined: "18 Jan 2024",
    investment: 15000, business: 42000, direct: 3, levelTag: "silver",
  },
  {
    id: 2104, name: "Arjun Nair",    initials: "AN",
    color: "#00897b", phone: "97303XXXXX", email: "arjun@mail.com",
    status: "inactive", level: 2, joined: "02 Feb 2024",
    investment: 10000, business: 18000, direct: 1, levelTag: "bronze",
  },
  {
    id: 2156, name: "Meera Joshi",   initials: "MJ",
    color: "#e91e63", phone: "96404XXXXX", email: "meera@mail.com",
    status: "active",   level: 2, joined: "14 Feb 2024",
    investment: 20000, business: 55000, direct: 5, levelTag: "gold",
  },
  {
    id: 2198, name: "Karan Khanna",  initials: "KK",
    color: "#f57c00", phone: "95505XXXXX", email: "karan@mail.com",
    status: "active",   level: 1, joined: "25 Feb 2024",
    investment: 30000, business: 80000, direct: 6, levelTag: "gold",
  },
  {
    id: 2241, name: "Divya Singh",   initials: "DS",
    color: "#00acc1", phone: "94606XXXXX", email: "divya@mail.com",
    status: "inactive", level: 3, joined: "05 Mar 2024",
    investment: 5000,  business: 9000,  direct: 0, levelTag: "new",
  },
  {
    id: 2279, name: "Rohit Mishra",  initials: "RM",
    color: "#43a047", phone: "93707XXXXX", email: "rohit@mail.com",
    status: "active",   level: 3, joined: "18 Mar 2024",
    investment: 12000, business: 28000, direct: 2, levelTag: "silver",
  },
  {
    id: 2312, name: "Pooja Dubey",   initials: "PD",
    color: "#8d1cff", phone: "92808XXXXX", email: "pooja@mail.com",
    status: "active",   level: 2, joined: "01 Apr 2024",
    investment: 18000, business: 47000, direct: 4, levelTag: "silver",
  },
  {
    id: 2355, name: "Anil Tiwari",   initials: "AT",
    color: "#c62828", phone: "91909XXXXX", email: "anil@mail.com",
    status: "inactive", level: 4, joined: "12 Apr 2024",
    investment: 8000,  business: 13000, direct: 1, levelTag: "bronze",
  },
];

const LEVEL_TREE = [
  { level: 1, label: "Level 1 — Direct", members: 5,  income: 6800, max: 10, color: "1" },
  { level: 2, label: "Level 2",          members: 12, income: 3200, max: 20, color: "2" },
  { level: 3, label: "Level 3",          members: 8,  income: 1800, max: 20, color: "3" },
  { level: 4, label: "Level 4",          members: 4,  income: 900,  max: 20, color: "4" },
  { level: 5, label: "Level 5",          members: 2,  income: 400,  max: 20, color: "5" },
];

const LEVEL_COLORS = {
  1: { bg: "rgba(21,101,192,0.22)",  border: "rgba(0,212,255,0.35)",   text: "#00d4ff" },
  2: { bg: "rgba(94,53,177,0.22)",   border: "rgba(179,157,219,0.35)", text: "#b39ddb" },
  3: { bg: "rgba(0,178,72,0.18)",    border: "rgba(0,230,118,0.32)",   text: "#00e676" },
  4: { bg: "rgba(230,81,0,0.18)",    border: "rgba(255,167,38,0.32)",  text: "#ffa726" },
  5: { bg: "rgba(173,20,87,0.18)",   border: "rgba(244,143,177,0.32)", text: "#f48fb1" },
};

const LEVEL_TAG_MAP = {
  gold:   { Icon: FiAward,   label: "Gold"   },
  silver: { Icon: FiStar,    label: "Silver" },
  bronze: { Icon: FiShield,  label: "Bronze" },
  new:    { Icon: FiFeather, label: "New"    },
};

const STATUS_FILTERS = [
  { key: "all",      Icon: FiUsers,        label: "All"      },
  { key: "active",   Icon: FiCheckCircle,  label: "Active"   },
  { key: "inactive", Icon: FiXCircle,      label: "Inactive" },
];

const fmt = (val) => {
  const n = parseFloat(val);
  if (isNaN(n)) return "₹0";
  return "₹" + n.toLocaleString("en-IN");
};

/* ─────────────────────────────────────
   NETWORK TREE DATA & CONFIG
───────────────────────────────────── */

// Tree structure matching the image: Y → A,B → C,E / D,F → G,L,H,M / I,J,N,K
const TREE_NODES = {
  Y: { id: "Y", label: "Y", name: "You",      level: 0, color: "#00d4ff",   fill: "#0d2044",  stroke: "#00d4ff",  r: 28, status: "active" },
  A: { id: "A", label: "A", name: "Rahul V.", level: 1, color: "#1565c0",   fill: "#0d1f3c",  stroke: "#1976d2",  r: 22, status: "active" },
  B: { id: "B", label: "B", name: "Sneha P.", level: 1, color: "#7c6aff",   fill: "#130e2e",  stroke: "#7c6aff",  r: 22, status: "active" },
  C: { id: "C", label: "C", name: "Arjun N.", level: 2, color: "#b39ddb",   fill: "#1a1035",  stroke: "#7c6aff",  r: 18, status: "inactive" },
  E: { id: "E", label: "E", name: "Meera J.", level: 2, color: "#00d4ff",   fill: "#0a2540",  stroke: "#1565c0",  r: 18, status: "active" },
  D: { id: "D", label: "D", name: "Karan K.", level: 2, color: "#ffa726",   fill: "#2a1600",  stroke: "#f57c00",  r: 18, status: "active" },
  F: { id: "F", label: "F", name: "Pooja D.", level: 2, color: "#f48fb1",   fill: "#2a0a1a",  stroke: "#e91e63",  r: 18, status: "active" },
  G: { id: "G", label: "G", name: "Member",  level: 3, color: "#00e676",   fill: "#001a0d",  stroke: "#00b248",  r: 15, status: "active" },
  L: { id: "L", label: "L", name: "Member",  level: 3, color: "#00e676",   fill: "#001a0d",  stroke: "#00b248",  r: 15, status: "inactive" },
  H: { id: "H", label: "H", name: "Member",  level: 3, color: "#00e676",   fill: "#001a0d",  stroke: "#00b248",  r: 15, status: "active" },
  M: { id: "M", label: "M", name: "Member",  level: 3, color: "#00e676",   fill: "#001a0d",  stroke: "#00b248",  r: 15, status: "active" },
  I: { id: "I", label: "I", name: "Member",  level: 3, color: "#00e676",   fill: "#001a0d",  stroke: "#00b248",  r: 15, status: "active" },
  J: { id: "J", label: "J", name: "Member",  level: 3, color: "#00e676",   fill: "#001a0d",  stroke: "#00b248",  r: 15, status: "inactive" },
  N: { id: "N", label: "N", name: "Member",  level: 3, color: "#00e676",   fill: "#001a0d",  stroke: "#00b248",  r: 15, status: "active" },
  K: { id: "K", label: "K", name: "Member",  level: 3, color: "#00e676",   fill: "#001a0d",  stroke: "#00b248",  r: 15, status: "active" },
};

const TREE_EDGES = [
  ["Y","A"],["Y","B"],
  ["A","C"],["A","E"],
  ["B","D"],["B","F"],
  ["C","G"],["C","L"],
  ["E","H"],["E","M"],
  ["D","I"],["D","J"],
  ["F","N"],["F","K"],
];

/* Responsive SVG layout positions — 4 levels, centred at 340 */
const getPositions = (w = 680) => {
  const cx = w / 2;
  return {
    Y: { x: cx,        y: 58  },
    A: { x: cx - 170,  y: 168 },
    B: { x: cx + 170,  y: 168 },
    C: { x: cx - 255,  y: 278 },
    E: { x: cx - 90,   y: 278 },
    D: { x: cx + 90,   y: 278 },
    F: { x: cx + 255,  y: 278 },
    G: { x: cx - 298,  y: 390 },
    L: { x: cx - 212,  y: 390 },
    H: { x: cx - 130,  y: 390 },
    M: { x: cx - 50,   y: 390 },
    I: { x: cx + 50,   y: 390 },
    J: { x: cx + 130,  y: 390 },
    N: { x: cx + 212,  y: 390 },
    K: { x: cx + 298,  y: 390 },
  };
};

const LINE_COLORS = {
  0: "rgba(0,212,255,0.55)",
  1: "rgba(124,106,255,0.45)",
  2: "rgba(0,230,118,0.38)",
};

/* ─────────────────────────────────────
   NETWORK TREE COMPONENT
───────────────────────────────────── */
function NetworkTree() {
  const [hovered, setHovered]   = useState(null);
  const [selected, setSelected] = useState(null);
  const svgRef = useRef(null);
  const pos    = getPositions(680);

  const activeNode = selected || hovered;

  return (
    <div className="team__network-section">
      {/* Header */}
      <div className="team__section-head" style={{ position: "relative", zIndex: 1 }}>
        <div className="team__section-title">
          <FiShare2 size={16} /> Network Tree
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["YOU","L1","L2","L3"].map((lbl, i) => (
            <span key={lbl} className={`tree-level-pill tree-level-pill--${lbl.toLowerCase()}`}>
              {lbl}
            </span>
          ))}
        </div>
      </div>

      {/* Tooltip */}
      {activeNode && (
        <div style={{
          position: "absolute",
          top: 16, right: 16,
          background: "rgba(10,20,40,0.92)",
          border: `1px solid ${TREE_NODES[activeNode].stroke}`,
          borderRadius: 14,
          padding: "12px 16px",
          zIndex: 10,
          minWidth: 160,
          backdropFilter: "blur(12px)",
          boxShadow: `0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px ${TREE_NODES[activeNode].stroke}22`,
        }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 10, marginBottom: 8
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: "50%",
              background: TREE_NODES[activeNode].fill,
              border: `2px solid ${TREE_NODES[activeNode].stroke}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 13,
              color: TREE_NODES[activeNode].color,
            }}>
              {TREE_NODES[activeNode].label}
            </div>
            <div>
              <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 13, color: "#fff" }}>
                {TREE_NODES[activeNode].name}
              </div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                Level {TREE_NODES[activeNode].level === 0 ? "Root" : TREE_NODES[activeNode].level}
              </div>
            </div>
          </div>
          <div style={{
            display: "flex", alignItems: "center", gap: 5,
            fontSize: 11, fontWeight: 600,
            color: TREE_NODES[activeNode].status === "active" ? "#00e676" : "#ff5252",
          }}>
            <span style={{
              width: 5, height: 5, borderRadius: "50%",
              background: "currentColor", display: "inline-block",
            }} />
            {TREE_NODES[activeNode].status === "active" ? "Active" : "Inactive"}
          </div>
        </div>
      )}

      {/* SVG Tree */}
      <svg
        ref={svgRef}
        className="team__network-svg"
        viewBox="0 0 680 440"
        style={{ display: "block", position: "relative", zIndex: 1 }}
      >
        <defs>
          <marker id="nt-arrow" viewBox="0 0 10 10" refX="8" refY="5"
            markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M2 1.5L7 5L2 8.5" fill="none" stroke="currentColor"
              strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </marker>
          {/* Glow filters per color */}
          <filter id="glow-you" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="glow-node" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <radialGradient id="bg-glow" cx="50%" cy="30%" r="50%">
            <stop offset="0%" stopColor="rgba(0,212,255,0.06)"/>
            <stop offset="100%" stopColor="rgba(0,0,0,0)"/>
          </radialGradient>
        </defs>

        {/* Background radial glow */}
        <rect x="0" y="0" width="680" height="440" fill="url(#bg-glow)"/>

        {/* Level row bands */}
        {[
          { y: 34, h: 48, color: "rgba(0,212,255,0.04)", label: "YOU", lx: 20 },
          { y: 146, h: 44, color: "rgba(21,101,192,0.04)", label: "L1", lx: 20 },
          { y: 256, h: 44, color: "rgba(124,106,255,0.04)", label: "L2", lx: 20 },
          { y: 370, h: 40, color: "rgba(0,230,118,0.04)", label: "L3", lx: 20 },
        ].map((row) => (
          <g key={row.label}>
            <rect x="8" y={row.y} width="664" height={row.h}
              rx="10" fill={row.color} stroke="none"/>
            <text x={row.lx} y={row.y + row.h / 2 + 1}
              fill="rgba(255,255,255,0.18)" fontSize="9" fontWeight="700"
              letterSpacing="0.1em" dominantBaseline="central"
              fontFamily="'DM Sans',sans-serif">
              {row.label}
            </text>
          </g>
        ))}

        {/* ── EDGES ── */}
        {TREE_EDGES.map(([from, to]) => {
          const f = pos[from];
          const t = pos[to];
          const fn = TREE_NODES[from];
          const tn = TREE_NODES[to];
          // mid-point for curved path
          const mx = (f.x + t.x) / 2;
          const my = (f.y + t.y) / 2 - 10;
          const isHighlighted = hovered === from || hovered === to || selected === from || selected === to;
          const lineColor = LINE_COLORS[fn.level] || "rgba(255,255,255,0.2)";
          return (
            <path
              key={`${from}-${to}`}
              d={`M${f.x} ${f.y + fn.r} Q${mx} ${my} ${t.x} ${t.y - tn.r}`}
              fill="none"
              stroke={isHighlighted ? tn.stroke : lineColor}
              strokeWidth={isHighlighted ? 2 : 1.4}
              strokeDasharray={isHighlighted ? "none" : "5 4"}
              opacity={isHighlighted ? 1 : 0.6}
              style={{ transition: "all 0.25s" }}
            />
          );
        })}

        {/* ── NODES ── */}
        {Object.values(TREE_NODES).map((node) => {
          const p   = pos[node.id];
          const isH = hovered === node.id || selected === node.id;
          const isRoot = node.id === "Y";
          return (
            <g
              key={node.id}
              className="tree-node"
              transform={`translate(${p.x},${p.y})`}
              onMouseEnter={() => setHovered(node.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => setSelected(selected === node.id ? null : node.id)}
              style={{ cursor: "pointer" }}
            >
              {/* Pulse ring */}
              {(isH || isRoot) && (
                <circle
                  r={node.r + 7}
                  fill="none"
                  stroke={node.stroke}
                  strokeWidth={1}
                  opacity={isH ? 0.5 : 0.25}
                  style={{
                    animation: "ringPulse 2.5s ease-in-out infinite",
                  }}
                />
              )}

              {/* Second outer ring for root */}
              {isRoot && (
                <circle r={node.r + 14} fill="none"
                  stroke={node.stroke} strokeWidth={0.5} opacity={0.15}/>
              )}

              {/* Main circle */}
              <circle
                r={node.r}
                fill={node.fill}
                stroke={node.stroke}
                strokeWidth={isH ? 2.5 : 1.5}
                filter={isH || isRoot ? "url(#glow-node)" : undefined}
                style={{ transition: "all 0.22s" }}
              />

              {/* Status dot (top-right) */}
              {node.level > 0 && (
                <circle
                  cx={node.r * 0.7}
                  cy={-node.r * 0.7}
                  r={4}
                  fill={node.status === "active" ? "#00e676" : "#ff5252"}
                  stroke={node.fill}
                  strokeWidth={1.5}
                />
              )}

              {/* Label (initials / letter) */}
              <text
                className="tree-node__label"
                fontSize={isRoot ? 14 : node.r > 18 ? 12 : 10}
                fontWeight="800"
                fill={node.color}
                textAnchor="middle"
                dominantBaseline="central"
                fontFamily="'Syne',sans-serif"
                dy={node.level < 3 ? -3 : 0}
              >
                {node.label}
              </text>

              {/* Name below (only for L0, L1, L2) */}
              {node.level < 3 && (
                <text
                  className="tree-node__name"
                  fontSize={9}
                  fontWeight="600"
                  fill="rgba(255,255,255,0.5)"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontFamily="'DM Sans',sans-serif"
                  dy={node.r * 0.55}
                >
                  {node.name}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="team__network-legend">
        <div className="team__network-legend-item">
          <div className="team__network-legend-dot" style={{ background: "#00d4ff", boxShadow: "0 0 6px #00d4ff" }}/>
          Root (You)
        </div>
        <div className="team__network-legend-item">
          <div className="team__network-legend-dot" style={{ background: "#1976d2" }}/>
          Level 1 Direct
        </div>
        <div className="team__network-legend-item">
          <div className="team__network-legend-dot" style={{ background: "#7c6aff" }}/>
          Level 2
        </div>
        <div className="team__network-legend-item">
          <div className="team__network-legend-dot" style={{ background: "#00e676" }}/>
          Level 3
        </div>
        <div className="team__network-legend-item" style={{ marginLeft: "auto" }}>
          <div className="team__network-legend-dot" style={{ background: "#00e676" }}/>
          Active
        </div>
        <div className="team__network-legend-item">
          <div className="team__network-legend-dot" style={{ background: "#ff5252" }}/>
          Inactive
        </div>
        <span style={{ fontSize: 10, color: "rgba(255,255,255,0.3)" }}>
          Click / hover a node to inspect
        </span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────── */
export default function TeamPage() {
  const [search,      setSearch]  = useState("");
  const [filter,      setFilter]  = useState("all");
  const [levelFilter, setLevel]   = useState("all");

  const members = useMemo(() => {
    return DUMMY_MEMBERS.filter((m) => {
      const matchSearch =
        m.name.toLowerCase().includes(search.toLowerCase()) ||
        String(m.id).includes(search);
      const matchStatus =
        filter === "all" ? true : m.status === filter;
      const matchLevel =
        levelFilter === "all" ? true : m.level === Number(levelFilter);
      return matchSearch && matchStatus && matchLevel;
    });
  }, [search, filter, levelFilter]);

  const totalActive   = DUMMY_MEMBERS.filter((m) => m.status === "active").length;
  const totalBusiness = DUMMY_MEMBERS.reduce((s, m) => s + m.business, 0);
  const totalDirect   = DUMMY_MEMBERS.filter((m) => m.level === 1).length;

  return (
    <div className="team">

      {/* ── Banner ── */}
      <div className="team__banner">
        <div className="team__banner-orb" />
        <div className="team__banner-left">
          <div className="team__banner-label">Network Overview</div>
          <div className="team__banner-title">
            Your <span>Team</span>
          </div>
          <div className="team__banner-tags">
            <span className="team__banner-tag team__banner-tag--glass">
              <FiHash size={12} style={{ marginRight: 4 }} /> ID #1042
            </span>
            <span className="team__banner-tag team__banner-tag--cyan">
              <FiUsers size={12} style={{ marginRight: 4 }} /> {DUMMY_MEMBERS.length} Members
            </span>
            <span className="team__banner-tag team__banner-tag--green">
              <FiCheckCircle size={12} style={{ marginRight: 4 }} /> {totalActive} Active
            </span>
          </div>
        </div>
        <div className="team__banner-right">
          <div className="team__banner-stat">
            <div className="team__banner-stat-val">{DUMMY_MEMBERS.length}</div>
            <div className="team__banner-stat-lbl">Total Team</div>
          </div>
          <div className="team__banner-stat">
            <div className="team__banner-stat-val">{totalDirect}</div>
            <div className="team__banner-stat-lbl">Direct</div>
          </div>
          <div className="team__banner-stat">
            <div className="team__banner-stat-val">{totalActive}</div>
            <div className="team__banner-stat-lbl">Active</div>
          </div>
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="team__stats">
        <div className="team__stat-card team__stat-card--cyan">
          <div className="team__stat-top">
            <div className="team__stat-icon team__stat-icon--cyan">
              <FiUsers size={18} />
            </div>
            <span className="team__stat-badge team__stat-badge--up">+3</span>
          </div>
          <div className="team__stat-val">{DUMMY_MEMBERS.length}</div>
          <div className="team__stat-lbl">Total Members</div>
        </div>

        <div className="team__stat-card team__stat-card--green">
          <div className="team__stat-top">
            <div className="team__stat-icon team__stat-icon--green">
              <FiCheckCircle size={18} />
            </div>
            <span className="team__stat-badge team__stat-badge--up">
              {Math.round((totalActive / DUMMY_MEMBERS.length) * 100)}%
            </span>
          </div>
          <div className="team__stat-val">{totalActive}</div>
          <div className="team__stat-lbl">Active Members</div>
        </div>

        <div className="team__stat-card team__stat-card--purple">
          <div className="team__stat-top">
            <div className="team__stat-icon team__stat-icon--purple">
              <FiBriefcase size={18} />
            </div>
            <span className="team__stat-badge team__stat-badge--up">+18%</span>
          </div>
          <div className="team__stat-val">{fmt(totalBusiness)}</div>
          <div className="team__stat-lbl">Team Business</div>
        </div>

        <div className="team__stat-card team__stat-card--amber">
          <div className="team__stat-top">
            <div className="team__stat-icon team__stat-icon--amber">
              <FiCrosshair size={18} />
            </div>
            <span className="team__stat-badge team__stat-badge--up">5 Levels</span>
          </div>
          <div className="team__stat-val">{totalDirect}</div>
          <div className="team__stat-lbl">Direct Referrals</div>
        </div>
      </div>

      {/* ── Controls ── */}
      <div className="team__controls">
        <div className="team__search-wrap">
          <span className="team__search-icon">
            <FiSearch size={15} />
          </span>
          <input
            className="team__search"
            placeholder="Search by name or ID…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="team__filter-group">
          {STATUS_FILTERS.map(({ key, Icon, label }) => (
            <button
              key={key}
              className={`team__filter-btn${filter === key ? " team__filter-btn--active" : ""}`}
              onClick={() => setFilter(key)}
            >
              <Icon size={13} style={{ marginRight: 5 }} />
              {label}
            </button>
          ))}
          <button
            className={`team__filter-btn${levelFilter !== "all" ? " team__filter-btn--active" : ""}`}
            onClick={() =>
              setLevel(
                levelFilter === "all" ? "1" :
                levelFilter === "1"   ? "2" :
                levelFilter === "2"   ? "3" : "all"
              )
            }
          >
            <FiLayers size={13} style={{ marginRight: 5 }} />
            {levelFilter === "all" ? "All Levels" : `Level ${levelFilter}`}
          </button>
        </div>
      </div>

      {/* ── Member Cards Grid ── */}
      {members.length === 0 ? (
        <div className="team__empty">
          <div className="team__empty-icon">
            <FiSearch size={36} />
          </div>
          <div className="team__empty-title">No members found</div>
          <div className="team__empty-sub">Try changing the search or filter</div>
        </div>
      ) : (
        <div className="team__grid">
          {members.map((m) => {
            const { Icon: TagIcon, label: tagLabel } = LEVEL_TAG_MAP[m.levelTag] || LEVEL_TAG_MAP.new;
            return (
              <div
                className="team__member-card"
                key={m.id}
                style={{ "--member-color": m.color }}
              >
                <div className="team__member-top">
                  <div
                    className="team__member-avatar"
                    style={{ background: m.color }}
                  >
                    {m.initials}
                  </div>
                  <span className={`team__member-status team__member-status--${m.status}`}>
                    <span className="team__member-status-dot" />
                    {m.status === "active" ? "Active" : "Inactive"}
                  </span>
                </div>

                <div className="team__member-name">{m.name}</div>
                <div className="team__member-handle">
                  <span>@{m.name.toLowerCase().replace(/\s+/g, "")}</span>
                  <span className="team__member-id-badge">ID #{m.id}</span>
                </div>

                <div className="team__member-divider" />

                <div className="team__member-stats">
                  <div className="team__member-stat">
                    <div className="team__member-stat-val">{fmt(m.investment)}</div>
                    <div className="team__member-stat-lbl">Investment</div>
                  </div>
                  <div className="team__member-stat">
                    <div className="team__member-stat-val">{fmt(m.business)}</div>
                    <div className="team__member-stat-lbl">Business</div>
                  </div>
                  <div className="team__member-stat">
                    <div className="team__member-stat-val">{m.direct}</div>
                    <div className="team__member-stat-lbl">Directs</div>
                  </div>
                  <div className="team__member-stat">
                    <div className="team__member-stat-val">L{m.level}</div>
                    <div className="team__member-stat-lbl">Level</div>
                  </div>
                </div>

                <div className="team__member-footer">
                  <div className="team__member-joined">
                    <FiCalendar size={12} style={{ marginRight: 5 }} />
                    {m.joined}
                  </div>
                  <span className={`team__member-level team__member-level--${m.levelTag}`}>
                    <TagIcon size={12} style={{ marginRight: 4 }} />
                    {tagLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── Network Visual Tree ── */}
      <NetworkTree />

      {/* ── Level Income Tree ── */}
      <div className="team__tree-section">
        <div className="team__section-head">
          <div className="team__section-title">
            <FiGitBranch size={16} /> Level Income Tree
          </div>
        </div>
        <div className="team__level-rows">
          {LEVEL_TREE.map((row) => {
            const c = LEVEL_COLORS[row.level];
            const pct = Math.round((row.members / row.max) * 100);
            return (
              <div className="team__level-row" key={row.level}>
                <div
                  className="team__level-num"
                  style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.text }}
                >
                  {row.level}
                </div>
                <div className="team__level-info">
                  <div className="team__level-label">{row.label}</div>
                  <div className="team__level-sub">{row.members} members</div>
                </div>
                <div className="team__level-bar-wrap">
                  <div className="team__level-bar-bg">
                    <div
                      className={`team__level-bar-fill team__level-bar-fill--${row.color}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
                <div className="team__level-count" style={{ color: c.text }}>
                  {row.members}
                </div>
                <div className="team__level-income">{fmt(row.income)}</div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}