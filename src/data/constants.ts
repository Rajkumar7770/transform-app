import type {
  Exercise,
  RoadmapPhase,
  Food,
  Lift,
  Achievement,
  AppData,
} from "../types";

export const EXERCISES: Record<string, Exercise[]> = {
  pushA: [
    { name: "Barbell Bench Press", muscle: "Chest", current: 40, target: 42.5, sets: 4, reps: "6–8", rest: 90, note: "Control descent 3s. Weaker side first.", imbalance: true },
    { name: "Incline DB Press", muscle: "Upper Chest", current: 18, target: 20, sets: 3, reps: "10", rest: 75, note: "30–35° incline. Weaker side first.", imbalance: true },
    { name: "Cable Chest Fly", muscle: "Chest", current: 12, target: 14, sets: 3, reps: "12", rest: 60, note: "Extra set on weaker side.", imbalance: true },
    { name: "Seated DB Shoulder Press", muscle: "Shoulders", current: 24, target: 26, sets: 4, reps: "8", rest: 90, note: "Slight forward lean. Core braced." },
    { name: "Lateral Raises", muscle: "Side Delt", current: 6, target: 7, sets: 3, reps: "12–15", rest: 60, note: "Slow & controlled." },
    { name: "Triceps Cable Pushdown", muscle: "Triceps", current: 25, target: 27.5, sets: 3, reps: "12", rest: 60, note: "Elbows locked at sides." },
    { name: "Overhead Triceps Extension", muscle: "Triceps", current: 12, target: 14, sets: 3, reps: "12", rest: 60, note: "Don't flare elbows." },
  ],
  pullA: [
    { name: "Conventional Deadlift", muscle: "Back/Hamstrings", current: 100, target: 105, sets: 4, reps: "5", rest: 120, note: "Flat back. Drive hips forward." },
    { name: "Lat Pulldown (Wide)", muscle: "Lats", current: 45, target: 47.5, sets: 4, reps: "8–10", rest: 90, note: "Full stretch at top." },
    { name: "Seated Cable Row", muscle: "Mid Back", current: 45, target: 47.5, sets: 3, reps: "10", rest: 75, note: "Squeeze shoulder blades." },
    { name: "Single Arm DB Row", muscle: "Lats/Rhomboids", current: 20, target: 22, sets: 3, reps: "10 each", rest: 60, note: "Pull elbow to hip." },
    { name: "Face Pulls", muscle: "Rear Delt", current: 12, target: 14, sets: 3, reps: "15", rest: 60, note: "Pull to forehead. Form > weight." },
    { name: "Barbell Bicep Curl", muscle: "Biceps", current: 17.5, target: 20, sets: 3, reps: "10", rest: 60, note: "No swinging." },
    { name: "Hammer Curl", muscle: "Brachialis", current: 10, target: 12, sets: 3, reps: "12", rest: 60, note: "Neutral grip." },
  ],
  legsA: [
    { name: "Barbell Back Squat", muscle: "Quads/Glutes", current: 50, target: 55, sets: 4, reps: "6–8", rest: 120, note: "Depth to parallel." },
    { name: "Leg Press", muscle: "Quads", current: 160, target: 170, sets: 4, reps: "10", rest: 90, note: "Don't lock knees." },
    { name: "Romanian Deadlift", muscle: "Hamstrings", current: 70, target: 75, sets: 3, reps: "10", rest: 90, note: "Hinge at hips." },
    { name: "Leg Extension", muscle: "Quads", current: 35, target: 40, sets: 3, reps: "12", rest: 60, note: "Squeeze at top." },
    { name: "Leg Curl", muscle: "Hamstrings", current: 30, target: 35, sets: 3, reps: "12", rest: 60, note: "Hold 1s at peak." },
    { name: "Walking Lunges", muscle: "Quads/Glutes", current: 0, target: 5, sets: 3, reps: "12 each", rest: 60, note: "Long stride." },
    { name: "Standing Calf Raise", muscle: "Calves", current: 50, target: 55, sets: 4, reps: "15–20", rest: 45, note: "Full range." },
  ],
};

