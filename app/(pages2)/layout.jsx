"use client";

import { usePathname, useRouter } from "next/navigation";
import Sidebar from "../components/Sidebar";
import "./Layout.css";

const PAGE_TITLES = {
  "/dashboard":   { title: "Dashboard",    sub: "Welcome back 👋" },
  "/profile":     { title: "User Profile", sub: "Manage your account" },
  "/team":        { title: "My Team",      sub: "View your network" },
  "/investments": { title: "Investments",  sub: "Track your portfolio" },
  "/roi":         { title: "ROI Income",   sub: "Your earnings overview" },
  "/referrals":   { title: "Referrals",    sub: "Grow your network" },
  "/schedule":    { title: "Schedule",     sub: "Upcoming events" },
  "/notices":     { title: "Notices",      sub: "Latest announcements" },
};

export default function PagesLayout({ children }) {
  const pathname = usePathname();
  const router   = useRouter();

  // Dummy user (optional)
  const user = {
    name: "Guest User",
  };

  const page = PAGE_TITLES[pathname] || {
    title: "Dashboard",
    sub: "FlowDesk",
  };

  const getInitials = (name = "") =>
    name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);

  return (
    <div className="layout">
      <div className="layout__ambient" />
      <div className="layout__grid" />

      {/* ── Sidebar ── */}
      <div className="layout__sidebar">
        <Sidebar user={user} />
      </div>

      {/* ── Main ── */}
      <main className="layout__main">
        <header className="topbar">
          <div className="topbar__left">
            <h1 className="topbar__title">{page.title}</h1>
            <span className="topbar__sub">{page.sub}</span>
          </div>

          <div className="topbar__right">
            <button className="topbar__icon-btn" title="Search">🔍</button>

            <button className="topbar__icon-btn" title="Notifications">
              🔔
              <span className="topbar__notif-dot" />
            </button>

            <button
              className="topbar__icon-btn"
              title="Settings"
              onClick={() => router.push("/settings")}
            >
              ⚙️
            </button>

            <div
              className="topbar__avatar"
              onClick={() => router.push("/profile")}
            >
              {getInitials(user.name)}
            </div>
          </div>
        </header>

        <div className="layout__content">
          {children}
        </div>
      </main>
    </div>
  );
}