const THEMES = {
  default: "from-yellow-100 via-pink-50 to-purple-50",
  halloween: "from-purple-800 via-black to-orange-600",
  christmas: "from-green-700 via-emerald-500 to-red-600",
  diwali: "from-amber-200 via-yellow-100 to-fuchsia-200",
  easter: "from-pink-100 via-purple-100 to-blue-100",
} as const;

export type ThemeKey = keyof typeof THEMES;

interface Props {
  value: ThemeKey;
  onChange: (t: ThemeKey) => void;
}

export default function ThemeSelector({ value, onChange }: Props) {
  return (
    <div className="flex gap-2 flex-wrap">
      {(Object.keys(THEMES) as ThemeKey[]).map(k => (
        <button
          key={k}
          className={`px-3 py-2 rounded-xl text-sm text-white bg-gradient-to-r ${THEMES[k]}
            ${value === k ? "ring-2 ring-white" : ""}`}
          onClick={() => onChange(k)}
        >
          {k}
        </button>
      ))}
    </div>
  );
}
