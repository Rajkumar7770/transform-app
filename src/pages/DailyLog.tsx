import React, { useState } from "react";
import { T } from "../tokens";
import { Card, CardTitle, StatBox, Btn, Alert } from "../components/ui";
import type { AppData, DailyLogEntry } from "../types";

const MOOD_EMOJIS = ["😫", "😕", "😐", "🙂", "😄"];
const ENERGY_EMOJIS = ["🪫", "😴", "⚡", "🔋", "🚀"];

interface Props { data: AppData; setData: (u: AppData | ((p: AppData) => AppData)) => void; }

export const DailyLog: React.FC<Props> = ({ data, setData }) => {
  const todayStr = new Date().toISOString().split("T")[0];
  const todayLog = data.dailyLogs[todayStr] ?? { mood: 0, energy: 0, note: "", gymDone: false, proteinHit: false, devHours: 0 };

  const [form, setForm] = useState<DailyLogEntry>(todayLog);

  const saveLog = () => {
    setData((d) => ({ ...d, dailyLogs: { ...d.dailyLogs, [todayStr]: form } }));
  };

  const allLogs = Object.entries(data.dailyLogs).sort(([a], [b]) => b.localeCompare(a));

  const avgMood   = allLogs.length ? +(allLogs.reduce((a, [,l]) => a + l.mood, 0) / allLogs.length).toFixed(1) : 0;
  const avgEnergy = allLogs.length ? +(allLogs.reduce((a, [,l]) => a + l.energy, 0) / allLogs.length).toFixed(1) : 0;
  const gymDays   = allLogs.filter(([,l]) => l.gymDone).length;
  const proteinDays = allLogs.filter(([,l]) => l.proteinHit).length;

  // Heatmap for gym attendance (last 12 weeks)
  const heatmapDays = Array.from({ length: 84 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (83 - i));
    const key = d.toISOString().split("T")[0];
    const log = data.dailyLogs[key];
    return { key, gymDone: log?.gymDone ?? false };
  });

  return (
    <div className="animate-fade-in">
      <div className="section-header">
        <div className="section-header__title">Daily Log</div>
        <div className="section-header__sub">Track your mood, energy, and daily wins. Consistency builds the body.</div>
      </div>

      <div className="grid-4" style={{ marginBottom: 16 }}>
        <StatBox label="Logs Recorded" value={allLogs.length}            sub="total days"          color={T.dev} />
        <StatBox label="Avg Mood"      value={`${avgMood}/5`}            sub="across all days"    color={T.gold} />
        <StatBox label="Gym Logged"    value={`${gymDays}d`}             sub="with session"       color={T.gym} />
        <StatBox label="Protein Days"  value={`${proteinDays}d`}         sub="160g+ hit"          color={T.green} />
      </div>

      {/* Today's log form */}
      <Card accent={T.gym}>
        <CardTitle dot={T.gym}>Today — {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}</CardTitle>

        {/* Mood */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: T.textMuted, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>Mood</div>
          <div className="mood-bar">
            {MOOD_EMOJIS.map((emoji, i) => (
              <button
                key={i}
                className={`mood-bar__btn ${form.mood === i + 1 ? "mood-bar__btn--active" : ""}`}
                onClick={() => setForm((f) => ({ ...f, mood: i + 1 }))}
                title={`Mood ${i + 1}/5`}
              >
                {emoji}
              </button>
            ))}
            {form.mood > 0 && <span style={{ fontSize: 12, color: T.textMuted, marginLeft: 8 }}>{form.mood}/5</span>}
          </div>
        </div>

        {/* Energy */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: T.textMuted, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>Energy Level</div>
          <div className="mood-bar">
            {ENERGY_EMOJIS.map((emoji, i) => (
              <button
                key={i}
                className={`mood-bar__btn ${form.energy === i + 1 ? "mood-bar__btn--active" : ""}`}
                onClick={() => setForm((f) => ({ ...f, energy: i + 1 }))}
                title={`Energy ${i + 1}/5`}
              >
                {emoji}
              </button>
            ))}
            {form.energy > 0 && <span style={{ fontSize: 12, color: T.textMuted, marginLeft: 8 }}>{form.energy}/5</span>}
          </div>
        </div>

        {/* Quick checkboxes */}
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 16 }}>
          {[
            { key: "gymDone", label: "🏋️ Gym done" },
            { key: "proteinHit", label: "🥩 Protein 160g+" },
          ].map(({ key, label }) => (
            <label key={key} style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: 13, color: T.text }}>
              <input
                type="checkbox"
                style={{ width: 16, height: 16, accentColor: T.gym }}
                checked={!!form[key as keyof DailyLogEntry]}
                onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.checked }))}
              />
              {label}
            </label>
          ))}
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 13, color: T.text }}>💻 DevOps hours:</span>
            <input
              type="number" step="0.5" min="0" max="16" placeholder="0"
              value={form.devHours || ""}
              onChange={(e) => setForm((f) => ({ ...f, devHours: parseFloat(e.target.value) || 0 }))}
              style={{ width: 70 }}
            />
          </div>
        </div>

        {/* Notes */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: T.textMuted, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>Daily Notes</div>
          <textarea
            placeholder="How was your gym session? How did the DevOps study go? Any wins or struggles today?"
            value={form.note}
            onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
            style={{ minHeight: 90 }}
          />
        </div>

        <Btn color={T.gym} onClick={saveLog}>💾 Save Today's Log</Btn>
      </Card>

      {/* Gym Heatmap */}
      <Card>
        <CardTitle dot={T.gym}>Gym Attendance — Last 12 Weeks</CardTitle>
        <div className="heatmap" style={{ marginBottom: 8 }}>
          {heatmapDays.map((d) => (
            <div
              key={d.key}
              className={`heatmap__cell ${d.gymDone ? "heatmap__cell--4" : ""}`}
              title={`${d.key}: ${d.gymDone ? "✅ Gym" : "Rest"}`}
            />
          ))}
        </div>
        <div style={{ fontSize: 11, color: T.textMuted }}>
          Orange = gym session logged · Grey = rest day
        </div>
      </Card>

      {/* Log History */}
      {allLogs.length > 0 && (
        <Card>
          <CardTitle dot={T.dev}>Log History</CardTitle>
          <div style={{ overflowX: "auto" }}>
            <table className="data-table">
              <thead>
                <tr>
                  {["Date", "Mood", "Energy", "Gym", "Protein", "DevOps hrs", "Note"].map((h) => <th key={h}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {allLogs.slice(0, 30).map(([date, log]) => (
                  <tr key={date}>
                    <td style={{ fontFamily: "JetBrains Mono", fontSize: 11, color: T.textDim }}>{date}</td>
                    <td style={{ fontSize: 16 }}>{log.mood ? MOOD_EMOJIS[log.mood - 1] : "—"}</td>
                    <td style={{ fontSize: 16 }}>{log.energy ? ENERGY_EMOJIS[log.energy - 1] : "—"}</td>
                    <td>{log.gymDone ? <span style={{ color: T.green }}>✅</span> : <span style={{ color: T.textMuted }}>—</span>}</td>
                    <td>{log.proteinHit ? <span style={{ color: T.green }}>✅</span> : <span style={{ color: T.textMuted }}>—</span>}</td>
                    <td style={{ fontFamily: "JetBrains Mono", color: log.devHours >= 6 ? T.green : T.gold }}>{log.devHours || "—"}h</td>
                    <td style={{ fontSize: 12, color: T.textDim, maxWidth: 250 }}>
                      {log.note?.slice(0, 70)}{(log.note?.length ?? 0) > 70 ? "..." : ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
};
