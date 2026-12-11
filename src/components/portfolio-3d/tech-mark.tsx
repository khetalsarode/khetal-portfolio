"use client";

const palette: Record<string, { bg: string; fg: string; label: string }> = {
  Python: { bg: "#3776AB", fg: "#FFD43B", label: "Py" },
  Flask: { bg: "#1B1B1B", fg: "#FFFFFF", label: "Fl" },
  Django: { bg: "#092E20", fg: "#44B78B", label: "Dj" },
  ReactJS: { bg: "#0B1C24", fg: "#61DAFB", label: "Re" },
  React: { bg: "#0B1C24", fg: "#61DAFB", label: "Re" },
  "REST APIs": { bg: "#134E4A", fg: "#5EEAD4", label: "API" },
  MySQL: { bg: "#00758F", fg: "#F29111", label: "SQL" },
  MSSQL: { bg: "#CC2927", fg: "#FFFFFF", label: "MS" },
  SQL: { bg: "#0F766E", fg: "#99F6E4", label: "SQL" },
  Pandas: { bg: "#130B3D", fg: "#E70488", label: "Pd" },
  NumPy: { bg: "#4D77CF", fg: "#FFFFFF", label: "Np" },
  ML: { bg: "#1E293B", fg: "#FBBF24", label: "ML" },
  "Logistic Regression": { bg: "#1E293B", fg: "#FBBF24", label: "LR" },
  Tableau: { bg: "#E97627", fg: "#FFFFFF", label: "Tb" },
  Analytics: { bg: "#164E63", fg: "#67E8F9", label: "An" },
  Dashboards: { bg: "#1E3A5F", fg: "#93C5FD", label: "Db" },
  "Power BI": { bg: "#F2C811", fg: "#1F1F1F", label: "BI" },
  Git: { bg: "#F05032", fg: "#FFFFFF", label: "Git" },
  Jupyter: { bg: "#F37726", fg: "#FFFFFF", label: "Jp" },
  PyCharm: { bg: "#21D789", fg: "#0B0B0B", label: "PC" },
  "API design": { bg: "#134E4A", fg: "#5EEAD4", label: "API" },
  "Data automation": { bg: "#312E81", fg: "#C4B5FD", label: "DA" },
};

export function TechMark({
  name,
  size = "md",
  className = "",
  showLabel = true,
}: {
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  showLabel?: boolean;
}) {
  const tone = palette[name] ?? {
    bg: "#163042",
    fg: "#99F6E4",
    label: name.slice(0, 2).toUpperCase(),
  };
  const dim =
    size === "lg"
      ? "size-16 text-base"
      : size === "sm"
        ? "size-9 text-[0.6rem] sm:size-10 sm:text-[0.65rem]"
        : "size-12 text-xs";

  return (
    <div
      className={`flex flex-col items-center ${showLabel ? "gap-2" : "gap-0"} ${className}`}
      title={name}
    >
      <div
        className={`flex ${dim} items-center justify-center rounded-2xl border border-white/15 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.8)]`}
        style={{ background: tone.bg, color: tone.fg }}
        aria-hidden
      >
        <span className="font-display font-semibold tracking-tight">{tone.label}</span>
      </div>
      {showLabel ? (
        <span className="max-w-20 text-center text-[0.7rem] leading-tight text-slate-300">
          {name}
        </span>
      ) : null}
    </div>
  );
}
