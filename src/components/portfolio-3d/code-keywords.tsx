"use client";

const KEYWORDS = [
  { text: "import", top: "10%", left: "6%", size: "0.85rem", delay: "0s", drift: "a" },
  { text: "async", top: "18%", left: "78%", size: "0.8rem", delay: "1.2s", drift: "b" },
  { text: "await", top: "28%", left: "12%", size: "0.75rem", delay: "0.4s", drift: "c" },
  { text: "if", top: "36%", left: "88%", size: "0.9rem", delay: "2s", drift: "a" },
  { text: "else", top: "44%", left: "4%", size: "0.8rem", delay: "1.6s", drift: "b" },
  { text: "return", top: "52%", left: "82%", size: "0.75rem", delay: "0.8s", drift: "c" },
  { text: "const", top: "62%", left: "10%", size: "0.8rem", delay: "2.4s", drift: "a" },
  { text: "def", top: "70%", left: "74%", size: "0.85rem", delay: "1s", drift: "b" },
  { text: "class", top: "78%", left: "18%", size: "0.75rem", delay: "1.8s", drift: "c" },
  { text: "try", top: "14%", left: "42%", size: "0.7rem", delay: "0.6s", drift: "a" },
  { text: "catch", top: "86%", left: "58%", size: "0.75rem", delay: "2.2s", drift: "b" },
  { text: "SELECT", top: "22%", left: "58%", size: "0.7rem", delay: "1.4s", drift: "c" },
  { text: "from", top: "58%", left: "48%", size: "0.7rem", delay: "0.2s", drift: "a" },
  { text: "export", top: "40%", left: "32%", size: "0.75rem", delay: "2.8s", drift: "b" },
  { text: "lambda", top: "74%", left: "36%", size: "0.7rem", delay: "1.1s", drift: "c" },
] as const;

export function CodeKeywords() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      aria-hidden
    >
      {KEYWORDS.map((item) => (
        <span
          key={`${item.text}-${item.top}-${item.left}`}
          className={`code-keyword code-keyword-${item.drift} absolute font-mono text-purple-200/25`}
          style={{
            top: item.top,
            left: item.left,
            fontSize: item.size,
            animationDelay: item.delay,
          }}
        >
          {item.text}
        </span>
      ))}
    </div>
  );
}
