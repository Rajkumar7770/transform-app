import React, { useState } from "react";
import { T } from "../tokens";
import { Card, CardTitle, StatBox, ProgressBar, Alert, Btn, Badge, Input, Select } from "../components/ui";
import { MEAL_FOODS, PROTEIN_REFS } from "../data/constants";
import type { AppData, MealEntry, Food } from "../types";

const CAT_COLORS: Record<string, string> = {
  Protein: T.gym,
  Legume:  T.green,
  Dairy:   "#60A5FA",
  Carb:    T.gold,
  Fat:     T.purple,
  Drink:   "#67E8F9",
};

const CAT_ICONS: Record<string, string> = {
  All:     "🍽️",
  Protein: "🥩",
  Legume:  "🌱",
  Dairy:   "🥛",
  Carb:    "🍚",
  Fat:     "🥜",
  Drink:   "☕",
};

interface Props { data: AppData; setData: (u: AppData | ((p: AppData) => AppData)) => void; }

const MEAL_TIMES = ["Pre-Gym", "Post-Gym", "Breakfast", "Lunch", "Snack", "Dinner"];

export const Diet: React.FC<Props> = ({ data, setData }) => {
  const [food, setFood] = useState<Omit<MealEntry, "id">>({ name: "", cal: 0, protein: 0, meal: "Post-Gym" });
  const [filterCat, setFilterCat] = useState("All");

  const meals = data.meals;
  const totalCal     = meals.reduce((a, m) => a + (Number(m.cal) || 0), 0);
  const totalProtein = meals.reduce((a, m) => a + (Number(m.protein) || 0), 0);
  const calPct       = Math.min(100, (totalCal / 1950) * 100);
  const proteinPct   = Math.min(100, (totalProtein / 160) * 100);

  const addMeal = () => {
    if (!food.name) return;
    const entry: MealEntry = { ...food, id: Date.now() };
    setData((d) => ({ ...d, meals: [...d.meals, entry] }));
    setFood({ name: "", cal: 0, protein: 0, meal: "Post-Gym" });
  };

  const removeMeal = (id: number) =>
    setData((d) => ({ ...d, meals: d.meals.filter((m) => m.id !== id) }));

  const addPreset = (preset: Food) =>
    setData((d) => ({ ...d, meals: [...d.meals, { ...preset, id: Date.now() }] }));

  const clearMeals = () => setData((d) => ({ ...d, meals: [] }));

  return (
    <div className="animate-fade-in">
      <div className="section-header">
        <div className="section-header__title">Diet & Nutrition</div>
        <div className="section-header__sub">Daily targets: 1,950 kcal · 160 g protein · Meal timing matters</div>
      </div>

      <div className="grid-4" style={{ marginBottom: 16 }}>
        <StatBox label="Calories" value={totalCal} sub="/ 1,950 target" color={totalCal > 2100 ? T.red : T.gym} />
        <StatBox label="Protein"  value={`${totalProtein}g`} sub="/ 160g target" color={totalProtein >= 160 ? T.green : T.gold} />
        <StatBox label="Remaining" value={Math.max(0, 1950 - totalCal)} sub="kcal left" color={T.dev} />
        <StatBox label="Protein Gap" value={`${Math.max(0, 160 - totalProtein)}g`} sub="still needed" color={totalProtein >= 160 ? T.green : T.red} />
      </div>

      <div className="grid-2">
        {/* Macro progress */}
        <Card>
          <CardTitle dot={T.gym}>Today's Macro Progress</CardTitle>
          <div style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 13 }}>Calories</span>
              <span style={{ fontFamily: "JetBrains Mono", fontSize: 12, color: T.gym }}>{totalCal} / 1,950 kcal</span>
            </div>
            <ProgressBar pct={calPct} color={T.gym} height={10} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 13 }}>Protein</span>
              <span style={{ fontFamily: "JetBrains Mono", fontSize: 12, color: T.green }}>{totalProtein}g / 160g</span>
            </div>
            <ProgressBar pct={proteinPct} color={T.green} height={10} />
          </div>

          {totalProtein < 160
            ? <Alert type="warn">⚠️ You need <strong>{160 - totalProtein}g</strong> more protein today. Add soya chunks (52g/100g) or chicken (31g/100g).</Alert>
            : <Alert type="success">✅ Protein goal hit! Muscle protection active for today.</Alert>
          }
          {totalCal > 2100 && <Alert type="danger">🚨 Calories exceeded target by {totalCal - 1950} kcal. Adjust remaining meals.</Alert>}

          {/* Macro breakdown visual */}
          {meals.length > 0 && (
            <div style={{ marginTop: 8 }}>
              <div style={{ fontSize: 11, color: T.textMuted, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>By meal type</div>
              {MEAL_TIMES.map((mt) => {
                const mealItems = meals.filter((m) => m.meal === mt);
                if (!mealItems.length) return null;
                const p = mealItems.reduce((a, m) => a + (Number(m.protein) || 0), 0);
                return (
                  <div key={mt} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: T.textDim, padding: "4px 0", borderBottom: `1px solid ${T.border}` }}>
                    <span>{mt}</span>
                    <span style={{ color: T.green, fontFamily: "JetBrains Mono" }}>{p}g protein</span>
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        {/* Log a meal */}
        <Card>
          <CardTitle dot={T.dev}>Log a Meal</CardTitle>
          <div className="row">
            <Input label="Food item" placeholder="e.g. Chicken breast 200g"
              value={food.name}
              onChange={(e) => setFood((f) => ({ ...f, name: e.target.value }))} />
          </div>
          <div className="row">
            <Input label="Calories" type="number" placeholder="330"
              value={food.cal || ""}
              onChange={(e) => setFood((f) => ({ ...f, cal: Number(e.target.value) }))} />
            <Input label="Protein (g)" type="number" placeholder="62"
              value={food.protein || ""}
              onChange={(e) => setFood((f) => ({ ...f, protein: Number(e.target.value) }))} />
            <Select label="Meal" value={food.meal}
              onChange={(e) => setFood((f) => ({ ...f, meal: e.target.value }))}>
              {MEAL_TIMES.map((m) => <option key={m}>{m}</option>)}
            </Select>
          </div>
          <Btn color={T.gym} full onClick={addMeal}>+ Add to Log</Btn>

          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 11, color: T.textMuted, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>Quick Add — Budget Foods</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {MEAL_FOODS.map((f, i) => (
                <button key={i} className="tag" onClick={() => addPreset(f)}>
                  + {f.name.split(" ").slice(0, 3).join(" ")} ({f.protein}g P)
                </button>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Meal log table */}
      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <CardTitle dot={T.gym}>Today's Meal Log</CardTitle>
          {meals.length > 0 && <Btn small ghost onClick={clearMeals}>Clear All</Btn>}
        </div>
        {meals.length === 0 ? (
          <div style={{ textAlign: "center", padding: 30, color: T.textMuted, fontSize: 13 }}>
            No meals logged yet. Add your first meal above.
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table className="data-table">
              <thead>
                <tr>
                  {["Food", "Calories", "Protein", "Meal", ""].map((h) => <th key={h}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {meals.map((m, i) => (
                  <tr key={m.id || i}>
                    <td style={{ fontWeight: 600 }}>{m.name}</td>
                    <td style={{ fontFamily: "JetBrains Mono", color: T.gym }}>{m.cal}</td>
                    <td style={{ fontFamily: "JetBrains Mono", color: T.green }}>{m.protein}g</td>
                    <td><Badge color={T.dev}>{m.meal}</Badge></td>
                    <td><Btn small onClick={() => removeMeal(m.id || i)} style={{ background: T.red, color: "#fff" }}>✕</Btn></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Protein Reference */}
      <Card>
        <CardTitle dot={T.green}>Food & Nutrition Reference</CardTitle>

        {/* Category filter */}
        <div className="tab-bar" style={{ marginBottom: 12 }}>
          {["All", "Protein", "Legume", "Dairy", "Carb", "Fat", "Drink"].map((cat) => (
            <div
              key={cat}
              className={`tab ${filterCat === cat ? "tab--active" : ""}`}
              onClick={() => setFilterCat(cat)}
            >
              {CAT_ICONS[cat] ?? ""} {cat}
            </div>
          ))}
        </div>

        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                {["Food", "Category", "Protein/100g", "Calories", "Best Meal"].map((h) => <th key={h}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {PROTEIN_REFS
                .filter((r) => filterCat === "All" || r.category === filterCat)
                .map((r, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 600 }}>{r.food}</td>
                    <td>
                      <Badge color={CAT_COLORS[r.category] ?? T.textMuted}>{r.category}</Badge>
                    </td>
                    <td style={{ fontFamily: "JetBrains Mono", color: T.green, fontWeight: 700 }}>{r.protein}</td>
                    <td style={{ fontFamily: "JetBrains Mono", color: T.gym }}>{r.cal}</td>
                    <td><Badge color={T.dev}>{r.meal}</Badge></td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
