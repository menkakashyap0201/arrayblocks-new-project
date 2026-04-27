"use client";

import { useRouter } from "next/navigation";
import {
  FiTrendingUp,
  FiDollarSign,
  FiBriefcase,
  FiUsers,
  FiZap,
  FiBarChart2,
  FiHash,
  FiCheckCircle,
  FiRefreshCw,
  FiAward,
  FiCreditCard,
  FiPlusCircle,
  FiUserPlus,
  FiArrowDownCircle,
  FiFileText,
  FiChevronRight,
  FiSend,
} from "react-icons/fi";
import "./dashboard.css";

/* ─────────────────────────────────────
   DUMMY DATA  — replace with API later
───────────────────────────────────── */
const MOCK_USER = {
  name: "Priya Sharma",
  id: 1042,
  status: 1,
  referral_code: "PRIYA1042",
  wallet_balance: 48250.75,
  total_investment: 120000,
  total_business: 345000,
  roi_income: 18450.5,
  level_income: 9200.0,
  total_direct: 6800.0,
  total_team: 24,
};

const MOCK_ACTIVITY = [
  { id: 1, Icon: FiTrendingUp,   color: "green",  title: "ROI Credit",          sub: "Today, 09:14 AM",     amt: "+₹450.00",  amtColor: "green"  },
  { id: 2, Icon: FiUsers,        color: "cyan",   title: "New Direct Referral",  sub: "Today, 07:30 AM",     amt: "+₹200.00",  amtColor: "green"  },
  { id: 3, Icon: FiCreditCard,   color: "purple", title: "Investment Added",     sub: "Yesterday, 3:00 PM",  amt: "-₹5,000",   amtColor: "red"    },
  { id: 4, Icon: FiAward,        color: "amber",  title: "Level Income",         sub: "Yesterday, 11:00 AM", amt: "+₹320.00",  amtColor: "green"  },
  { id: 5, Icon: FiBarChart2,    color: "cyan",   title: "ROI Credit",           sub: "22 Apr, 09:10 AM",    amt: "+₹450.00",  amtColor: "green"  },
];

const MOCK_TEAM = [
  { id: 2031, name: "Rahul Verma",  initials: "RV", color: "#1565c0", status: "active"   },
  { id: 2087, name: "Sneha Patel",  initials: "SP", color: "#7c6aff", status: "active"   },
  { id: 2104, name: "Arjun Nair",   initials: "AN", color: "#00897b", status: "inactive" },
  { id: 2156, name: "Meera Joshi",  initials: "MJ", color: "#e91e63", status: "active"   },
  { id: 2198, name: "Karan Khanna", initials: "KK", color: "#f57c00", status: "active"   },
];

const MOCK_INCOME = [
  { label: "ROI Income",    value: 18450, max: 50000, color: "cyan"   },
  { label: "Level Income",  value: 9200,  max: 50000, color: "green"  },
  { label: "Direct Income", value: 6800,  max: 50000, color: "purple" },
  { label: "Total Business",value: 34500, max: 50000, color: "amber"  },
];

const QUICK_ACTIONS = [
  { Icon: FiPlusCircle,     label: "New Investment" },
  { Icon: FiUserPlus,       label: "Invite Member"  },
  { Icon: FiArrowDownCircle,label: "Withdraw Funds" },
  { Icon: FiFileText,       label: "View Reports"   },
];

/* ─────────────────────────────────────
   Helpers
───────────────────────────────────── */
const fmt = (val) => {
  const n = parseFloat(val);
  if (isNaN(n)) return "₹0.00";
  return "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2 });
};

const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
};

