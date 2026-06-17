import React from "react";
import { T } from "../tokens";
import { ProgressBar } from "./ui";
import { DEVOPS_ROADMAP } from "../data/constants";
import type { NavId, AppData } from "../types";

const NAV_ITEMS: { id: NavId; icon: string; label: string }[] = [
  { id: "dashboard", icon: "⚡", label: "Dashboard" },
  { id: "workout",   icon: "🏋️", label: "Workout" },
  { id: "strength",  icon: "💪", label: "Strength" },
  { id: "diet",      icon: "🍽️", label: "Diet" },
  { id: "body",      icon: "⚖️", label: "Body" },
  { id: "photos",    icon: "📸", label: "Photos" },
  { id: "devops",    icon: "💻", label: "DevOps" },
  { id: "daily",     icon: "📅", label: "Daily Log" },
];

interface SidebarProps {
  active: NavId;
  setActive: (id: NavId) => void;
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  data: AppData;
}

export const Sidebar: React.FC<SidebarProps> = ({ active, setActive, collapsed, setCollapsed, data }) => {
  const wt = data.weights;
  const currentWt = wt.length ? wt[wt.length - 1].val : 83;
  const lostPct = Math.min(100, ((83 - currentWt) / 8) * 100);

  const devDone = Object.values(data.devChecks).filter(Boolean).length;
  const devTotal = DEVOPS_ROADMAP.reduce((a, p) => a + p.topics.length, 0);
  const devPct = (devDone / devTotal) * 100;

  return (
    <aside className={`sidebar ${collapsed ? "sidebar--collapsed" : ""}`}>
      <div className="sidebar__header" onClick={() => setCollapsed(!collapsed)}>
        {!collapsed && (
          <div className="sidebar__logo-text">
            TRANSFORM
            <span>Fitness × DevOps</span>
          </div>
        )}
        <div className="sidebar__icon">⚡</div>
      </div>

      <nav className="sidebar__nav">
        {NAV_ITEMS.map((n) => (
          <div
            key={n.id}
            className={`sidebar__item ${active === n.id ? "sidebar__item--active" : ""}`}
            onClick={() => setActive(n.id)}
            title={collapsed ? n.label : undefined}
          >
            <span className="sidebar__item-icon">{n.icon}</span>
            {!collapsed && <span className="sidebar__item-label">{n.label}</span>}
          </div>
        ))}
      </nav>

      {!collapsed && (
        <div className="sidebar__footer">
          <div className="sidebar__progress-label">GOAL: 83 kg → 73–75 kg</div>
          <ProgressBar pct={lostPct} color={T.gym} height={4} />
          <div className="sidebar__progress-label">DevOps Roadmap</div>
          <ProgressBar pct={devPct} color={T.dev} height={4} />
          <div style={{ fontSize: 10, color: T.textMuted, marginTop: 6 }}>
            {devDone}/{devTotal} topics complete
          </div>
        </div>
      )}
    </aside>
  );
};

// ─── Mobile Bottom Nav ─────────────────────────────────────────────────────
const MOBILE_NAV = NAV_ITEMS.slice(0, 5);

interface MobileNavProps {
  active: NavId;
  setActive: (id: NavId) => void;
}
export const MobileNav: React.FC<MobileNavProps> = ({ active, setActive }) => (
  <nav className="mobile-nav">
    {MOBILE_NAV.map((n) => (
      <div
        key={n.id}
        className={`mobile-nav__item ${active === n.id ? "mobile-nav__item--active" : ""}`}
        onClick={() => setActive(n.id)}
      >
        <span className="mobile-nav__icon">{n.icon}</span>
        <span className="mobile-nav__label">{n.label}</span>
      </div>
    ))}
  </nav>
);
