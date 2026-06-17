import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "./useStore";
import { Sidebar, MobileNav } from "./components/Sidebar";
import { Dashboard }  from "./pages/Dashboard";
import { Workout }    from "./pages/Workout";
import { Strength }   from "./pages/Strength";
import { Diet }       from "./pages/Diet";
import { Body }       from "./pages/Body";
import { Photos }     from "./pages/Photos";
import { DevOps }     from "./pages/DevOps";
import { DailyLog }   from "./pages/DailyLog";
import { Btn }        from "./components/ui";
import { T }          from "./tokens";
import type { NavId } from "./types";
import "./styles/index.scss";

const pageVariants = {
  initial:  { opacity: 0, y: 12 },
  animate:  { opacity: 1, y: 0, transition: { duration: 0.28, ease: "easeOut" } },
  exit:     { opacity: 0, y: -8, transition: { duration: 0.18 } },
};

export default function App() {
  const { data, setData, clearAll, exportData } = useStore();
  const [active, setActive] = useState<NavId>("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const renderPage = () => {
    const props = { data, setData };
    switch (active) {
      case "dashboard": return <Dashboard {...props} />;
      case "workout":   return <Workout   {...props} />;
      case "strength":  return <Strength  {...props} />;
      case "diet":      return <Diet      {...props} />;
      case "body":      return <Body      {...props} />;
      case "photos":    return <Photos    {...props} />;
      case "devops":    return <DevOps    {...props} />;
      case "daily":     return <DailyLog  {...props} />;
      default:          return <Dashboard {...props} />;
    }
  };

  return (
    <div className="app-shell">
      <Sidebar
        active={active}
        setActive={setActive}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        data={data}
      />

      <main className={`main-content ${collapsed ? "main-content--narrow" : "main-content--wide"}`}>
        {/* Top bar */}
        <div style={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: 8,
          marginBottom: 20,
          flexWrap: "wrap",
        }}>
          <Btn small ghost onClick={exportData} style={{ fontSize: 11 }}>
            📤 Export Data
          </Btn>
          {showClearConfirm ? (
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ fontSize: 12, color: T.red }}>Are you sure? This cannot be undone.</span>
              <Btn small onClick={() => { clearAll(); setShowClearConfirm(false); }} style={{ background: T.red, color: "#fff", fontSize: 11 }}>
                Yes, Clear All
              </Btn>
              <Btn small ghost onClick={() => setShowClearConfirm(false)}>Cancel</Btn>
            </div>
          ) : (
            <Btn small ghost onClick={() => setShowClearConfirm(true)} style={{ fontSize: 11, color: T.textMuted }}>
              🗑 Clear Data
            </Btn>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <MobileNav active={active} setActive={setActive} />
    </div>
  );
}
