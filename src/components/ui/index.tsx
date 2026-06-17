import React from "react";
import { T } from "../../tokens";

// ─── Card ─────────────────────────────────────────────────────────────────
interface CardProps {
  children: React.ReactNode;
  accent?: string;
  glass?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export const Card: React.FC<CardProps> = ({ children, accent, glass, className = "", style }) => (
  <div
    className={`card ${accent ? "card--accent-gym" : ""} ${glass ? "card--glass" : ""} ${className}`}
    style={accent ? { borderColor: accent + "55", ...style } : style}
  >
    {children}
  </div>
);

// ─── Card Title ───────────────────────────────────────────────────────────
interface CardTitleProps {
  children: React.ReactNode;
  dot?: string;
}
export const CardTitle: React.FC<CardTitleProps> = ({ children, dot = T.gym }) => (
  <div className="card__title">
    <div className="card__title-dot" style={{ background: dot }} />
    <span className="card__title-text">{children}</span>
  </div>
);

// ─── Stat Box ─────────────────────────────────────────────────────────────
interface StatBoxProps {
  label: string;
  value: string | number;
  sub?: string;
  color?: string;
}
export const StatBox: React.FC<StatBoxProps> = ({ label, value, sub, color = T.gym }) => (
  <div className="stat-box">
    <div className="stat-box__label">{label}</div>
    <div className="stat-box__value" style={{ color }}>{value}</div>
    {sub && <div className="stat-box__sub">{sub}</div>}
  </div>
);

// ─── Progress Bar ─────────────────────────────────────────────────────────
interface ProgressBarProps {
  pct: number;
  color?: string;
  height?: number;
}
export const ProgressBar: React.FC<ProgressBarProps> = ({ pct, color = T.gym, height = 6 }) => (
  <div className="progress-bar" style={{ height }}>
    <div
      className="progress-bar__fill"
      style={{
        width: `${Math.min(100, Math.max(0, pct))}%`,
        height: "100%",
        background: `linear-gradient(90deg, ${color}, ${color}aa)`,
      }}
    />
  </div>
);

// ─── Button ───────────────────────────────────────────────────────────────
interface BtnProps {
  children: React.ReactNode;
  onClick?: () => void;
  color?: string;
  small?: boolean;
  large?: boolean;
  full?: boolean;
  outline?: boolean;
  ghost?: boolean;
  disabled?: boolean;
  type?: "button" | "submit";
  style?: React.CSSProperties;
}
export const Btn: React.FC<BtnProps> = ({
  children, onClick, color = T.gym, small, large, full, outline, ghost, disabled, type = "button", style,
}) => {
  const cls = [
    "btn",
    small ? "btn--sm" : "",
    large ? "btn--lg" : "",
    full ? "btn--full" : "",
    outline ? "btn--outline" : "",
    ghost ? "btn--ghost" : "",
  ].filter(Boolean).join(" ");

  const bg = outline || ghost ? undefined : color;

  return (
    <button
      type={type}
      className={cls}
      onClick={onClick}
      disabled={disabled}
      style={{ background: bg, color: outline || ghost ? undefined : "#fff", ...style }}
    >
      {children}
    </button>
  );
};

// ─── Badge ────────────────────────────────────────────────────────────────
interface BadgeProps {
  children: React.ReactNode;
  color?: string;
  style?: React.CSSProperties;
}
export const Badge: React.FC<BadgeProps> = ({ children, color = T.gym, style }) => (
  <span className="badge" style={{ color, background: color + "22", ...style }}>
    {children}
  </span>
);

// ─── Alert ────────────────────────────────────────────────────────────────
interface AlertProps {
  children: React.ReactNode;
  type?: "tip" | "warn" | "success" | "danger";
  style?: React.CSSProperties;
}
export const Alert: React.FC<AlertProps> = ({ children, type = "tip", style }) => (
  <div className={`alert alert--${type}`} style={style}>{children}</div>
);

// ─── Field (Input wrapper) ────────────────────────────────────────────────
interface FieldProps {
  label?: string;
  children: React.ReactNode;
}
export const Field: React.FC<FieldProps> = ({ label, children }) => (
  <div className="field">
    {label && <label>{label}</label>}
    {children}
  </div>
);

// ─── Input ────────────────────────────────────────────────────────────────
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}
export const Input: React.FC<InputProps> = ({ label, ...props }) => (
  <div className="field">
    {label && <label>{label}</label>}
    <input {...props} />
  </div>
);

// ─── Select ───────────────────────────────────────────────────────────────
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  children: React.ReactNode;
}
export const Select: React.FC<SelectProps> = ({ label, children, ...props }) => (
  <div className="field">
    {label && <label>{label}</label>}
    <select {...props}>{children}</select>
  </div>
);

// ─── CheckItem ────────────────────────────────────────────────────────────
interface CheckItemProps {
  children: React.ReactNode;
  meta?: string;
  checked: boolean;
  onChange: () => void;
}
export const CheckItem: React.FC<CheckItemProps> = ({ children, meta, checked, onChange }) => (
  <div className="check-item">
    <input type="checkbox" checked={checked} onChange={onChange} />
    <div>
      <div className={`check-item__text ${checked ? "check-item__text--checked" : ""}`}>{children}</div>
      {meta && <div className="check-item__meta">{meta}</div>}
    </div>
  </div>
);
