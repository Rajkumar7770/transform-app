import React, { useState } from "react";
import {
  LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from "recharts";
import { T } from "../tokens";
import { Card, CardTitle, StatBox, ProgressBar, Btn, CheckItem, Alert, Input, Badge } from "../components/ui";
import { DEVOPS_ROADMAP, ACHIEVEMENTS } from "../data/constants";
import type { AppData } from "../types";

const DAILY_CHECKS = [
  { key: "gym",      emoji: "🏋️", text: "Gym session completed (7:30 AM)", meta: "6 days/week" },
  { key: "protein",  emoji: "🥩", text: "Hit 160g+ protein today",          meta: "Non-negotiable" },
  { key: "devops",   emoji: "💻", text: "6+ hours DevOps study",            meta: "10 AM – 5 PM blocks" },
  { key: "water",    emoji: "💧", text: "3–4 litres water",                  meta: "Metabolism boost" },
  { key: "sleep",    emoji: "😴", text: "In bed by 10:30 PM",               meta: "7–8 hours → belly fat reduction" },
  { key: "stairs",   emoji: "🪜", text: "Used stairs (5th↔6th floor)",      meta: "~60 kcal/day free burn" },
  { key: "walk",     emoji: "🚶", text: "Evening walk 2–4 km",              meta: "Extra 200–300 kcal burn" },
  { key: "alcohol",  emoji: "🚫", text: "Alcohol-free day",                 meta: "4-month commitment" },
];

interface Props { data: AppData; setData: (u: AppData | ((p: AppData) => AppData)) => void; }

export const Dashboard: React.FC<Props> = ({ data, setData }) => {
  const today = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  const checks = data.todayChecks;
  const toggle = (key: string) =>
    setData((d) => ({ ...d, todayChecks: { ...d.todayChecks, [key]: !d.todayChecks[key] } }));

  const wt = data.weights;
  const currentWt = wt.length ? wt[wt.length - 1].val : 83;
  const lost = +(83 - currentWt).toFixed(1);
  const lostPct = +((lost / 8) * 100).toFixed(0);

  const devChecks = data.devChecks;
  const devDone = Object.values(devChecks).filter(Boolean).length;
  const devTotal = DEVOPS_ROADMAP.reduce((a, p) => a + p.topics.length, 0);

  const chartData = wt.slice(-21).map((w) => ({ date: w.date.slice(5), kg: w.val }));

  const unlockedCount = ACHIEVEMENTS.filter((a) => a.condition(data)).length;

  const saveQuick = () => {
    const wVal = parseFloat(data.quickWeight);
    if (!wVal) return;
    const todayStr = new Date().toISOString().split("T")[0];
    setData((d) => ({
      ...d,
      weights: [...d.weights, { date: todayStr, val: wVal }],
      gymDays: d.todayChecks.gym ? d.gymDays + 1 : d.gymDays,
      quickWeight: "",
      quickProtein: "",
      quickCals: "",
      quickDevHrs: "",
    }));
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="section-header">
        <div className="section-header__title">Good morning 👋</div>
        <div className="section-header__sub">
          {today} · Day {data.gymDays + 1} of your transformation
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
          {data.gymStreak > 0 && <span className="streak-chip">🔥 {data.gymStreak}-day gym streak</span>}
          {data.devStreak > 0 && <span className="streak-chip" style={{ background: "rgba(99,102,241,0.12)", borderColor: "rgba(99,102,241,0.35)", color: T.dev }}>💻 {data.devStreak}-day DevOps streak</span>}
          {unlockedCount > 0 && <span className="streak-chip" style={{ background: "rgba(245,158,11,0.12)", borderColor: "rgba(245,158,11,0.35)", color: T.gold }}>🏆 {unlockedCount}/{ACHIEVEMENTS.length} achievements</span>}
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid-4" style={{ marginBottom: 16 }}>
        <StatBox label="Current Weight" value={`${currentWt.toFixed(1)} kg`} sub="Goal: 73–75 kg" color={T.gym} />
        <StatBox label="Fat Lost" value={`${lost} kg`} sub={`${Math.max(0, lostPct)}% of target`} color={T.green} />
        <StatBox label="Gym Days" value={data.gymDays} sub="since start" color={T.gold} />
        <StatBox label="DevOps Topics" value={`${devDone}/${devTotal}`} sub="completed" color={T.dev} />
      </div>

      <div className="grid-2">
        {/* Daily Checklist */}
        <Card>
          <CardTitle dot={T.gym}>Today's Mission</CardTitle>
          <p style={{ fontSize: 12, color: T.textMuted, marginBottom: 12 }}>Check off as you complete each item</p>
          {DAILY_CHECKS.map((c) => (
            <CheckItem key={c.key} checked={!!checks[c.key]} onChange={() => toggle(c.key)} meta={c.meta}>
              {c.emoji} {c.text}
            </CheckItem>
          ))}
          <div style={{ marginTop: 14, padding: 12, background: T.surface2, borderRadius: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 12, color: T.textDim }}>Today's completion</span>
              <span style={{ fontSize: 12, color: T.gym, fontWeight: 700 }}>
                {Object.values(checks).filter(Boolean).length}/{DAILY_CHECKS.length}
              </span>
            </div>
            <ProgressBar
              pct={(Object.values(checks).filter(Boolean).length / DAILY_CHECKS.length) * 100}
              color={T.gym}
            />
          </div>
        </Card>

        <div>
          {/* Weight Chart */}
          <Card>
            <CardTitle dot={T.gym}>Weight Trend</CardTitle>
            {chartData.length > 1 ? (
              <ResponsiveContainer width="100%" height={170}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
                  <XAxis dataKey="date" tick={{ fill: T.textMuted, fontSize: 10 }} />
                  <YAxis domain={["auto", "auto"]} tick={{ fill: T.textMuted, fontSize: 10 }} width={38} />
                  <Tooltip
                    contentStyle={{ background: T.surface2, border: `1px solid ${T.border}`, borderRadius: 10, fontSize: 12 }}
                    labelStyle={{ color: T.textDim }}
                  />
                  <Line type="monotone" dataKey="kg" stroke={T.gym} strokeWidth={2.5} dot={{ fill: T.gym, r: 3 }} activeDot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ height: 170, display: "flex", alignItems: "center", justifyContent: "center", color: T.textMuted, fontSize: 13 }}>
                Log your weight below to see your trend 📈
              </div>
            )}
          </Card>

          {/* 4-Month Timeline */}
          <Card>
            <CardTitle dot={T.dev}>4-Month Timeline</CardTitle>
            {[
              { label: "Month 1 — Foundation",  target: "~80 kg",    active: true },
              { label: "Month 2 — Definition",  target: "~78 kg",    active: false },
              { label: "Month 3 — Recomp",      target: "~76 kg",    active: false },
              { label: "Month 4 — Lean Phase",  target: "73–75 kg",  active: false },
            ].map((m, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 0", borderBottom: i < 3 ? `1px solid ${T.border}` : "none" }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: m.active ? T.gym : T.border, flexShrink: 0, boxShadow: m.active ? `0 0 8px ${T.gymGlow}` : "none" }} />
                <div style={{ flex: 1, fontSize: 13, color: m.active ? T.text : T.textMuted }}>{m.label}</div>
                <Badge color={m.active ? T.gym : T.textMuted}>{m.target}</Badge>
              </div>
            ))}
          </Card>
        </div>
      </div>

      <div className="grid-2">
        {/* DevOps Overview */}
        <Card>
          <CardTitle dot={T.dev}>DevOps Phase Progress</CardTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {DEVOPS_ROADMAP.map((p) => {
              const done = p.topics.filter((t) => devChecks[`p${p.phase}_d${t.day}`]).length;
              const pct = Math.round((done / p.topics.length) * 100);
              return (
                <div key={p.phase}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: 12, color: T.text }}>Phase {p.phase}: {p.title}</span>
                    <span style={{ fontFamily: "JetBrains Mono", fontSize: 12, color: p.color, fontWeight: 700 }}>{done}/{p.topics.length}</span>
                  </div>
                  <ProgressBar pct={pct} color={p.color} />
                </div>
              );
            })}
          </div>
        </Card>

        {/* Quick Log */}
        <Card>
          <CardTitle dot={T.gym}>Quick Log</CardTitle>
          <div className="row">
            <Input label="Weight (kg)" type="number" step="0.1" placeholder="83.0"
              value={data.quickWeight}
              onChange={(e) => setData((d) => ({ ...d, quickWeight: e.target.value }))} />
            <Input label="Protein (g)" type="number" placeholder="160"
              value={data.quickProtein}
              onChange={(e) => setData((d) => ({ ...d, quickProtein: e.target.value }))} />
          </div>
          <div className="row">
            <Input label="Calories" type="number" placeholder="1950"
              value={data.quickCals}
              onChange={(e) => setData((d) => ({ ...d, quickCals: e.target.value }))} />
            <Input label="DevOps hrs" type="number" step="0.5" placeholder="6"
              value={data.quickDevHrs}
              onChange={(e) => setData((d) => ({ ...d, quickDevHrs: e.target.value }))} />
          </div>
          <Btn color={T.gym} full onClick={saveQuick}>Save Today's Numbers</Btn>

          <Alert type="tip" style={{ marginTop: 14 }}>
            💡 <strong>Morning Metabolism Boost:</strong> Train at 7:30 AM → metabolism elevated for 12–14 hours. Fasted cardio after weights burns 15–20% more fat.
          </Alert>
        </Card>
      </div>

      {/* Achievements */}
      <Card>
        <CardTitle dot={T.gold}>Achievements</CardTitle>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 12 }}>
          {ACHIEVEMENTS.map((a) => {
            const unlocked = a.condition(data);
            return (
              <div key={a.id} className={`achievement ${unlocked ? "achievement--unlocked" : "achievement--locked"}`}>
                <div className="achievement__icon">{a.icon}</div>
                <div className="achievement__title">{a.title}</div>
                <div className="achievement__desc">{a.desc}</div>
                {unlocked && <Badge color={T.gold} style={{ marginTop: 4 }}>Unlocked!</Badge>}
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};
