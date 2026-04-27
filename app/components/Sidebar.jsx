"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FiGrid,
  FiUser,
  FiUsers,
  FiDollarSign,
  FiTrendingUp,
  FiLink,
  FiCalendar,
  FiBell,
  FiLogOut
} from "react-icons/fi";
import "./Sidebar.css";

const NAV_ITEMS = [
  { icon: FiGrid,        label: "Dashboard",   href: "/dashboard" },
  { icon: FiUser,        label: "Profile",     href: "/profile" },
  { icon: FiUsers,       label: "Team",        href: "/team" },
  { icon: FiDollarSign,  label: "Purchase",    href: "/purchase" },
  { icon: FiTrendingUp,  label: "ROI Income",  href: "/roi" },
  { icon: FiLink,        label: "Referrals",   href: "/referrals" },
  { icon: FiCalendar,    label: "Schedule",    href: "/schedule" },
  { icon: FiBell,        label: "Notices",     href: "/notices", badge: "3" },
];

export default function Sidebar({ user }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  const getInitials = (name = "") =>
    name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);

  return (
    <>
      {/* Hamburger */}
      <button
        className={`sidebar__hamburger ${open ? "sidebar__hamburger--open" : ""}`}
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        <span className="sidebar__hline" />
        <span className="sidebar__hline" />
        <span className="sidebar__hline" />
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="sidebar__overlay sidebar__overlay--show"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${open ? "sidebar--open" : ""}`}>

        {/* Logo */}
        <Link href="/dashboard" className="sidebar__logo" onClick={() => setOpen(false)}>
          <div className="sidebar__logo-icon">
            <FiGrid size={20} />
          </div>
          <span className="sidebar__logo-text">
            Flow<span className="sidebar__logo-accent">Desk</span>
          </span>
        </Link>

        {/* Nav */}
        <nav className="sidebar__nav">
          <span className="sidebar__sec-label">Main Menu</span>

          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href ||
              pathname.startsWith(item.href + "/");

            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`sidebar__item ${isActive ? "sidebar__item--active" : ""}`}
                onClick={() => setOpen(false)}
              >
                <span className="sidebar__item-icon">
                  <Icon size={18} />
                </span>
                <span className="sidebar__item-label">{item.label}</span>
                {item.badge && (
                  <span className="sidebar__badge">{item.badge}</span>
                )}
              </Link>
            );
          })}

          <span className="sidebar__sec-label" style={{ marginTop: "12px" }}>
            Account
          </span>

          <button
            className="sidebar__item sidebar__item--logout"
            onClick={handleLogout}
          >
            <span className="sidebar__item-icon">
              <FiLogOut size={18} />
            </span>
            <span className="sidebar__item-label">Logout</span>
          </button>
        </nav>

        {/* User */}
        {user && (
          <div className="sidebar__user" onClick={() => router.push("/profile")}>
            <div className="sidebar__user-av">
              {getInitials(user.name)}
            </div>
            <div className="sidebar__user-info">
              <div className="sidebar__user-name">{user.name}</div>
              <div className="sidebar__user-role">{user.email}</div>
            </div>
            <span className="sidebar__user-arrow">›</span>
          </div>
        )}
      </aside>
    </>
  );
}