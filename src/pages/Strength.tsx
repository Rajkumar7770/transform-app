import React, { useState } from "react";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, Legend,
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
} from "recharts";
import { T } from "../tokens";
import { Card, CardTitle, StatBox, ProgressBar, Btn } from "../components/ui";
import { LIFTS } from "../data/constants";
import type { AppData, PREntry } from "../types";

interface Props { data: AppData; setData: (u: AppData | ((p: AppData) => AppData)) => void; }

export const Strength: React.FC<Props> = ({ data, setData }) => {
  const [current, setCurrent] = useState<Record<string, string>>({});

  const savePRs = () => {
    const todayStr = new Date().toISOString().split("T")[0];
    setData((d) => {
      const newLog = { ...d.prLog };
      Object.entries(current).forEach(([name, val]) => {
        const wVal = parseFloat(val);
        if (!wVal) return;
        const existing: PREntry[] = newLog[name] ?? [];
        newLog[name] = [...existing, { date: todayStr, weight: wVal }];
      });
      return { ...d, prLog: newLog };
    });
    setCurrent({});
  };

  const getBest = (name: string): number => {
    const entries = data.prLog[name];
    if (!entries?.length) return LIFTS.find((l) => l.name === name)?.baseline ?? 0;
    return Math.max(...entries.map((e) => e.weight));
  };

  const radarData = LIFTS.map((l) => ({
    subject: l.name.split(" ")[0],
    Baseline: l.baseline,
    Current: getBest(l.name),
    Target: l.m4,
  }));

  const selectedLift = LIFTS[0].name;
  const prHistory = data.prLog[selectedLift] ?? [];
  const chartData = prHistory.map((e) => ({ date: e.date.slice(5), kg: e.weight }));

  return (
    <div className="animate-fade-in">
      <div className="section-header">
        <div className="section-header__title">Strength Tracker</div>
        <div className="section-header__sub">Log your best lifts. Watch the numbers grow over 4 months.</div>
      </div>

      <div className="grid-4" style={{ marginBottom: 16 }}>
        {LIFTS.slice(0, 4).map((l) => {
          const best = getBest(l.name);
          const gain = +(best - l.baseline).toFixed(1);
          return <StatBox key={l.name} label={l.name} value={`${best} kg`} sub={gain > 0 ? `+${gain} kg gained` : "Baseline"} color={T.gym} />;
        })}
      </div>

      <div className="grid-2">
        {/* Lift Table */}
        <Card>
          <CardTitle dot={T.gym}>Strength Baseline vs Targets</CardTitle>
          <div style={{ overflowX: "auto" }}>
            <table className="data-table">
              <thead>
                <tr>
                  {["Exercise", "June (Baseline)", "Month 2", "Month 4 Target", "Today's Best"].map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {LIFTS.map((l, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 700 }}>{l.icon} {l.name}</td>
                    <td style={{ fontFamily: "JetBrains Mono", color: T.gym, fontWeight: 700 }}>{l.baseline} kg</td>
                    <td style={{ fontFamily: "JetBrains Mono", color: T.dev }}>{l.m2} kg</td>
                    <td style={{ fontFamily: "JetBrains Mono", color: T.green }}>{l.m4} kg</td>
                    <td>
                      <input type="number" placeholder="kg"
                        style={{ width: 80, padding: "5px 8px", fontSize: 12 }}
                        value={current[l.name] ?? ""}
                        onChange={(e) => setCurrent((c) => ({ ...c, [l.name]: e.target.value }))} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Btn color={T.gym} style={{ marginTop: 12 }} onClick={savePRs}>💾 Save PRs</Btn>
        </Card>

        <div>
          {/* Radar */}
          <Card>
            <CardTitle dot={T.dev}>Strength Radar</CardTitle>
            <ResponsiveContainer width="100%" height={270}>
              <RadarChart data={radarData}>
                <PolarGrid stroke={T.border} />
                <PolarAngleAxis dataKey="subject" tick={{ fill: T.textMuted, fontSize: 10 }} />
                <Radar name="Baseline" dataKey="Baseline" stroke={T.dev} fill={T.dev} fillOpacity={0.15} strokeWidth={2} />
                <Radar name="Current"  dataKey="Current"  stroke={T.gym} fill={T.gym} fillOpacity={0.22} strokeWidth={2} />
                <Radar name="Month 4" dataKey="Target"   stroke={T.green} fill={T.green} fillOpacity={0.08} strokeWidth={1} strokeDasharray="4 4" />
                <Legend wrapperStyle={{ fontSize: 11, color: T.textDim }} />
              </RadarChart>
            </ResponsiveContainer>
          </Card>

          {/* PR Progress bars */}
          <Card>
            <CardTitle dot={T.green}>Progress to Month-4 Target</CardTitle>
            {LIFTS.slice(0, 6).map((l) => {
              const best = getBest(l.name);
              const pct = Math.min(100, ((best - l.baseline) / (l.m4 - l.baseline)) * 100);
              return (
                <div key={l.name} style={{ marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: 12, color: T.text }}>{l.name}</span>
                    <span style={{ fontFamily: "JetBrains Mono", fontSize: 12, color: T.gym }}>{best} / {l.m4} kg</span>
                  </div>
                  <ProgressBar pct={pct} color={T.gym} />
                </div>
              );
            })}
          </Card>
        </div>
      </div>

      {/* PR History Chart */}
      {chartData.length > 1 && (
        <Card>
          <CardTitle dot={T.gym}>Bench Press History</CardTitle>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
              <XAxis dataKey="date" tick={{ fill: T.textMuted, fontSize: 10 }} />
              <YAxis domain={["auto", "auto"]} tick={{ fill: T.textMuted, fontSize: 10 }} width={38} />
              <Tooltip contentStyle={{ background: T.surface2, border: `1px solid ${T.border}`, borderRadius: 10 }} />
              <Line type="monotone" dataKey="kg" stroke={T.gym} strokeWidth={2.5} dot={{ fill: T.gym, r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      )}
    </div>
  );
};
