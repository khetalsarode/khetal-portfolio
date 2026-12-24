import Image from "next/image";
import { cn } from "cn";

const TECH_LOGOS: Record<string, string> = {
  Python: "/tech/python.svg",
  Flask: "/tech/flask.svg",
  Django: "/tech/django.svg",
  ReactJS: "/tech/react.svg",
  React: "/tech/react.svg",
  "REST APIs": "/tech/swagger.svg",
  "API design": "/tech/swagger.svg",
  MySQL: "/tech/mysql.svg",
  MSSQL: "/tech/mssql.svg",
  SQL: "/tech/sqlite.svg",
  Pandas: "/tech/pandas.svg",
  NumPy: "/tech/numpy.svg",
  "Power BI": "/tech/powerbi.svg",
  Tableau: "/tech/tableau.svg",
  Git: "/tech/git.svg",
  Jupyter: "/tech/jupyter.svg",
  PyCharm: "/tech/pycharm.svg",
  Analytics: "/tech/powerbi.svg",
  Dashboards: "/tech/tableau.svg",
  ML: "/tech/python.svg",
  "Logistic Regression": "/tech/numpy.svg",
  "Data automation": "/tech/python.svg",
};

export function TechChip({
  name,
  active = false,
  onClick,
}: {
  name: string;
  active?: boolean;
  onClick?: () => void;
}) {
  const src = TECH_LOGOS[name];
  const className = cn(
    "inline-flex items-center gap-2 rounded-md border px-2.5 py-1.5 font-mono text-[0.72rem] tracking-wide transition",
    active
      ? "border-[var(--ws-gold)] bg-[var(--ws-gold-dim)] text-[var(--ws-text)]"
      : "border-[var(--ws-line)] bg-[var(--ws-panel)] text-[var(--ws-muted)] hover:border-[var(--ws-gold)] hover:text-[var(--ws-text)]"
  );

  const content = (
    <>
      {src ? (
        <span className="inline-flex size-5 items-center justify-center rounded bg-[#f4efe3]">
          <Image src={src} alt="" width={16} height={16} className="size-3.5 object-contain" />
        </span>
      ) : (
        <span className="text-[0.65rem] text-[var(--ws-gold)]">{name.slice(0, 2)}</span>
      )}
      {name}
    </>
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={className}>
        {content}
      </button>
    );
  }

  return <span className={className}>{content}</span>;
}
