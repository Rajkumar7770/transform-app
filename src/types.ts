// ─── Types ────────────────────────────────────────────────────────────────────
export interface Exercise {
  name: string;
  muscle: string;
  current: number;
  target: number;
  sets: number;
  reps: string;
  rest: number;
  note: string;
  imbalance?: boolean;
}

export interface RoadmapTopic {
  day: number;
  topic: string;
  practice: string;
  project: boolean;
}

export interface RoadmapPhase {
  phase: number;
  title: string;
  color: string;
  weeks: string;
  topics: RoadmapTopic[];
}

export interface Food {
  name: string;
  cal: number;
  protein: number;
  meal: string;
}

export interface MealEntry extends Food {
  id: number;
}

export interface WeightEntry {
  date: string;
  val: number;
}

export interface Measurement {
  date: string;
  chest: number;
  waist: number;
  hips: number;
  leftArm: number;
  rightArm: number;
  leftThigh: number;
  rightThigh: number;
  bodyFat?: number;
}

export interface PhotoEntry {
  date: string;
  url: string;
  label: string;
}

export interface DailyLogEntry {
  mood: number;
  energy: number;
  note: string;
  gymDone: boolean;
  proteinHit: boolean;
  devHours: number;
}

export interface PREntry {
  date: string;
  weight: number;
}

export interface WorkoutSession {
  day: string;
  exercises: Record<string, number>;
  completed: boolean;
}

export interface DevStudyLog {
  hours: number;
  notes: string;
  topicsDone: string[];
  projectLink?: string;
}

export interface AppData {
  weights: WeightEntry[];
  gymDays: number;
  gymStreak: number;
  proteinStreak: number;
  devStreak: number;
  lastGymDate: string | null;
  todayChecks: Record<string, boolean>;
  devChecks: Record<string, boolean>;
  devStudyLog: Record<string, DevStudyLog>;
  meals: MealEntry[];
  measurements: Measurement[];
  photos: PhotoEntry[];
  dailyLogs: Record<string, DailyLogEntry>;
  prLog: Record<string, PREntry[]>;
  workoutSessions: Record<string, WorkoutSession>;
  achievements: string[];
  quickWeight: string;
  quickProtein: string;
  quickCals: string;
  quickDevHrs: string;
}

export interface Lift {
  name: string;
  baseline: number;
  m2: number;
  m4: number;
  icon: string;
}

export interface Achievement {
  id: string;
  icon: string;
  title: string;
  desc: string;
  condition: (d: AppData) => boolean;
}

export type NavId =
  | "dashboard"
  | "workout"
  | "strength"
  | "diet"
  | "body"
  | "photos"
  | "devops"
  | "daily";
