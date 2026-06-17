import React, { useState } from "react";
import {
  LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine,
} from "recharts";
import { T } from "../tokens";
import { Card, CardTitle, StatBox, Btn, Input } from "../components/ui";
import type { AppData, Measurement } from "../types";

const MEASURE_FIELDS: { key: keyof Omit<Measurement, "date">; label: string; unit: string }[] = [
  { key: "chest",      label: "Chest",       unit: "cm" },
  { key: "waist",      label: "Waist",       unit: "cm" },
  { key: "hips",       label: "Hips",        unit: "cm" },
  { key: "leftArm",    label: "Left Arm",    unit: "cm" },
  { key: "rightArm",   label: "Right Arm",   unit: "cm" },
  { key: "leftThigh",  label: "Left Thigh",  unit: "cm" },
  { key: "rightThigh", label: "Right Thigh", unit: "cm" },
  { key: "bodyFat",    label: "Body Fat %",  unit: "%" },
];

interface Props { data: AppData; setData: (u: AppData | ((p: AppData) => AppData)) => void; }

const emptyMeasure = (): Omit<Measurement, "date"> => ({
  chest: 0, waist: 0, hips: 0, leftArm: 0, rightArm: 0, leftThigh: 0, rightThigh: 0, bodyFat: 0,
});

export const Body: React.FC<Props> = ({ data, setData }) => {
  const [form, setForm] = useState<Omit<Measurement, "date">>(emptyMeasure());
  const [weightInput, setWeightInput] = useState("");

  const wt = data.weights;
  const currentWt = wt.length ? wt[wt.length - 1].val : 83;
  const lost = +(83 - currentWt).toFixed(1);
  const bmi = +(currentWt / (1.73 * 1.73)).toFixed(1); // Assuming 173cm height

  const measurements = data.measurements;
  const latest = measurements[measurements.length - 1];
  const prev    = measurements[measurements.length - 2];

  const saveMeasurement = () => {
    const todayStr = new Date().toISOString().split("T")[0];
    setData((d) => ({
      ...d,
      measurements: [...d.measurements, { ...form, date: todayStr }],
    }));
    setForm(emptyMeasure());
  };

  const logWeight = () => {
    const val = parseFloat(weightInput);
    if (!val) return;
    const todayStr = new Date().toISOString().split("T")[0];
    setData((d) => ({ ...d, weights: [...d.weights, { date: todayStr, val }] }));
    setWeightInput("");
  };

  const chartData = wt.slice(-60).map((w) => ({ date: w.date.slice(5), kg: w.val }));

  const delta = (field: keyof Omit<Measurement, "date">): string => {
    if (!latest || !prev) return "—";
    const diff = (latest[field] ?? 0) - (prev[field] ?? 0);
    if (!diff) return "—";
    return `${diff > 0 ? "+" : ""}${diff.toFixed(1)}`;
  };

  return (
    <div className="animate-fade-in">
      <div className="section-header">
        <div className="section-header__title">Body Composition</div>
        <div className="section-header__sub">Track weight, measurements, and body fat % monthly</div>
      </div>

      <div className="grid-4" style={{ marginBottom: 16 }}>
        <StatBox label="Current Weight" value={`${currentWt.toFixed(1)} kg`} sub="Start: 83 kg" color={T.gym} />
        <StatBox label="Total Lost"     value={`${lost} kg`}                  sub="Goal: 8–10 kg" color={T.green} />
        <StatBox label="BMI"            value={bmi}                            sub="Healthy: 18.5–24.9" color={bmi > 25 ? T.gold : T.green} />
        <StatBox label="Measurements"   value={measurements.length}            sub="logged sessions" color={T.dev} />
      </div>

      <div className="grid-2">
        {/* Weight Chart */}
        <Card>
          <CardTitle dot={T.gym}>Weight Trend (kg)</CardTitle>
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            <input
              type="number" step="0.1" placeholder="Today's weight (kg)"
              value={weightInput}
              onChange={(e) => setWeightInput(e.target.value)}
              style={{ flex: 1 }}
            />
            <Btn color={T.gym} onClick={logWeight}>Log</Btn>
          </div>
          {chartData.length > 1 ? (
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
                <XAxis dataKey="date" tick={{ fill: T.textMuted, fontSize: 9 }} />
                <YAxis domain={["auto", "auto"]} tick={{ fill: T.textMuted, fontSize: 10 }} width={36} />
                <Tooltip contentStyle={{ background: T.surface2, border: `1px solid ${T.border}`, borderRadius: 10 }} />
                <ReferenceLine y={75} stroke={T.green} strokeDasharray="4 4" label={{ value: "Goal 75", fill: T.green, fontSize: 10 }} />
                <Line type="monotone" dataKey="kg" stroke={T.gym} strokeWidth={2.5} dot={{ fill: T.gym, r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ height: 200, display: "flex", alignItems: "center", justifyContent: "center", color: T.textMuted, fontSize: 13 }}>
              Log at least 2 weights to see trend 📉
            </div>
          )}
        </Card>

        {/* Measurement form */}
        <Card>
          <CardTitle dot={T.dev}>Log Monthly Measurements</CardTitle>
          <div className="measure-grid">
            {MEASURE_FIELDS.map((f) => (
              <Input
                key={f.key}
                label={`${f.label} (${f.unit})`}
                type="number"
                step="0.1"
                placeholder="0"
                value={(form[f.key] as number) || ""}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, [f.key]: parseFloat(e.target.value) || 0 }))
                }
              />
            ))}
          </div>
          <Btn color={T.dev} full style={{ marginTop: 12 }} onClick={saveMeasurement}>
            Save Measurements
          </Btn>
        </Card>
      </div>

      {/* Measurement History */}
      {measurements.length > 0 && (
        <Card>
          <CardTitle dot={T.green}>Measurement History & Deltas</CardTitle>
          <div style={{ overflowX: "auto" }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  {MEASURE_FIELDS.map((f) => <th key={f.key}>{f.label}</th>)}
                </tr>
              </thead>
              <tbody>
                {[...measurements].reverse().map((m, i) => (
                  <tr key={i}>
                    <td style={{ fontFamily: "JetBrains Mono", fontSize: 11, color: T.textDim }}>{m.date}</td>
                    {MEASURE_FIELDS.map((f) => {
                      const val = m[f.key];
                      const d = i === 0 ? delta(f.key) : null;
                      return (
                        <td key={f.key} style={{ fontFamily: "JetBrains Mono", color: T.text }}>
                          {val ? `${val} ${f.unit}` : "—"}
                          {d && d !== "—" && (
                            <span style={{ fontSize: 10, marginLeft: 4, color: d.startsWith("+") ? T.red : T.green }}>
                              {d}
                            </span>
                          )}
                        </td>
                      );
                    })}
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
