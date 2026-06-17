import { useState } from "react";
import type { AppData } from "./types";

const STORAGE_KEY = "transform_v2";

const DEFAULT_STATE: AppData = {
  weights: [],
  gymDays: 0,
  gymStreak: 0,
  proteinStreak: 0,
  devStreak: 0,
  lastGymDate: null,
  todayChecks: {},
  devChecks: {},
  devStudyLog: {},
  meals: [],
  measurements: [],
  photos: [],
  dailyLogs: {},
  prLog: {},
  workoutSessions: {},
  achievements: [],
  quickWeight: "",
  quickProtein: "",
  quickCals: "",
  quickDevHrs: "",
};

export function useStore() {
  const [data, setDataRaw] = useState<AppData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...DEFAULT_STATE, ...JSON.parse(saved) } : DEFAULT_STATE;
    } catch {
      return DEFAULT_STATE;
    }
  });

  const setData = (updater: AppData | ((prev: AppData) => AppData)) => {
    setDataRaw((prev) => {
      const next =
        typeof updater === "function" ? updater(prev) : { ...prev, ...updater };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* quota exceeded */
      }
      return next;
    });
  };

  const clearAll = () => {
    localStorage.removeItem(STORAGE_KEY);
    setDataRaw(DEFAULT_STATE);
  };

  const exportData = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `transform_backup_${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return { data, setData, clearAll, exportData };
}
