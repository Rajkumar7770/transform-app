import React, { useState } from "react";
import { T } from "../tokens";
import { Card, CardTitle, Badge, Alert, Btn, Input } from "../components/ui";
import { EXERCISES } from "../data/constants";
import type { AppData } from "../types";

type WeekType = "A" | "B";
type DayKey = "pushA" | "pullA" | "legsA";

const DAY_TABS: { key: DayKey; labelA: string; labelB: string; color: string }[] = [
  { key: "pushA", labelA: "Day 1 — Push A", labelB: "Day 4 — Push B", color: T.gym },
  { key: "pullA", labelA: "Day 2 — Pull A", labelB: "Day 5 — Pull B", color: T.dev },
  { key: "legsA", labelA: "Day 3 — Legs A", labelB: "Day 6 — Legs B", color: T.green },
];

const OVERLOAD_RULES = [
  { title: "Compound Lifts", color: T.gym,  rule: "When ALL sets × ALL reps complete with good form → add weight next session.\n• Bench/Squat/OHP: +2.5 kg\n• Deadlift/Rows: +5 kg\n• Leg Press: +10 kg" },
  { title: "Isolation Lifts", color: T.dev, rule: "Add weight every 2 weeks when all sets complete.\n• Cable/Machine: +2–2.5 kg\n• Dumbbells: +2 kg\n• Lateral Raises: +1 kg only" },
  { title: "Deload Week (Every 4 Weeks)", color: T.gold, rule: "Week 4 of every month: reduce weights by 20%, same exercises. Prevents injury — come back stronger in Week 5." },
  { title: "Imbalance Rule", color: T.red,  rule: "Always start 🔴 exercises on weaker side first. Extra 1 set unilateral on weaker side. Track left vs right measurements monthly." },
];

interface Props { data: AppData; setData: (u: AppData | ((p: AppData) => AppData)) => void; }

export const Workout: React.FC<Props> = ({ data, setData }) => {
  const [week, setWeek] = useState<WeekType>("A");
  const [activeDay, setActiveDay] = useState<DayKey>("pushA");
  const [weights, setWeights] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const exercises = EXERCISES[activeDay] ?? [];
  const todayStr = new Date().toISOString().split("T")[0];
  const activeTab = DAY_TABS.find((d) => d.key === activeDay)!;

  const saveSession = () => {
    const exerciseWeights: Record<string, number> = {};
    exercises.forEach((ex, i) => {
      const val = parseFloat(weights[`${activeDay}_${i}`] || "0");
      if (val) exerciseWeights[ex.name] = val;
    });
    setData((d) => ({
      ...d,
      gymDays: d.gymDays + 1,
      lastGymDate: todayStr,
      todayChecks: { ...d.todayChecks, gym: true },
      workoutSessions: {
        ...d.workoutSessions,
        [todayStr]: { day: activeDay, exercises: exerciseWeights, completed: true },
      },
    }));
    setWeights({});
    setChecked({});
  };

  return (
    <div className="animate-fade-in">
      <div className="section-header">
        <div className="section-header__title">Workout Tracker</div>
        <div className="section-header__sub">Push–Pull–Legs · 6 days/week · 7:30 AM · Week A & B alternating</div>
      </div>

      <Alert type="warn">
        ⚡ <strong>Chest Imbalance Fix:</strong> Always start bench press and chest fly with your weaker side. Add 1 extra set unilateral cable fly on weak side. Corrects in 6–10 weeks. Exercises marked 🔴 have imbalance tracking.
      </Alert>

      {/* Week selector */}
      <div className="tab-bar" style={{ marginBottom: 8 }}>
        {(["A", "B"] as WeekType[]).map((w) => (
          <div key={w} className={`tab ${week === w ? "tab--active" : ""}`}
            onClick={() => { setWeek(w); setActiveDay("pushA"); }}>
            Week {w} {w === "A" ? "(Days 1–3)" : "(Days 4–6)"}
          </div>
        ))}
      </div>

      {/* Day selector */}
      <div className="tab-bar">
        {DAY_TABS.map((d) => (
          <div key={d.key}
            className={`tab ${activeDay === d.key ? "tab--active" : ""}`}
            style={activeDay === d.key ? { background: d.color + "25", borderColor: d.color + "80", color: d.color } : {}}
            onClick={() => setActiveDay(d.key)}>
            {week === "A" ? d.labelA : d.labelB}
          </div>
        ))}
        <div className="tab" style={{ cursor: "default", opacity: 0.6 }}>Day 7 — Rest 🛌</div>
      </div>

      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16, flexWrap: "wrap", gap: 8 }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 800, color: T.text }}>{week === "A" ? activeTab.labelA : activeTab.labelB}</div>
            <div style={{ fontSize: 12, color: T.textMuted, marginTop: 3 }}>After weights: 20 min treadmill · Speed 6 · HR 120–140 BPM</div>
          </div>
          <Badge color={T.gym}>{exercises.length} exercises</Badge>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                {["✓", "Exercise", "Muscle", "Current", "Sets×Reps", "Target", "Progression", "Today's Wt"].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {exercises.map((ex, i) => {
                const key = `${activeDay}_${i}`;
                return (
                  <tr key={i}>
                    <td>
                      <input type="checkbox" style={{ accentColor: T.gym, cursor: "pointer" }}
                        checked={!!checked[key]}
                        onChange={() => setChecked((c) => ({ ...c, [key]: !c[key] }))} />
                    </td>
                    <td>
                      <div style={{ fontWeight: 700, color: T.text }}>{ex.imbalance ? "🔴 " : ""}{ex.name}</div>
                      <div style={{ fontSize: 11, color: T.textMuted, marginTop: 2 }}>{ex.note}</div>
                    </td>
                    <td><Badge color={T.dev}>{ex.muscle}</Badge></td>
                    <td style={{ fontFamily: "JetBrains Mono", color: T.gym, fontWeight: 700 }}>{ex.current} kg</td>
                    <td style={{ fontFamily: "JetBrains Mono", color: T.textDim }}>{ex.sets}×{ex.reps}</td>
                    <td style={{ fontFamily: "JetBrains Mono", color: T.green, fontWeight: 700 }}>{ex.target} kg</td>
                    <td style={{ fontSize: 11, color: T.textDim }}>+{(ex.target - ex.current).toFixed(1)} kg</td>
                    <td>
                      <input type="number" placeholder="kg"
                        style={{ width: 72, padding: "5px 8px", fontSize: 12 }}
                        value={weights[key] ?? ""}
                        onChange={(e) => setWeights((w) => ({ ...w, [key]: e.target.value }))} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap" }}>
          <Btn color={T.gym} onClick={saveSession}>✓ Save Session</Btn>
          <Btn ghost onClick={() => { setWeights({}); setChecked({}); }}>Clear</Btn>
        </div>
      </Card>

      {/* Progressive Overload System */}
      <Card>
        <CardTitle dot={T.gym}>Progressive Overload System</CardTitle>
        <div className="grid-2" style={{ gap: 12 }}>
          {OVERLOAD_RULES.map((r, i) => (
            <div key={i} style={{ background: T.surface2, border: `1px solid ${r.color}30`, borderRadius: 12, padding: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: r.color, marginBottom: 8 }}>{r.title}</div>
              <div style={{ fontSize: 12, color: T.textDim, lineHeight: 1.7, whiteSpace: "pre-line" }}>{r.rule}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
