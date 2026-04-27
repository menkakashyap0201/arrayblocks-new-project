"use client";

import { useEffect, useState } from "react";
import {
  FiEdit2,
  FiSettings,
  FiBriefcase,
  FiTrendingUp,
  FiUsers,
  FiAward,
  FiUser,
  FiMail,
  FiPhone,
  FiHash,
  FiCheckCircle,
  FiDollarSign,
  FiBarChart2,
  FiRefreshCw,
  FiArrowUp,
  FiCreditCard,
  FiGift,
  FiCopy,
  FiCheck,
  FiAlertTriangle,
} from "react-icons/fi";
import "./profile.css";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  const fetchProfile = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem("token") || "";
      const res = await fetch("http://192.168.0.136:9000/api/user", {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (data.status && data.user) {
        const u = Array.isArray(data.user) ? data.user[0] : data.user;
        setUser(u);
      } else {
        setError("Failed to load user data.");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const copyToClipboard = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {}
  };

  const copyReferral = async () => {
    if (!user?.referral_code) return;
    await navigator.clipboard.writeText(user.referral_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const getInitials = (name = "") =>
    name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

  const fmt = (val) => {
    const n = parseFloat(val);
    if (isNaN(n)) return "₹0.00";
    return "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2 });
  };

  // ── Loading ──────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="layout__loading">
        <div className="layout__spinner" />
        <span className="layout__spinner-text">Loading profile…</span>
      </div>
    );
  }

  // ── Error ────────────────────────────────────────────────────────────────
  if (error || !user) {
    return (
      <div className="profile__error">
        <span className="profile__error-icon">
          <FiAlertTriangle size={32} />
        </span>
        <p className="profile__error-title">Something went wrong</p>
        <p className="profile__error-msg">{error || "User not found."}</p>
        <button className="profile__retry-btn" onClick={fetchProfile}>
          Retry
        </button>
      </div>
    );
  }

  const isActive =
    user.status === 1 || user.status === "1" || user.status === true;

  // ── Profile ──────────────────────────────────────────────────────────────
  return (
    <>
      <div className="profile">
        {/* ── Banner ── */}
        <div className="profile__banner">
          <div className="profile__banner-orb1" />
          <div className="profile__banner-orb2" />
        </div>

        {/* ── Header ── */}
        <div className="profile__header">
          <div className="profile__avatar-wrap">
            <div className="profile__avatar">
              {getInitials(user.name)}
              <span className="profile__avatar-online" />
            </div>
          </div>

          <div className="profile__info-row">
            <div>
              <div className="profile__name">{user.name}</div>
              <div className="profile__handle">
                <span>@{user.name?.toLowerCase().replace(/\s+/g, "")}</span>
                <span className="profile__handle-badge">ID #{user.id}</span>
                {user.referral_by && (
                  <span
                    className="profile__handle-badge"
                    style={{
                      background: "rgba(124,106,255,0.12)",
                      borderColor: "rgba(124,106,255,0.3)",
                      color: "#b0a4ff",
                    }}
                  >
                    Ref By #{user.referral_by}
                  </span>
                )}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                flexWrap: "wrap",
              }}
            >
              <span
                className={`profile__status-badge ${
                  isActive
                    ? "profile__status-badge--active"
                    : "profile__status-badge--inactive"
                }`}
              >
                <span className="profile__status-dot" />
                {isActive ? "Active" : "Inactive"}
              </span>
              <div className="profile__actions">
                <button className="profile__btn-primary">
                  <FiEdit2 size={14} style={{ marginRight: 6 }} />
                  Edit Profile
                </button>
                <button className="profile__btn-ghost">
                  <FiSettings size={14} style={{ marginRight: 6 }} />
                  Settings
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ── Stats Row ── */}
        <div className="profile__stats">
          <div className="profile__stat-card">
            <span className="profile__stat-icon">
              <FiBriefcase size={20} />
            </span>
            <div className="profile__stat-val">{fmt(user.total_business)}</div>
            <div className="profile__stat-lbl">Total Business</div>
          </div>
          <div className="profile__stat-card">
            <span className="profile__stat-icon">
              <FiTrendingUp size={20} />
            </span>
            <div className="profile__stat-val">
              {fmt(user.total_investment)}
            </div>
            <div className="profile__stat-lbl">Total Investment</div>
          </div>
          <div className="profile__stat-card">
            <span className="profile__stat-icon">
              <FiUsers size={20} />
            </span>
            <div className="profile__stat-val">{fmt(user.total_direct)}</div>
            <div className="profile__stat-lbl">Total Direct</div>
          </div>
          <div className="profile__stat-card">
            <span className="profile__stat-icon">
              <FiAward size={20} />
            </span>
            <div className="profile__stat-val">{fmt(user.level_income)}</div>
            <div className="profile__stat-lbl">Level Income</div>
          </div>
        </div>

        {/* ── Content Grid ── */}
        <div className="profile__grid">
          {/* ── Left: Personal Info ── */}
          <div className="profile__card">
            <div className="profile__card-title">
              <FiUser size={16} /> Personal Information
            </div>
            <div className="profile__info-list">
              {/* Name */}
              <div className="profile__info-item">
                <div className="profile__info-icon">
                  <FiUser size={16} />
                </div>
                <div className="profile__info-content">
                  <div className="profile__info-lbl">Full Name</div>
                  <div className="profile__info-val">{user.name}</div>
                </div>
                <button
                  className="profile__copy-btn"
                  onClick={() => copyToClipboard(user.name, "name")}
                  title="Copy"
                >
                  {copiedField === "name" ? (
                    <FiCheck size={14} />
                  ) : (
                    <FiCopy size={14} />
                  )}
                </button>
              </div>

              {/* Email */}
              <div className="profile__info-item">
                <div className="profile__info-icon">
                  <FiMail size={16} />
                </div>
                <div className="profile__info-content">
                  <div className="profile__info-lbl">Email Address</div>
                  <div className="profile__info-val">{user.email}</div>
                </div>
                <button
                  className="profile__copy-btn"
                  onClick={() => copyToClipboard(user.email, "email")}
                  title="Copy"
                >
                  {copiedField === "email" ? (
                    <FiCheck size={14} />
                  ) : (
                    <FiCopy size={14} />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="profile__info-item">
                <div className="profile__info-icon">
                  <FiPhone size={16} />
                </div>
                <div className="profile__info-content">
                  <div className="profile__info-lbl">Phone Number</div>
                  <div className="profile__info-val">{user.phone_number}</div>
                </div>
                <button
                  className="profile__copy-btn"
                  onClick={() => copyToClipboard(user.phone_number, "phone")}
                  title="Copy"
                >
                  {copiedField === "phone" ? (
                    <FiCheck size={14} />
                  ) : (
                    <FiCopy size={14} />
                  )}
                </button>
              </div>

              {/* User ID */}
              <div className="profile__info-item">
                <div className="profile__info-icon">
                  <FiHash size={16} />
                </div>
                <div className="profile__info-content">
                  <div className="profile__info-lbl">User ID</div>
                  <div className="profile__info-val">#{user.id}</div>
                </div>
              </div>

              {/* Status */}
              <div className="profile__info-item">
                <div className="profile__info-icon">
                  <FiCheckCircle size={16} />
                </div>
                <div className="profile__info-content">
                  <div className="profile__info-lbl">Account Status</div>
                  <div className="profile__info-val">
                    {isActive ? "Active & Verified" : "Inactive"}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right: Finance + Referral ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {/* Finance Overview */}
            <div className="profile__card">
              <div className="profile__card-title">
                <FiDollarSign size={16} /> Finance Overview
              </div>
              <div className="profile__finance-grid">
                <div className="profile__finance-item">
                  <span className="profile__finance-icon">
                    <FiBarChart2 size={18} />
                  </span>
                  <div className="profile__finance-val">
                    {fmt(user.total_investment)}
                  </div>
                  <div className="profile__finance-lbl">Total Investment</div>
                </div>
                <div className="profile__finance-item">
                  <span className="profile__finance-icon">
                    <FiBriefcase size={18} />
                  </span>
                  <div className="profile__finance-val">
                    {fmt(user.total_business)}
                  </div>
                  <div className="profile__finance-lbl">Total Business</div>
                </div>
                <div className="profile__finance-item">
                  <span className="profile__finance-icon">
                    <FiRefreshCw size={18} />
                  </span>
                  <div className="profile__finance-val">
                    {fmt(user.roi_income)}
                  </div>
                  <div className="profile__finance-lbl">ROI Income</div>
                </div>
                <div className="profile__finance-item">
                  <span className="profile__finance-icon">
                    <FiArrowUp size={18} />
                  </span>
                  <div className="profile__finance-val">
                    {fmt(user.level_income)}
                  </div>
                  <div className="profile__finance-lbl">Level Income</div>
                </div>
                <div className="profile__finance-item">
                  <span className="profile__finance-icon">
                    <FiUsers size={18} />
                  </span>
                  <div className="profile__finance-val">
                    {fmt(user.total_direct)}
                  </div>
                  <div className="profile__finance-lbl">Direct Income</div>
                </div>
                <div className="profile__finance-item">
                  <span className="profile__finance-icon">
                    <FiCreditCard size={18} />
                  </span>
                  <div className="profile__finance-val">
                    {fmt(
                      (
                        parseFloat(user.roi_income || 0) +
                        parseFloat(user.level_income || 0) +
                        parseFloat(user.total_direct || 0)
                      ).toFixed(2)
                    )}
                  </div>
                  <div className="profile__finance-lbl">Total Earnings</div>
                </div>
              </div>
            </div>

            {/* Referral Card */}
            <div className="profile__referral">
              <div className="profile__referral-title">
                <FiGift size={16} /> Your Referral Code
              </div>
              <div className="profile__referral-row">
                <div className="profile__referral-code">
                  {user.referral_code}
                </div>
                <button
                  className={`profile__referral-copy ${
                    copied ? "profile__referral-copy--copied" : ""
                  }`}
                  onClick={copyReferral}
                >
                  {copied ? (
                    <>
                      <FiCheck size={14} style={{ marginRight: 6 }} /> Copied!
                    </>
                  ) : (
                    <>
                      <FiCopy size={14} style={{ marginRight: 6 }} /> Copy Code
                    </>
                  )}
                </button>
              </div>
              <div className="profile__referral-meta">
                Share your referral code and earn rewards when friends join.{" "}
                {user.referral_by && (
                  <>
                    You were referred by user{" "}
                    <strong>#{user.referral_by}</strong>.
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}