export const MEAL_FOODS: Food[] = [
  { name: "Chicken breast 200g", cal: 330, protein: 62, meal: "Dinner" },
  { name: "Eggs × 4 whole", cal: 300, protein: 28, meal: "Pre-Gym" },
  { name: "Soya chunks 100g dry", cal: 340, protein: 52, meal: "Post-Gym" },
  { name: "Oats 80g dry", cal: 290, protein: 14, meal: "Pre-Gym" },
  { name: "Curd/Dahi 200g", cal: 120, protein: 14, meal: "Snack" },
  { name: "Kidney beans 200g", cal: 420, protein: 30, meal: "Lunch" },
  { name: "Chana chickpeas 200g", cal: 340, protein: 28, meal: "Post-Gym" },
  { name: "Tofu 200g", cal: 180, protein: 34, meal: "Any" },
  { name: "Rice 180g cooked", cal: 240, protein: 4, meal: "Lunch" },
  { name: "Whey protein scoop", cal: 120, protein: 25, meal: "Post-Gym" },
];

export const DEVOPS_ROADMAP: RoadmapPhase[] = [
  {
    phase: 1, title: "Linux Fundamentals", color: "#F97316", weeks: "Week 1",
    topics: [
      { day: 1, topic: "Linux file system — ls, cd, cp, mv, rm", practice: "1hr terminal navigation", project: false },
      { day: 2, topic: "Users & groups — chmod, chown", practice: "Permission scenarios", project: false },
      { day: 3, topic: "Process management — ps, top, kill, systemctl", practice: "Start/stop services", project: false },
      { day: 4, topic: "Networking — ping, curl, netstat, ss, wget", practice: "HTTP from CLI", project: false },
      { day: 5, topic: "Package managers — apt/yum, Nginx install", practice: "Configure Nginx", project: false },
      { day: 6, topic: "Bash scripting basics", practice: "Auto-backup script", project: false },
      { day: 7, topic: "Mini Project: Nginx + auto-restart + GitHub", practice: "PROJECT #1", project: true },
    ],
  },
  {
    phase: 2, title: "Docker Mastery", color: "#6366F1", weeks: "Week 2",
    topics: [
      { day: 8, topic: "Container vs VM — Install Docker", practice: "Conceptual difference", project: false },
      { day: 9, topic: "docker run, images, ps — container lifecycle", practice: "Run 5 different containers", project: false },
      { day: 10, topic: "Dockerfile basics — docker build", practice: "Build Node.js image", project: false },
      { day: 11, topic: "Multi-stage builds — optimize size", practice: "900MB → 80MB", project: false },
      { day: 12, topic: "Volumes — persistent storage", practice: "Data survives restart", project: false },
      { day: 13, topic: "Docker networks", practice: "Bridge, host, overlay", project: false },
      { day: 14, topic: "Mini Project: Containerise app + Docker Hub", practice: "PROJECT #2", project: true },
    ],
  },
  {
    phase: 3, title: "Docker Compose + Full Stack", color: "#22C55E", weeks: "Week 3",
    topics: [
      { day: 15, topic: "Docker Compose basics", practice: "Multi-container YAML", project: false },
      { day: 16, topic: "Multi-container: backend + DB", practice: "React + Node + PostgreSQL", project: false },
      { day: 17, topic: "Environment variables", practice: ".env files, secrets", project: false },
      { day: 18, topic: "Container logging — docker logs", practice: "Debug containers", project: false },
      { day: 19, topic: "Image optimisation", practice: "Reduce layers, .dockerignore", project: false },
      { day: 20, topic: "Docker security basics", practice: "Non-root users, scanning", project: false },
      { day: 21, topic: "Project: Full-stack deploy + GitHub", practice: "PROJECT #3", project: true },
    ],
  },
  {
    phase: 4, title: "CI/CD & GitHub Actions", color: "#F59E0B", weeks: "Week 4",
    topics: [
      { day: 22, topic: "YAML syntax for pipelines", practice: "Simple pipeline", project: false },
      { day: 23, topic: "YAML advanced patterns", practice: "Matrix builds, conditions", project: false },
      { day: 24, topic: "Build Docker image in GitHub Actions", practice: "Auto-build on push", project: false },
      { day: 25, topic: "Push to Docker Hub from pipeline", practice: "Automated distribution", project: false },
      { day: 26, topic: "SSH deploy to AWS EC2", practice: "Real cloud deploy", project: false },
      { day: 27, topic: "Full auto-deploy pipeline", practice: "Push → Build → Deploy", project: false },
      { day: 28, topic: "Full pipeline project complete", practice: "PROJECT #4", project: true },
    ],
  },
  {
    phase: 5, title: "AWS Core Services", color: "#EC4899", weeks: "Weeks 5–6",
    topics: [
      { day: 29, topic: "IAM — users, roles, policies", practice: "Least privilege setup", project: false },
      { day: 31, topic: "EC2 advanced — instances, security groups", practice: "Launch prod server", project: false },
      { day: 33, topic: "Load Balancer (ALB)", practice: "Route traffic", project: false },
      { day: 34, topic: "Auto Scaling", practice: "Scale on load", project: false },
      { day: 35, topic: "S3 — object storage", practice: "Host static site", project: false },
      { day: 36, topic: "CloudWatch logs + monitoring", practice: "Alerts + dashboards", project: false },
      { day: 42, topic: "Production Architecture Project", practice: "PROJECT #5: ALB + EC2 + Docker + CloudWatch", project: true },
    ],
  },
  {
    phase: 6, title: "Kubernetes + Terraform", color: "#A78BFA", weeks: "Month 3",
    topics: [
      { day: 43, topic: "Kubernetes Pods", practice: "Smallest deployable unit", project: false },
      { day: 45, topic: "Services — expose pods", practice: "ClusterIP, NodePort, LoadBalancer", project: false },
      { day: 46, topic: "Deployments + ReplicaSets", practice: "Rolling updates", project: false },
      { day: 47, topic: "ConfigMap & Secrets", practice: "Decouple config", project: false },
      { day: 48, topic: "Ingress — external access", practice: "Route external traffic", project: false },
      { day: 57, topic: "Terraform basics — IaC", practice: "Create EC2 with Terraform", project: false },
      { day: 65, topic: "Final Project: Full AWS Terraform", practice: "PROJECT #6: Recreate architecture with IaC", project: true },
    ],
  },
];