/* ─────────────────────────────────────
   Component
───────────────────────────────────── */
export default function DashboardPage() {
  const router = useRouter();
  const u = MOCK_USER;

  const totalEarnings =
    parseFloat(u.roi_income) +
    parseFloat(u.level_income) +
    parseFloat(u.total_direct);

  return (
    <div className="dash">

      {/* ── Welcome Banner ── */}
      <div className="dash__welcome">
        <div className="dash__welcome-orb" />
        <div className="dash__welcome-left">
          <div className="dash__welcome-greeting">
            {getGreeting()},
          </div>
          <div className="dash__welcome-name">
            Welcome, <span>{u.name.split(" ")[0]}</span>{" "}
            <FiSend size={20} style={{ display: "inline", verticalAlign: "middle" }} />
          </div>
          <div className="dash__welcome-meta">
            <span className="dash__welcome-tag">
              <FiHash size={12} style={{ marginRight: 4 }} />
              ID #{u.id}
            </span>
            <span className="dash__welcome-tag dash__welcome-tag--cyan">
              <FiCheckCircle size={12} style={{ marginRight: 4 }} />
              Account Active
            </span>
            <span className="dash__welcome-tag">
              <FiUsers size={12} style={{ marginRight: 4 }} />
              {u.total_team} Team Members
            </span>
          </div>
        </div>
        <div className="dash__welcome-right">
          <div className="dash__welcome-balance-lbl">Wallet Balance</div>
          <div className="dash__welcome-balance">{fmt(u.wallet_balance)}</div>
        </div>
      </div>

      {/* ── Stats Row ── */}
      <div className="dash__stats">
        <div className="dash__stat dash__stat--cyan">
          <div className="dash__stat-top">
            <div className="dash__stat-icon dash__stat-icon--cyan">
              <FiTrendingUp size={18} />
            </div>
            <span className="dash__stat-badge dash__stat-badge--up">+12%</span>
          </div>
          <div className="dash__stat-val">{fmt(u.total_investment)}</div>
          <div className="dash__stat-lbl">Total Investment</div>
        </div>

        <div className="dash__stat dash__stat--green">
          <div className="dash__stat-top">
            <div className="dash__stat-icon dash__stat-icon--green">
              <FiDollarSign size={18} />
            </div>
            <span className="dash__stat-badge dash__stat-badge--up">+8%</span>
          </div>
          <div className="dash__stat-val">{fmt(totalEarnings)}</div>
          <div className="dash__stat-lbl">Total Earnings</div>
        </div>

        <div className="dash__stat dash__stat--purple">
          <div className="dash__stat-top">
            <div className="dash__stat-icon dash__stat-icon--purple">
              <FiBriefcase size={18} />
            </div>
            <span className="dash__stat-badge dash__stat-badge--up">+24%</span>
          </div>
          <div className="dash__stat-val">{fmt(u.total_business)}</div>
          <div className="dash__stat-lbl">Total Business</div>
        </div>

        <div className="dash__stat dash__stat--amber">
          <div className="dash__stat-top">
            <div className="dash__stat-icon dash__stat-icon--amber">
              <FiUsers size={18} />
            </div>
            <span className="dash__stat-badge dash__stat-badge--up">+3</span>
          </div>
          <div className="dash__stat-val">{u.total_team}</div>
          <div className="dash__stat-lbl">Team Members</div>
        </div>
      </div>

      {/* ── Middle: Activity + Quick Actions ── */}
      <div className="dash__mid">

        {/* Recent Activity */}
        <div className="dash__card">
          <div className="dash__card-head">
            <div className="dash__card-title">
              <FiZap size={16} /> Recent Activity
            </div>
            <button className="dash__card-link" onClick={() => router.push("/roi")}>
              View all →
            </button>
          </div>
          <div className="dash__activity">
            {MOCK_ACTIVITY.map(({ id, Icon, color, title, sub, amt, amtColor }) => (
              <div className="dash__activity-item" key={id}>
                <div className={`dash__activity-dot dash__activity-dot--${color}`}>
                  <Icon size={16} />
                </div>
                <div className="dash__activity-info">
                  <div className="dash__activity-title">{title}</div>
                  <div className="dash__activity-sub">{sub}</div>
                </div>
                <div className={`dash__activity-amt dash__activity-amt--${amtColor}`}>
                  {amt}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="dash__card">
          <div className="dash__card-head">
            <div className="dash__card-title">
              <FiRefreshCw size={16} /> Quick Actions
            </div>
          </div>
          <div className="dash__actions">
            {QUICK_ACTIONS.map(({ Icon, label }) => (
              <button className="dash__action-btn" key={label}>
                <div className="dash__action-icon">
                  <Icon size={18} />
                </div>
                {label}
                <FiChevronRight size={14} className="dash__action-arrow" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Bottom: Team + Income Breakdown ── */}
      <div className="dash__bottom">

        {/* Direct Team */}
        <div className="dash__card">
          <div className="dash__card-head">
            <div className="dash__card-title">
              <FiUsers size={16} /> Direct Team
            </div>
            <button className="dash__card-link" onClick={() => router.push("/team")}>
              View all →
            </button>
          </div>
          <div className="dash__team">
            {MOCK_TEAM.map((m) => (
              <div className="dash__team-item" key={m.id}>
                <div className="dash__team-avatar" style={{ background: m.color }}>
                  {m.initials}
                </div>
                <div className="dash__team-info">
                  <div className="dash__team-name">{m.name}</div>
                  <div className="dash__team-id">ID #{m.id}</div>
                </div>
                <span className={`dash__team-status dash__team-status--${m.status}`}>
                  {m.status === "active" ? "Active" : "Inactive"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Income Breakdown */}
        <div className="dash__card">
          <div className="dash__card-head">
            <div className="dash__card-title">
              <FiBarChart2 size={16} /> Income Breakdown
            </div>
          </div>
          <div className="dash__chart">
            {MOCK_INCOME.map((row) => (
              <div className="dash__chart-row" key={row.label}>
                <div className="dash__chart-meta">
                  <span className="dash__chart-label">{row.label}</span>
                  <span className="dash__chart-value">{fmt(row.value)}</span>
                </div>
                <div className="dash__chart-bar-bg">
                  <div
                    className={`dash__chart-bar-fill dash__chart-bar-fill--${row.color}`}
                    style={{ width: `${Math.round((row.value / row.max) * 100)}%` }}
                  />
                </div>
              </div>
            ))}

            {/* Summary */}
            <div style={{
              marginTop: "8px",
              padding: "16px",
              background: "rgba(0,212,255,0.06)",
              border: "1px solid rgba(0,212,255,0.18)",
              borderRadius: "14px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}>
              <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", fontWeight: 600 }}>
                Total Earnings
              </span>
              <span style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "18px",
                fontWeight: 800,
                color: "#00d4ff",
                letterSpacing: "-0.02em",
              }}>
                {fmt(totalEarnings)}
              </span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}