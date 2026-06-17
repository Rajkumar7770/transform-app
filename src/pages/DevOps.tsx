import React, { useState } from "react";
import { T } from "../tokens";
import { Card, CardTitle, StatBox, ProgressBar, Btn, Alert, Badge } from "../components/ui";
import { DEVOPS_ROADMAP } from "../data/constants";
import type { AppData, DevStudyLog } from "../types";

interface Props { data: AppData; setData: (u: AppData | ((p: AppData) => AppData)) => void; }

export const DevOps: React.FC<Props> = ({ data, setData }) => {
  const [expanded, setExpanded] = useState<number | null>(1);
  const [activeDayLog, setActiveDayLog] = useState<string | null>(null);
  const [logInputs, setLogInputs] = useState<Record<string, Partial<DevStudyLog>>>({});

  const devChecks = data.devChecks;
  const devStudyLog = data.devStudyLog;
  const todayStr = new Date().toISOString().split("T")[0];

  const totalTopics = DEVOPS_ROADMAP.reduce((a, p) => a + p.topics.length, 0);
  const totalDone   = Object.values(devChecks).filter(Boolean).length;
  const totalPct    = Math.round((totalDone / totalTopics) * 100);

  // Total hours studied
  const totalHours = Object.values(devStudyLog).reduce((a, l) => a + (l.hours ?? 0), 0);

  // Today's study hours
  const todayLog = devStudyLog[todayStr];
  const todayHours = todayLog?.hours ?? 0;

  const toggleTopic = (phaseKey: string) => {
    setData((d) => ({ ...d, devChecks: { ...d.devChecks, [phaseKey]: !d.devChecks[phaseKey] } }));
  };

  const getTopicKey = (phase: number, day: number) => `p${phase}_d${day}`;

  const saveDayLog = (dateKey: string) => {
    const input = logInputs[dateKey] ?? {};
    setData((d) => ({
      ...d,
      devStudyLog: {
        ...d.devStudyLog,
        [dateKey]: {
          hours: input.hours ?? 0,
          notes: input.notes ?? "",
          topicsDone: input.topicsDone ?? [],
          projectLink: input.projectLink ?? "",
        },
      },
      devStreak: (input.hours ?? 0) >= 4 ? d.devStreak + 1 : d.devStreak,
    }));
    setActiveDayLog(null);
  };

  const getLogForDate = (dateKey: string): Partial<DevStudyLog> =>
    logInputs[dateKey] ?? devStudyLog[dateKey] ?? {};

  const updateLogInput = (dateKey: string, field: keyof DevStudyLog, value: string | number) => {
    setLogInputs((prev) => ({
      ...prev,
      [dateKey]: { ...prev[dateKey], [field]: value },
    }));
  };

  // Heatmap: last 8 weeks of study activity
  const heatmapDays = Array.from({ length: 56 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (55 - i));
    const key = d.toISOString().split("T")[0];
    const log = devStudyLog[key];
    const hrs = log?.hours ?? 0;
    const level = hrs === 0 ? 0 : hrs < 3 ? 1 : hrs < 5 ? 2 : hrs < 7 ? 3 : 4;
    return { key, date: d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }), level, hrs };
  });

  return (
    <div className="animate-fade-in">
      <div className="section-header">
        <div className="section-header__title">DevOps Roadmap</div>
        <div className="section-header__sub">6-phase structured path · Linux → Docker → Compose → CI/CD → AWS → K8s + Terraform</div>
      </div>

      {/* Top stats */}
      <div className="grid-4" style={{ marginBottom: 16 }}>
        <StatBox label="Topics Done"    value={`${totalDone}/${totalTopics}`} sub={`${totalPct}% complete`}   color={T.dev} />
        <StatBox label="Hours Studied"  value={`${totalHours}h`}              sub="total logged"              color={T.gym} />
        <StatBox label="Today"          value={`${todayHours}h`}              sub="study hours logged"        color={todayHours >= 6 ? T.green : T.gold} />
        <StatBox label="DevOps Streak"  value={`${data.devStreak}d`}          sub="consecutive days ≥4h"     color={T.purple} />
      </div>

      {/* Study heatmap */}
      <Card>
        <CardTitle dot={T.dev}>Study Activity Heatmap (last 8 weeks)</CardTitle>
        <div style={{ marginBottom: 8 }}>
          <div className="heatmap">
            {heatmapDays.map((d) => (
              <div
                key={d.key}
                className={`heatmap__cell heatmap__cell--${d.level}`}
                title={`${d.date}: ${d.hrs}h studied`}
              />
            ))}
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, fontSize: 11, color: T.textMuted, alignItems: "center", marginTop: 8 }}>
          <span>Less</span>
          {[0,1,2,3,4].map((l) => (
            <div key={l} className={`heatmap__cell heatmap__cell--${l}`} style={{ width: 12, height: 12 }} />
          ))}
          <span>More (4h+ = bright)</span>
        </div>
      </Card>

      {/* Today's Study Log Card */}
      <Card accent={T.dev}>
        <CardTitle dot={T.dev}>Today's Study Log — {todayStr}</CardTitle>
        <div className="grid-2" style={{ gap: 12, marginBottom: 12 }}>
          <div className="field">
            <label>Hours Studied Today</label>
            <input
              type="number" step="0.5" min="0" max="16" placeholder="e.g. 6"
              value={getLogForDate(todayStr).hours ?? todayLog?.hours ?? ""}
              onChange={(e) => updateLogInput(todayStr, "hours", parseFloat(e.target.value) || 0)}
            />
          </div>
          <div className="field">
            <label>Project / Repo Link (optional)</label>
            <input
              type="url" placeholder="https://github.com/..."
              value={getLogForDate(todayStr).projectLink ?? todayLog?.projectLink ?? ""}
              onChange={(e) => updateLogInput(todayStr, "projectLink", e.target.value)}
            />
          </div>
        </div>
        <div className="field" style={{ marginBottom: 12 }}>
          <label>Notes / What you learned today</label>
          <textarea
            placeholder="e.g. Set up Nginx on EC2, learned about reverse proxy, tested port 80 routing..."
            value={getLogForDate(todayStr).notes ?? todayLog?.notes ?? ""}
            onChange={(e) => updateLogInput(todayStr, "notes", e.target.value)}
            style={{ minHeight: 80 }}
          />
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <Btn color={T.dev} onClick={() => saveDayLog(todayStr)}>💾 Save Today's Log</Btn>
          {todayLog && (
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: T.green }}>
              ✅ Saved: {todayLog.hours}h · {todayLog.notes?.slice(0, 40)}{(todayLog.notes?.length ?? 0) > 40 ? "..." : ""}
            </div>
          )}
        </div>
        {(getLogForDate(todayStr).hours ?? 0) >= 6 && (
          <Alert type="success" style={{ marginTop: 12 }}>
            🔥 <strong>6+ hours hit!</strong> DevOps streak maintained. You're building real-world skills every day.
          </Alert>
        )}
        {(getLogForDate(todayStr).hours ?? 0) > 0 && (getLogForDate(todayStr).hours ?? 0) < 6 && (
          <Alert type="warn" style={{ marginTop: 12 }}>
            ⚡ {6 - (getLogForDate(todayStr).hours ?? 0)} more hours to hit your 6h daily goal.
          </Alert>
        )}
      </Card>

      {/* Phase Cards */}
      <div style={{ marginTop: 8 }}>
        {DEVOPS_ROADMAP.map((phase) => {
          const done = phase.topics.filter((t) => devChecks[getTopicKey(phase.phase, t.day)]).length;
          const pct  = Math.round((done / phase.topics.length) * 100);
          const isOpen = expanded === phase.phase;

          return (
            <div key={phase.phase} className="devops-phase">
              {/* Phase Header */}
              <div
                className="devops-phase__header"
                style={{ background: phase.color + "18" }}
                onClick={() => setExpanded(isOpen ? null : phase.phase)}
              >
                <div className="devops-phase__phase-num" style={{ background: phase.color + "30", color: phase.color }}>
                  P{phase.phase}
                </div>
                <div style={{ flex: 1 }}>
                  <div className="devops-phase__title">{phase.title}</div>
                  <div style={{ fontSize: 11, color: T.textMuted, marginTop: 2 }}>{phase.weeks}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ minWidth: 100 }}>
                    <ProgressBar pct={pct} color={phase.color} height={5} />
                    <div style={{ fontSize: 10, color: T.textMuted, marginTop: 3, textAlign: "right" }}>
                      {done}/{phase.topics.length} topics
                    </div>
                  </div>
                  <div className="devops-phase__progress" style={{ color: phase.color }}>{pct}%</div>
                  <div className={`devops-phase__chevron ${isOpen ? "devops-phase__chevron--open" : ""}`}>▼</div>
                </div>
              </div>

              {/* Phase Body */}
              {isOpen && (
                <div className="devops-phase__body">
                  {phase.topics.map((topic) => {
                    const topicKey = getTopicKey(phase.phase, topic.day);
                    const isDone  = !!devChecks[topicKey];
                    const logKey  = `${phase.phase}_${topic.day}`;
                    const isLogging = activeDayLog === logKey;
                    const topicStudyLog = devStudyLog[logKey];

                    return (
                      <div key={topic.day}>
                        <div className="devops-phase__topic">
                          {/* Checkbox */}
                          <div
                            className={`devops-phase__topic-check ${isDone ? "devops-phase__topic-check--done" : ""} ${topic.project ? "devops-phase__topic-check--project" : ""}`}
                            onClick={() => toggleTopic(topicKey)}
                            title={isDone ? "Mark incomplete" : "Mark complete"}
                          >
                            {isDone ? "✓" : topic.project ? "★" : ""}
                          </div>

                          {/* Content */}
                          <div className="devops-phase__topic-content">
                            <div style={{ display: "flex", alignItems: "flex-start", gap: 8, flexWrap: "wrap" }}>
                              <div className="devops-phase__topic-day">Day {topic.day}</div>
                              <div
                                className="devops-phase__topic-name"
                                style={{ color: isDone ? T.textMuted : T.text, textDecoration: isDone ? "line-through" : "none" }}
                              >
                                {topic.topic}
                              </div>
                              {topic.project && <Badge color={T.gold}>📦 Project</Badge>}
                            </div>
                            <div className="devops-phase__topic-practice">
                              Practice: {topic.practice}
                            </div>

                            {/* Saved log preview */}
                            {topicStudyLog && !isLogging && (
                              <div style={{ marginTop: 6, padding: "6px 10px", background: T.surface3, borderRadius: 6, fontSize: 11, color: T.textDim }}>
                                📝 {topicStudyLog.hours}h studied · {topicStudyLog.notes?.slice(0, 60)}{(topicStudyLog.notes?.length ?? 0) > 60 ? "..." : ""}
                                {topicStudyLog.projectLink && (
                                  <a href={topicStudyLog.projectLink} target="_blank" rel="noreferrer"
                                    style={{ color: T.dev, marginLeft: 8, textDecoration: "none" }}>🔗 Link</a>
                                )}
                              </div>
                            )}
                          </div>

                          {/* Log button */}
                          <div style={{ flexShrink: 0 }}>
                            <Btn
                              small
                              ghost
                              style={{ fontSize: 11, padding: "4px 10px" }}
                              onClick={() => setActiveDayLog(isLogging ? null : logKey)}
                            >
                              {isLogging ? "Close" : topicStudyLog ? "✎ Edit Log" : "+ Log"}
                            </Btn>
                          </div>
                        </div>

                        {/* Inline study log form */}
                        {isLogging && (
                          <div className="devops-phase__study-log">
                            <div className="grid-2" style={{ gap: 10, marginBottom: 8 }}>
                              <div>
                                <label>Hours Studied</label>
                                <input
                                  type="number" step="0.5" min="0" placeholder="e.g. 3"
                                  value={getLogForDate(logKey).hours ?? topicStudyLog?.hours ?? ""}
                                  onChange={(e) => updateLogInput(logKey, "hours", parseFloat(e.target.value) || 0)}
                                />
                              </div>
                              <div>
                                <label>Project / Repo Link</label>
                                <input
                                  type="url" placeholder="https://github.com/..."
                                  value={getLogForDate(logKey).projectLink ?? topicStudyLog?.projectLink ?? ""}
                                  onChange={(e) => updateLogInput(logKey, "projectLink", e.target.value)}
                                />
                              </div>
                            </div>
                            <label>Notes</label>
                            <textarea
                              placeholder="What did you learn? Any blockers? Commands used?"
                              value={getLogForDate(logKey).notes ?? topicStudyLog?.notes ?? ""}
                              onChange={(e) => updateLogInput(logKey, "notes", e.target.value)}
                            />
                            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                              <Btn small color={phase.color} onClick={() => saveDayLog(logKey)}>
                                💾 Save
                              </Btn>
                              {!isDone && (
                                <Btn small color={T.green} onClick={() => { toggleTopic(topicKey); saveDayLog(logKey); }}>
                                  ✓ Mark Done + Save
                                </Btn>
                              )}
                              <Btn small ghost onClick={() => setActiveDayLog(null)}>Cancel</Btn>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {/* Phase summary */}
                  <div style={{ marginTop: 14, padding: 12, background: phase.color + "10", borderRadius: 10, border: `1px solid ${phase.color}30` }}>
                    <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                      <div style={{ fontSize: 12, color: phase.color, fontWeight: 700 }}>
                        Phase {phase.phase} — {pct}% Complete
                      </div>
                      <div style={{ display: "flex", gap: 8 }}>
                        {pct === 100
                          ? <Badge color={T.green}>✅ Phase Complete!</Badge>
                          : <Badge color={phase.color}>{phase.topics.length - done} topics remaining</Badge>
                        }
                        <Badge color={T.textMuted}>{phase.weeks}</Badge>
                      </div>
                    </div>
                    <ProgressBar pct={pct} color={phase.color} height={6} />
                    <div style={{ fontSize: 11, color: T.textMuted, marginTop: 6 }}>
                      {done === 0
                        ? "Not started yet — click any topic checkbox to begin!"
                        : done === phase.topics.length
                        ? "All topics complete. Move to next phase! 🚀"
                        : `${done} of ${phase.topics.length} topics done. Keep pushing!`}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Recent study logs */}
      {Object.keys(devStudyLog).length > 0 && (
        <Card style={{ marginTop: 16 }}>
          <CardTitle dot={T.dev}>Study History</CardTitle>
          <div style={{ overflowX: "auto" }}>
            <table className="data-table">
              <thead>
                <tr>
                  {["Date", "Hours", "Notes", "Project Link"].map((h) => <th key={h}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {Object.entries(devStudyLog)
                  .sort(([a], [b]) => b.localeCompare(a))
                  .slice(0, 20)
                  .map(([key, log]) => (
                    <tr key={key}>
                      <td style={{ fontFamily: "JetBrains Mono", fontSize: 11, color: T.textDim }}>{key}</td>
                      <td>
                        <Badge color={log.hours >= 6 ? T.green : log.hours >= 4 ? T.gold : T.red}>
                          {log.hours}h
                        </Badge>
                      </td>
                      <td style={{ fontSize: 12, color: T.textDim, maxWidth: 300 }}>
                        {log.notes?.slice(0, 80)}{(log.notes?.length ?? 0) > 80 ? "..." : ""}
                      </td>
                      <td>
                        {log.projectLink
                          ? <a href={log.projectLink} target="_blank" rel="noreferrer" style={{ color: T.dev, fontSize: 12 }}>🔗 View</a>
                          : <span style={{ color: T.textMuted, fontSize: 11 }}>—</span>
                        }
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