export const LIFTS: Lift[] = [
  { name: "Bench Press", baseline: 40, m2: 47.5, m4: 57.5, icon: "🏋️" },
  { name: "Back Squat", baseline: 50, m2: 62.5, m4: 77.5, icon: "🦵" },
  { name: "Deadlift", baseline: 100, m2: 112.5, m4: 127.5, icon: "⚡" },
  { name: "Leg Press", baseline: 160, m2: 180, m4: 200, icon: "🦵" },
  { name: "Shoulder Press", baseline: 24, m2: 28, m4: 32, icon: "💪" },
  { name: "Lat Pulldown", baseline: 45, m2: 52.5, m4: 60, icon: "🔽" },
  { name: "Seated Row", baseline: 45, m2: 52.5, m4: 60, icon: "🚣" },
  { name: "Biceps Curl", baseline: 17.5, m2: 22.5, m4: 27.5, icon: "💪" },
  { name: "Triceps Pushdown", baseline: 25, m2: 32.5, m4: 40, icon: "🔻" },
];

export const ACHIEVEMENTS: Achievement[] = [
  { id: "first_gym", icon: "🏋️", title: "First Rep", desc: "Log your first gym session", condition: (d: AppData) => (d.gymDays || 0) >= 1 },
  { id: "week_streak", icon: "🔥", title: "Week Warrior", desc: "7 consecutive gym days", condition: (d: AppData) => (d.gymStreak || 0) >= 7 },
  { id: "protein_king", icon: "🥩", title: "Protein King", desc: "Hit 160g protein 7 days straight", condition: (d: AppData) => (d.proteinStreak || 0) >= 7 },
  { id: "first_kg", icon: "⚖️", title: "First Drop", desc: "Lose your first kg", condition: (d: AppData) => { const w = d.weights; return w.length > 1 && 83 - w[w.length - 1].val >= 1; } },
  { id: "devops_phase1", icon: "🐧", title: "Linux Legend", desc: "Complete DevOps Phase 1", condition: (d: AppData) => [1,2,3,4,5,6,7].every(day => d.devChecks[`p1_d${day}`]) },
  { id: "devops_phase2", icon: "🐳", title: "Docker Captain", desc: "Complete DevOps Phase 2", condition: (d: AppData) => [8,9,10,11,12,13,14].every(day => d.devChecks[`p2_d${day}`]) },
  { id: "30_days", icon: "📅", title: "30-Day Legend", desc: "30 gym sessions logged", condition: (d: AppData) => (d.gymDays || 0) >= 30 },
  { id: "five_kg", icon: "🏆", title: "Five Down", desc: "Lose 5 kg total", condition: (d: AppData) => { const w = d.weights; return w.length > 1 && 83 - w[w.length - 1].val >= 5; } },
];

