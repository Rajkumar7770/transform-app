import React, { useRef, useState } from "react";
import { T } from "../tokens";
import { Card, CardTitle, Btn, Badge, Input } from "../components/ui";
import type { AppData, PhotoEntry } from "../types";

interface Props { data: AppData; setData: (u: AppData | ((p: AppData) => AppData)) => void; }

export const Photos: React.FC<Props> = ({ data, setData }) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [label, setLabel] = useState("Month 1 — Front");
  const photos = data.photos;

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const url = ev.target?.result as string;
      const entry: PhotoEntry = {
        date: new Date().toISOString().split("T")[0],
        url,
        label,
      };
      setData((d) => ({ ...d, photos: [...d.photos, entry] }));
    };
    reader.readAsDataURL(file);
    if (fileRef.current) fileRef.current.value = "";
  };

  const removePhoto = (idx: number) =>
    setData((d) => ({ ...d, photos: d.photos.filter((_, i) => i !== idx) }));

  const LABELS = [
    "Month 1 — Front", "Month 1 — Back", "Month 1 — Side",
    "Month 2 — Front", "Month 2 — Back", "Month 2 — Side",
    "Month 3 — Front", "Month 3 — Back", "Month 3 — Side",
    "Month 4 — Front", "Month 4 — Back", "Month 4 — Side",
  ];

  return (
    <div className="animate-fade-in">
      <div className="section-header">
        <div className="section-header__title">Progress Photos</div>
        <div className="section-header__sub">Visual proof of your transformation — take photos monthly, same pose, same time of day</div>
      </div>

      <Card>
        <CardTitle dot={T.gym}>Upload New Photo</CardTitle>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "flex-end" }}>
          <div className="field" style={{ flex: 2, minWidth: 180 }}>
            <label>Label</label>
            <select value={label} onChange={(e) => setLabel(e.target.value)}>
              {LABELS.map((l) => <option key={l}>{l}</option>)}
            </select>
          </div>
          <div>
            <input ref={fileRef} type="file" accept="image/*" onChange={handleUpload} style={{ display: "none" }} id="photo-upload" />
            <Btn color={T.gym} onClick={() => fileRef.current?.click()}>📸 Choose Photo</Btn>
          </div>
        </div>
        <p style={{ fontSize: 12, color: T.textMuted, marginTop: 10 }}>
          💡 Tip: Take photos in the morning, fasted, same lighting, same pose every month for accurate comparison.
        </p>
      </Card>

      {photos.length === 0 ? (
        <Card>
          <div style={{ textAlign: "center", padding: "40px 20px", color: T.textMuted }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📸</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: T.text, marginBottom: 6 }}>No photos yet</div>
            <div style={{ fontSize: 13 }}>Upload your first progress photo to start your visual journey</div>
          </div>
        </Card>
      ) : (
        <>
          <div style={{ fontSize: 13, color: T.textMuted, marginBottom: 12 }}>
            {photos.length} photo{photos.length !== 1 ? "s" : ""} uploaded
          </div>
          <div className="photo-grid">
            {photos.map((p, i) => (
              <div key={i} className="photo-grid__card">
                <img src={p.url} alt={p.label} />
                <div className="photo-grid__card-footer">
                  <div style={{ fontWeight: 600, color: T.text, fontSize: 12, marginBottom: 4 }}>{p.label}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Badge color={T.dev}>{p.date}</Badge>
                    <Btn small onClick={() => removePhoto(i)} style={{ background: T.red, color: "#fff" }}>✕</Btn>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
