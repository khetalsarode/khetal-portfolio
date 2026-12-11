"use client";

const WORD_POOL = [
  "import",
  "async",
  "await",
  "if",
  "else",
  "elif",
  "return",
  "const",
  "let",
  "var",
  "def",
  "class",
  "try",
  "catch",
  "except",
  "finally",
  "SELECT",
  "FROM",
  "WHERE",
  "JOIN",
  "export",
  "lambda",
  "yield",
  "map",
  "filter",
  "reduce",
  "True",
  "False",
  "None",
  "null",
  "typeof",
  "instanceof",
  "while",
  "for",
  "break",
  "continue",
  "switch",
  "case",
  "print",
  "len",
  "self",
  "this",
  "super",
  "new",
  "Promise",
  "fetch",
  "JSON",
  "API",
  "Flask",
  "Django",
  "React",
  "useState",
  "useEffect",
  "pip",
  "npm",
  "git",
  "commit",
  "push",
  "pull",
  "merge",
  "TODO",
  "FIXME",
  "console.log",
  "raise",
  "throw",
  "async def",
  "@app.route",
  "pandas",
  "numpy",
  "MySQL",
  "REST",
] as const;

const DRIFTS = ["a", "b", "c"] as const;

function buildKeywords() {
  const items: {
    text: string;
    top: string;
    left: string;
    size: string;
    delay: string;
    drift: (typeof DRIFTS)[number];
  }[] = [];

  // Deterministic scatter so SSR/client match, but reads as random placement
  for (let i = 0; i < 48; i += 1) {
    const word = WORD_POOL[i % WORD_POOL.length];
    const col = i % 8;
    const row = Math.floor(i / 8);
    const jitterX = ((i * 37) % 11) - 5;
    const jitterY = ((i * 53) % 9) - 4;
    const top = Math.min(94, Math.max(3, row * 16 + 6 + jitterY));
    const left = Math.min(92, Math.max(2, col * 12.5 + 3 + jitterX));
    const size = `${0.65 + ((i * 17) % 5) * 0.06}rem`;
    const delay = `${((i * 0.37) % 4).toFixed(2)}s`;
    const drift = DRIFTS[i % DRIFTS.length];
    items.push({
      text: word,
      top: `${top}%`,
      left: `${left}%`,
      size,
      delay,
      drift,
    });
  }

  return items;
}

const KEYWORDS = buildKeywords();

export function CodeKeywords() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      aria-hidden
    >
      {KEYWORDS.map((item, index) => (
        <span
          key={`${item.text}-${index}`}
          className={`code-keyword code-keyword-${item.drift} absolute font-mono text-purple-200/20`}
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
