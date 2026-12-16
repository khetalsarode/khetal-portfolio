"use client";

import { cn } from "cn";

type TechMeta = {
  src: string;
  /** Extra class for logos that need invert / tint in themes */
  imgClass?: string;
};

const TECH_LOGOS: Record<string, TechMeta> = {
  Python: { src: "/tech/python.svg" },
  Flask: { src: "/tech/flask.svg" },
  Django: { src: "/tech/django.svg" },
  ReactJS: { src: "/tech/react.svg" },
  React: { src: "/tech/react.svg" },
  "REST APIs": { src: "/tech/swagger.svg" },
  "API design": { src: "/tech/swagger.svg" },
  MySQL: { src: "/tech/mysql.svg" },
  MSSQL: { src: "/tech/mssql.svg" },
  SQL: { src: "/tech/sqlite.svg" },
  Pandas: { src: "/tech/pandas.svg" },
  NumPy: { src: "/tech/numpy.svg" },
  "Power BI": { src: "/tech/powerbi.svg" },
  Tableau: { src: "/tech/tableau.svg" },
  Git: { src: "/tech/git.svg" },
  Jupyter: { src: "/tech/jupyter.svg" },
  PyCharm: { src: "/tech/pycharm.svg" },
  Analytics: { src: "/tech/powerbi.svg" },
  Dashboards: { src: "/tech/tableau.svg" },
  ML: { src: "/tech/python.svg" },
  "Logistic Regression": { src: "/tech/numpy.svg" },
  "Data automation": { src: "/tech/python.svg" },
};

const FALLBACK_TONE: Record<string, { bg: string; fg: string; label: string }> = {
  default: { bg: "#163042", fg: "#99F6E4", label: "?" },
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
  const logo = TECH_LOGOS[name];
  const dim =
    size === "lg"
      ? "size-16"
      : size === "sm"
        ? "size-9 sm:size-10"
        : "size-12";
  const icon =
    size === "lg" ? "size-9" : size === "sm" ? "size-5 sm:size-6" : "size-7";

  return (
    <div
      className={cn(
        "flex flex-col items-center",
        showLabel ? "gap-2" : "gap-0",
        className
      )}
      title={name}
    >
      <div
        className={cn(
          "flex items-center justify-center rounded-2xl border border-purple-300/25 bg-[#f7f5ff] shadow-[0_12px_40px_-20px_rgba(0,0,0,0.8)]",
          dim
        )}
        aria-hidden
      >
        {logo ? (
          <img
            src={logo.src}
            alt=""
            width={40}
            height={40}
            className={cn("object-contain", icon, logo.imgClass)}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span
            className="font-display text-[0.65rem] font-semibold tracking-tight"
            style={{
              color: FALLBACK_TONE.default.fg,
            }}
          >
            {name.slice(0, 2).toUpperCase()}
          </span>
        )}
      </div>
      {showLabel ? (
        <span className="theme-soft max-w-20 text-center text-[0.7rem] leading-tight">
          {name}
        </span>
      ) : null}
    </div>
  );
}