export const PROTEIN_REFS = [
  // ─── Proteins ──────────────────────────────────────────────────────────────
  { food: "Soya Chunks (dry)",   protein: "52g", cal: "340 kcal", meal: "Any",      category: "Protein" },
  { food: "Chicken Breast",      protein: "31g", cal: "165 kcal", meal: "Dinner",   category: "Protein" },
  { food: "Eggs (whole)",        protein: "13g", cal: "155 kcal", meal: "Pre-Gym",  category: "Protein" },
  { food: "Egg Whites (100g)",   protein: "11g", cal: "52 kcal",  meal: "Any",      category: "Protein" },
  { food: "Paneer (100g)",       protein: "18g", cal: "265 kcal", meal: "Lunch",    category: "Protein" },
  { food: "Tofu (100g)",         protein: "17g", cal: "76 kcal",  meal: "Lunch",    category: "Protein" },
  { food: "Tuna (canned, 100g)", protein: "26g", cal: "116 kcal", meal: "Snack",    category: "Protein" },
  { food: "Whey Protein",        protein: "25g", cal: "120 kcal", meal: "Post-Gym", category: "Protein" },
  // ─── Legumes ──────────────────────────────────────────────────────────────
  { food: "Kidney Beans",        protein: "24g", cal: "340 kcal", meal: "Lunch",    category: "Legume" },
  { food: "Chana / Chickpeas",   protein: "19g", cal: "164 kcal", meal: "Any",      category: "Legume" },
  { food: "Moong Dal (100g dry)",protein: "24g", cal: "347 kcal", meal: "Lunch",    category: "Legume" },
  { food: "Lentils / Dal (dry)", protein: "25g", cal: "352 kcal", meal: "Dinner",   category: "Legume" },
  { food: "Black Beans (100g)",  protein: "21g", cal: "341 kcal", meal: "Lunch",    category: "Legume" },
  // ─── Dairy ────────────────────────────────────────────────────────────────
  { food: "Curd / Dahi (200g)",  protein: "11g", cal: "61 kcal",  meal: "Snack",    category: "Dairy" },
  { food: "Greek Yogurt (150g)", protein: "15g", cal: "100 kcal", meal: "Snack",    category: "Dairy" },
  { food: "Milk (250ml)",        protein: "8g",  cal: "150 kcal", meal: "Any",      category: "Dairy" },
  // ─── Carbs ────────────────────────────────────────────────────────────────
  { food: "Oats (80g dry)",      protein: "14g", cal: "290 kcal", meal: "Pre-Gym",  category: "Carb" },
  { food: "Rice (180g cooked)",  protein: "4g",  cal: "240 kcal", meal: "Lunch",    category: "Carb" },
  { food: "Sweet Potato (200g)", protein: "4g",  cal: "172 kcal", meal: "Pre-Gym",  category: "Carb" },
  { food: "Quinoa (100g dry)",   protein: "14g", cal: "368 kcal", meal: "Lunch",    category: "Carb" },
  { food: "Banana (1 medium)",   protein: "1g",  cal: "89 kcal",  meal: "Pre-Gym",  category: "Carb" },
  // ─── Fats ─────────────────────────────────────────────────────────────────
  { food: "Peanut Butter (30g)", protein: "8g",  cal: "188 kcal", meal: "Snack",    category: "Fat" },
  { food: "Almonds (30g)",       protein: "6g",  cal: "173 kcal", meal: "Snack",    category: "Fat" },
  // ─── Drinks / Metabolism ──────────────────────────────────────────────────
  { food: "Black Coffee",        protein: "0g",  cal: "2 kcal",   meal: "Pre-Gym",  category: "Drink" },
  { food: "Green Tea",           protein: "0g",  cal: "0 kcal",   meal: "Any",      category: "Drink" },
  { food: "Protein Shake (water)",protein: "25g",cal: "110 kcal", meal: "Post-Gym", category: "Drink" },
];
